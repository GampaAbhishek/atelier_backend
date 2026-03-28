/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
import { customerQueries } from '../../database/queries';
import { Customer } from '../../common/types';

export interface ICustomerRepository {
  findById(id: number): Promise<Customer | null>;
  findByEmail(email: string): Promise<Customer | null>;
  findAll(limit: number, offset: number): Promise<Customer[]>;
  search(
    searchTerm: string,
    limit: number,
    offset: number,
  ): Promise<Customer[]>;
  getCount(): Promise<number>;
  create(customerData: Partial<Customer>): Promise<number>;
  update(id: number, customerData: Partial<Customer>): Promise<void>;
  updatePassword(id: number, passwordHash: string): Promise<void>;
  delete(id: number): Promise<void>;
}

@Injectable()
export class CustomerRepository implements ICustomerRepository {
  constructor(private readonly databaseService: DatabaseService) {}

  async findById(id: number): Promise<Customer | null> {
    const result: Customer[] = await this.databaseService.executeQuery<
      Customer[]
    >(customerQueries.GET_CUSTOMER_BY_ID, [id]);

    return result && result.length > 0 ? result[0] : null;
  }

  async findByEmail(email: string | undefined): Promise<Customer | null> {
    if (!email) {
      throw new Error('Email is required to find customer');
    }

    const result: Customer[] = await this.databaseService.executeQuery<
      Customer[]
    >(customerQueries.GET_CUSTOMER_BY_EMAIL, [email]);

    return result && result.length > 0 ? result[0] : null;
  }

  async findAll(limit: number, offset: number): Promise<Customer[]> {
    const result: Customer[] = await this.databaseService.executeQuery<
      Customer[]
    >(customerQueries.GET_ALL_CUSTOMERS, [limit, offset]);

    return result || [];
  }

  async search(
    searchTerm: string,
    limit: number,
    offset: number,
  ): Promise<Customer[]> {
    const searchPattern = `%${searchTerm}%`;
    const result: Customer[] = await this.databaseService.executeQuery<
      Customer[]
    >(customerQueries.SEARCH_CUSTOMERS, [
      searchPattern,
      searchPattern,
      searchPattern,
      limit,
      offset,
    ]);

    return result || [];
  }

  async getCount(): Promise<number> {
    const result: any[] = await this.databaseService.executeQuery(
      customerQueries.GET_CUSTOMERS_COUNT,
    );

    return result && result.length > 0 ? result[0].total : 0;
  }

  async create(customerData: Partial<Customer>): Promise<number> {
    const result: any = await this.databaseService.executeInsert(
      customerQueries.CREATE_CUSTOMER,
      [
        customerData.civilite || null,
        customerData.nom,
        customerData.prenom,
        customerData.telephone || null,
        customerData.email,
        customerData.adresse || null,
        customerData.code_postal || null,
        customerData.ville || null,
        customerData.departement || null,
        customerData.societe || null,
        customerData.site_web || null,
        customerData.password_hash || null,
      ],
    );

    return result.insertId;
  }

  async update(id: number, customerData: Partial<Customer>): Promise<void> {
    await this.databaseService.executeQuery(customerQueries.UPDATE_CUSTOMER, [
      customerData.civilite || null,
      customerData.nom || null,
      customerData.prenom || null,
      customerData.telephone || null,
      customerData.email || null,
      customerData.adresse || null,
      customerData.code_postal || null,
      customerData.ville || null,
      customerData.departement || null,
      customerData.societe || null,
      customerData.site_web || null,
      id,
    ]);
  }

  async updatePassword(id: number, passwordHash: string): Promise<void> {
    await this.databaseService.executeQuery(customerQueries.UPDATE_PASSWORD, [
      [passwordHash, id],
    ]);
  }

  async delete(id: number): Promise<void> {
    await this.databaseService.executeQuery(customerQueries.DELETE_CUSTOMER, [
      [id],
    ]);
  }
}
