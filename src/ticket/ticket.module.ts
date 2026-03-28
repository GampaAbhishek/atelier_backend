import { Module } from '@nestjs/common';
import { TicketService } from './ticket.service';
import { TicketController } from './ticket.controller';
import { TicketRepository } from './repositories/ticket.repository';
import { DatabaseModule } from '../database/database.module';
import { AuthModule } from '../auth/auth.module';
import { TicketValidatorService } from '../common/services/ticket-validator.service';
import { FileUploadService } from '../common/services/file-upload.service';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [TicketController],
  providers: [
    TicketService,
    TicketRepository,
    TicketValidatorService,
    FileUploadService,
  ],
})
export class TicketModule {}
