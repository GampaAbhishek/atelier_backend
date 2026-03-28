import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import * as mysql from 'mysql2/promise';
import { Pool } from 'mysql2/promise';
import { customerQueries } from './queries';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool!: Pool;

  async onModuleInit() {
    this.pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'atelier',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    // Create customers table if it doesn't exist
    try {
      await this.executeQuery(customerQueries.CREATE_TABLE);
      console.log('✅ Customers table verified');
    } catch (error) {
      console.error('❌ Error creating customers table:', error);
    }
  }

  async onModuleDestroy() {
    if (this.pool) {
      await this.pool.end();
    }
  }

  async executeHardcodedQuery<T = any>(
    sql: string,
    params: number[],
  ): Promise<T> {
    const connection = await this.pool.getConnection();
    try {
      console.log('📊 SQL Query:', sql.trim());
      let query = sql.replaceAll('\n', '');
      query = query
        .replace('?', params[0].toString())
        .replace('?', params[1].toString())
        .replace('?', params[2].toString());
      const [results] = await connection.query(query);
      console.log('✅ Query executed successfully');
      return results as T;
    } catch (error) {
      console.error('❌ Query execution error:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  async executeQuery<T = any>(sql: string, params?: any[]): Promise<T> {
    const connection = await this.pool.getConnection();
    try {
      console.log('📊 SQL Query:', sql.trim());
      if (params && params.length > 0) {
        console.log('📝 Parameters:', params);
      }
      const [results] = await connection.execute(sql, params || []);
      console.log('✅ Query executed successfully');
      return results as T;
    } catch (error) {
      console.error('❌ Query execution error:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  async executeInsert(sql: string, params?: any[]): Promise<any> {
    const connection = await this.pool.getConnection();
    try {
      console.log('📊 SQL Insert:', sql.trim());
      if (params && params.length > 0) {
        console.log('📝 Parameters:', params);
      }
      const [result] = await connection.execute(sql, params || []);
      console.log('✅ Insert executed successfully');
      return result;
    } catch (error) {
      console.error('❌ Insert execution error:', error);
      throw error;
    } finally {
      connection.release();
    }
  }
}
