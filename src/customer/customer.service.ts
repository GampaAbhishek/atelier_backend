import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CustomerRepository } from './repositories/customer.repository';
import { PasswordHasherService } from '../common/services/password-hasher.service';
import { CustomerValidatorService } from '../common/services/customer-validator.service';
import { CreateCustomerDto, UpdateCustomerDto } from './dto';
import { Customer } from '../common/types';

@Injectable()
export class CustomerService {
  constructor(
    private readonly customerRepository: CustomerRepository,
    private readonly passwordHasher: PasswordHasherService,
    private readonly validator: CustomerValidatorService,
  ) {}

  async getAllCustomers(
    page: number = 1,
    limit: number = 10,
  ): Promise<{ data: Customer[]; pagination: any }> {
    const offset = (page - 1) * limit;

    try {
      const customers = await this.customerRepository.findAll(limit, offset);
      const total = await this.customerRepository.getCount();

      return {
        data: customers,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch {
      throw new BadRequestException('Failed to fetch customers');
    }
  }

  async getCustomerById(id: number): Promise<Customer> {
    try {
      const customer = await this.customerRepository.findById(id);

      if (!customer) {
        throw new NotFoundException('Customer not found');
      }

      return customer;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new BadRequestException('Failed to fetch customer');
    }
  }

  async searchCustomers(
    searchTerm: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: Customer[];
    search: string;
    page: number;
    limit: number;
  }> {
    if (!searchTerm || searchTerm.trim().length === 0) {
      throw new BadRequestException('Search term is required');
    }

    try {
      const offset = (page - 1) * limit;
      const customers = await this.customerRepository.search(
        searchTerm,
        limit,
        offset,
      );

      return {
        data: customers,
        search: searchTerm,
        page,
        limit,
      };
    } catch {
      throw new BadRequestException('Failed to search customers');
    }
  }

  async createCustomer(
    createCustomerDto: CreateCustomerDto,
  ): Promise<{ id: number; message: string; email: string }> {
    // Validate input
    this.validator.validateCreateCustomer(createCustomerDto);

    try {
      // Check if email already exists
      const existingCustomer = await this.customerRepository.findByEmail(
        createCustomerDto?.email,
      );

      if (existingCustomer) {
        throw new BadRequestException('Email already exists');
      }

      if (!createCustomerDto?.email) {
        throw new BadRequestException('Email is required');
      }

      // Hash password
      const passwordHash = await this.passwordHasher.hash(
        createCustomerDto.password,
      );

      // Create customer
      const customerId = await this.customerRepository.create({
        ...createCustomerDto,
        password_hash: passwordHash,
      });

      return {
        id: customerId,
        message: 'Customer created successfully',
        email: createCustomerDto.email,
      };
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      console.error('Create customer error:', error);
      throw new BadRequestException('Failed to create customer');
    }
  }

  async updateCustomer(
    id: number,
    updateCustomerDto: UpdateCustomerDto,
  ): Promise<{ message: string; data: Customer }> {
    try {
      // Check if customer exists
      const customer = await this.getCustomerById(id);

      // Validate email if being updated
      if (
        updateCustomerDto.email &&
        updateCustomerDto.email !== customer.email
      ) {
        this.validator.validateEmail(updateCustomerDto.email);

        const existingCustomer = await this.customerRepository.findByEmail(
          updateCustomerDto.email,
        );

        if (existingCustomer) {
          throw new BadRequestException('Email already exists');
        }
      }

      // Update customer data
      await this.customerRepository.update(id, updateCustomerDto);

      // Update password if provided
      if (updateCustomerDto.new_password) {
        const passwordHash = await this.passwordHasher.hash(
          updateCustomerDto.new_password,
        );
        await this.customerRepository.updatePassword(id, passwordHash);
      }

      // Fetch and return updated customer
      const updatedCustomer = await this.getCustomerById(id);

      return {
        message: 'Customer updated successfully',
        data: updatedCustomer,
      };
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      console.error('Update customer error:', error);
      throw new BadRequestException('Failed to update customer');
    }
  }

  async deleteCustomer(id: number): Promise<{ message: string; id: number }> {
    try {
      // Check if customer exists
      await this.getCustomerById(id);

      // Delete customer
      await this.customerRepository.delete(id);

      return {
        message: 'Customer deleted successfully',
        id,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      console.error('Delete customer error:', error);
      throw new BadRequestException('Failed to delete customer');
    }
  }
}
