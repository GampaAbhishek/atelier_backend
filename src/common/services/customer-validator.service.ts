import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateCustomerDto } from '../../customer/dto/create-customer.dto';

export interface ICustomerValidator {
  validateCreateCustomer(dto: CreateCustomerDto): void;
  validateEmail(email: string): void;
}

@Injectable()
export class CustomerValidatorService implements ICustomerValidator {
  validateCreateCustomer(dto: CreateCustomerDto): void {
    if (!dto.nom || !dto.nom.trim()) {
      throw new BadRequestException('Nom is required');
    }

    if (!dto.prenom || !dto.prenom.trim()) {
      throw new BadRequestException('Prenom is required');
    }

    if (!dto.email || !dto.email.trim()) {
      throw new BadRequestException('Email is required');
    }

    this.validateEmail(dto.email);

    if (!dto.password || dto.password.length < 6) {
      throw new BadRequestException('Password must be at least 6 characters');
    }
  }

  validateEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new BadRequestException('Invalid email format');
    }
  }
}
