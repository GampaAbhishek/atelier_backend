/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from '../database/database.service';
import { UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { customerQueries } from '../database/queries';
import { Customer, JwtPayload } from '../common/types';

@Injectable()
export class AuthService {
  constructor(
    private databaseService: DatabaseService,
    private jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    // Find customer by email
    const customers: Customer[] = await this.databaseService.executeQuery<
      Customer[]
    >(customerQueries.GET_CUSTOMER_BY_EMAIL, [email]);

    if (!customers || customers.length === 0) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const customer: Customer = customers[0];

    // Verify password
    if (!customer.password_hash) {
      throw new UnauthorizedException('Account not properly set up');
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      customer.password_hash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Generate tokens
    const payload: JwtPayload = {
      id: customer.id,
      email: customer.email,
      nom: customer.nom,
      prenom: customer.prenom,
    };

    const accessToken: string = this.jwtService.sign(payload, {
      expiresIn: '2d',
      secret: process.env.JWT_SECRET || 'your-secret-key',
    });

    const refreshToken: string = this.jwtService.sign(payload, {
      expiresIn: '7d',
      secret: process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key',
    });

    return {
      accessToken,
      refreshToken,
      customer: {
        id: customer.id,
        email: customer.email,
        nom: customer.nom,
        prenom: customer.prenom,
        civilite: customer.civilite,
        telephone: customer.telephone,
        ville: customer.ville,
        societe: customer.societe,
      },
    };
  }

  refreshToken(refreshToken: string): any {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key',
      }) as JwtPayload;

      const accessToken: string = this.jwtService.sign(
        {
          id: payload.id,
          email: payload.email,
          nom: payload.nom,
          prenom: payload.prenom,
        },
        {
          expiresIn: '15m',
          secret: process.env.JWT_SECRET || 'your-secret-key',
        },
      );

      return {
        accessToken,
        refreshToken,
      };
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async validateUser(payload: JwtPayload): Promise<Customer> {
    const customers: Customer[] = await this.databaseService.executeQuery<
      Customer[]
    >(customerQueries.GET_CUSTOMER_BY_ID, [payload.id]);

    if (!customers || customers.length === 0) {
      throw new UnauthorizedException('User not found');
    }

    return customers[0];
  }
}
