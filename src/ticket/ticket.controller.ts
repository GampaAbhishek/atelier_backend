/* eslint-disable @typescript-eslint/no-unsafe-return */
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { TicketService } from './ticket.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateTicketDto, UpdateTicketDto } from './dto';

@ApiTags('Tickets')
@ApiBearerAuth('bearer')
@Controller('tickets')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async getAllTickets(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('customerId') customerId?: string,
  ) {
    try {
      const pageNum = page ? parseInt(page, 10) : 1;
      const limitNum = limit ? parseInt(limit, 10) : 10;
      const customerIdNum = customerId ? parseInt(customerId, 10) : undefined;
      return await this.ticketService.getAllTickets(
        pageNum,
        limitNum,
        customerIdNum,
      );
    } catch (error) {
      console.error('Get all tickets error:', error);
      throw new BadRequestException('Failed to fetch tickets');
    }
  }

  @Get('stats/dashboard')
  @UseGuards(JwtAuthGuard)
  async getDashboardStats() {
    return this.ticketService.getDashboardStats();
  }

  @Get('search')
  @UseGuards(JwtAuthGuard)
  async searchTickets(
    @Query('q') searchTerm: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.ticketService.searchTickets(searchTerm, pageNum, limitNum);
  }

  @Get('status/:status')
  @UseGuards(JwtAuthGuard)
  async getTicketsByStatus(
    @Param('status') status: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.ticketService.getTicketsByStatus(status, pageNum, limitNum);
  }

  @Get('priorite/:priorite')
  @UseGuards(JwtAuthGuard)
  async getTicketsByPriorite(
    @Param('priorite') priorite: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.ticketService.getTicketsByPriorite(priorite, pageNum, limitNum);
  }

  @Get(':id/timer')
  @UseGuards(JwtAuthGuard)
  getTicketTimer(@Param('id', ParseIntPipe) id: number): Promise<{
    status: string;
    timerStartedAt: Date | null;
    timerEndedAt: Date | null;
    elapsedSeconds?: number;
  }> {
    return this.ticketService.getTicketTimerStatus(id);
  }

  @Patch(':id/timer')
  @UseGuards(JwtAuthGuard)
  toggleTicketTimer(@Param('id', ParseIntPipe) id: number): Promise<{
    message: string;
    timerStatus: string;
    timerStartedAt: Date | null;
    timerEndedAt: Date | null;
    elapsedSeconds?: number;
  }> {
    return this.ticketService.toggleTicketTimer(id);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async getTicketById(@Param('id', ParseIntPipe) id: number) {
    return this.ticketService.getTicketById(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('piece_jointe'))
  async createTicket(
    @Body() createTicketDto: CreateTicketDto,
    @UploadedFile() file?: any,
  ) {
    return this.ticketService.createTicket(createTicketDto, file);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('piece_jointe'))
  async updateTicket(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTicketDto: UpdateTicketDto,
    @UploadedFile() file?: any,
  ) {
    return this.ticketService.updateTicket(id, updateTicketDto, file);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deleteTicket(@Param('id', ParseIntPipe) id: number) {
    return this.ticketService.deleteTicket(id);
  }
}
