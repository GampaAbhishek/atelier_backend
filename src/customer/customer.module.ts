import { Module } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CustomerController } from './customer.controller';
import { CustomerRepository } from './repositories/customer.repository';
import { DatabaseModule } from '../database/database.module';
import { AuthModule } from '../auth/auth.module';
import { PasswordHasherService } from '../common/services/password-hasher.service';
import { CustomerValidatorService } from '../common/services/customer-validator.service';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [CustomerController],
  providers: [
    CustomerService,
    CustomerRepository,
    PasswordHasherService,
    CustomerValidatorService,
  ],
})
export class CustomerModule {}
