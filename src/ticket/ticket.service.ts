/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { TicketRepository } from './repositories/ticket.repository';
import { TicketValidatorService } from '../common/services/ticket-validator.service';
import { FileUploadService } from '../common/services/file-upload.service';
import { CreateTicketDto, UpdateTicketDto } from './dto';
import { Ticket } from '../common/interfaces/ticket.interface';

@Injectable()
export class TicketService {
  constructor(
    private readonly ticketRepository: TicketRepository,
    private readonly validator: TicketValidatorService,
    private readonly fileUploadService: FileUploadService,
  ) {}

  async getAllTickets(
    page: number = 1,
    limit: number = 10,
    customerId?: number,
  ): Promise<{ data: Ticket[]; pagination: any }> {
    const offset = (page - 1) * limit;

    try {
      const tickets = await this.ticketRepository.findAll(
        limit,
        offset,
        customerId,
      );
      const total = await this.ticketRepository.getCount(customerId);

      return {
        data: tickets,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      console.error('Create customer error:', error);
      throw new BadRequestException('Failed to fetch tickets');
    }
  }

  async getTicketById(id: number): Promise<Ticket> {
    try {
      const ticket = await this.ticketRepository.findById(id);

      if (!ticket) {
        throw new NotFoundException('Ticket not found');
      }

      return ticket;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new BadRequestException('Failed to fetch ticket');
    }
  }

  async getTicketTimerStatus(id: number): Promise<{
    status: string;
    timerStartedAt: Date | null;
    timerEndedAt: Date | null;
    elapsedSeconds: number;
    canStart: boolean;
    canStop: boolean;
    durationGap: string;
  }> {
    const ticket = await this.getTicketById(id);

    const timerStartedAt = ticket.timer_started_at
      ? new Date(ticket.timer_started_at)
      : null;
    const timerEndedAt = ticket.timer_ended_at
      ? new Date(ticket.timer_ended_at)
      : null;

    let status = 'not_started';
    if (timerStartedAt && !timerEndedAt) {
      status = 'running';
    } else if (timerStartedAt && timerEndedAt) {
      status = 'ended';
    }

    let elapsedSeconds = 0;
    let durationGap = '00:00:00';

    if (timerStartedAt) {
      const end = timerEndedAt || new Date();
      elapsedSeconds = Math.max(
        0,
        Math.round((end.getTime() - timerStartedAt.getTime()) / 1000),
      );

      const hours = Math.floor(elapsedSeconds / 3600);
      const minutes = Math.floor((elapsedSeconds % 3600) / 60);
      const seconds = elapsedSeconds % 60;
      durationGap = `${hours.toString().padStart(2, '0')}:${minutes
        .toString()
        .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    const canStart = status === 'not_started' || status === 'ended';
    const canStop = status === 'running';

    return {
      status,
      timerStartedAt,
      timerEndedAt,
      elapsedSeconds,
      canStart,
      canStop,
      durationGap,
    };
  }

  async toggleTicketTimer(id: number): Promise<{
    message: string;
    timerStatus: string;
    timerStartedAt: Date | null;
    timerEndedAt: Date | null;
    elapsedSeconds?: number;
  }> {
    try {
      const ticket = await this.getTicketById(id);

      const timerStartedAt = ticket.timer_started_at
        ? new Date(ticket.timer_started_at)
        : null;
      const timerEndedAt = ticket.timer_ended_at
        ? new Date(ticket.timer_ended_at)
        : null;

      let newTimerStartedAt: Date | null = null;
      let newTimerEndedAt: Date | null = null;
      let newStatus = ticket.status || 'Ouvert';
      let message = '';

      if (!timerStartedAt || (timerStartedAt && timerEndedAt)) {
        // start new timer; if ended before, reset
        newTimerStartedAt = new Date();
        newTimerEndedAt = null;
        newStatus = 'En Cours';
        message = 'Timer started';
      } else {
        // running -> end
        newTimerStartedAt = timerStartedAt;
        newTimerEndedAt = new Date();
        newStatus = 'Fermé';
        message = 'Timer stopped';
      }

      await this.ticketRepository.updateTimer(
        id,
        newTimerStartedAt,
        newTimerEndedAt,
        newStatus,
      );

      const timerInfo = await this.getTicketTimerStatus(id);
      return {
        message,
        timerStatus: timerInfo.status,
        timerStartedAt: timerInfo.timerStartedAt,
        timerEndedAt: timerInfo.timerEndedAt,
        elapsedSeconds: timerInfo.elapsedSeconds,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      if (error instanceof BadRequestException) throw error;
      console.error('Toggle ticket timer error:', error);
      throw new BadRequestException('Failed to toggle ticket timer');
    }
  }

  async searchTickets(
    searchTerm: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: Ticket[];
    search: string;
    page: number;
    limit: number;
  }> {
    if (!searchTerm || searchTerm.trim().length === 0) {
      throw new BadRequestException('Search term is required');
    }

    try {
      const offset = (page - 1) * limit;
      const tickets = await this.ticketRepository.search(
        searchTerm,
        limit,
        offset,
      );

      return {
        data: tickets,
        search: searchTerm,
        page,
        limit,
      };
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      console.error('Create customer error:', error);
      throw new BadRequestException('Failed to search tickets');
    }
  }

  async getTicketsByStatus(
    status: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: Ticket[];
    status: string;
    page: number;
    limit: number;
  }> {
    const validStatuses = ['Ouvert', 'Fermé', 'En Attente', 'En Cours'];
    if (!validStatuses.includes(status)) {
      throw new BadRequestException(
        `Status must be one of: ${validStatuses.join(', ')}`,
      );
    }

    try {
      const offset = (page - 1) * limit;
      const tickets = await this.ticketRepository.getByStatus(
        status,
        limit,
        offset,
      );

      return {
        data: tickets,
        status,
        page,
        limit,
      };
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      console.error('Create customer error:', error);
      throw new BadRequestException('Failed to fetch tickets by status');
    }
  }

  async getTicketsByPriorite(
    priorite: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    data: Ticket[];
    priorite: string;
    page: number;
    limit: number;
  }> {
    const validPriorities = ['Basse', 'Moyenne', 'Haute', 'Critique'];
    if (!validPriorities.includes(priorite)) {
      throw new BadRequestException(
        `Priorite must be one of: ${validPriorities.join(', ')}`,
      );
    }

    try {
      const offset = (page - 1) * limit;
      const tickets = await this.ticketRepository.getByPriorite(
        priorite,
        limit,
        offset,
      );

      return {
        data: tickets,
        priorite,
        page,
        limit,
      };
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      console.error('Create customer error:', error);
      throw new BadRequestException('Failed to fetch tickets by priorite');
    }
  }

  async createTicket(
    createTicketDto: CreateTicketDto,
    file?: any,
  ): Promise<{ id: number; message: string; sujet: string }> {
    // Validate input
    this.validator.validateCreateTicket(createTicketDto);

    try {
      // Convert file to base64 if provided
      let pieceJointeBase64: string | null = null;
      if (file) {
        const fileData = this.fileUploadService.convertFileToBase64(file);
        pieceJointeBase64 = fileData?.base64 || null;
      }

      // Create ticket with base64 data and auto-start timer
      const ticketData = {
        ...createTicketDto,
        piece_jointe: pieceJointeBase64,
        customerId: createTicketDto.customerId
          ? parseInt(createTicketDto.customerId, 10)
          : undefined,
        timer_started_at: new Date(),
        status: 'En Cours',
      };
      const ticketId = await this.ticketRepository.create(ticketData);

      return {
        id: ticketId,
        message: 'Ticket created successfully',
        sujet: createTicketDto.sujet,
      };
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      console.error('Create ticket error:', error);
      throw new BadRequestException('Failed to create ticket');
    }
  }

  async updateTicket(
    id: number,
    updateTicketDto: UpdateTicketDto,
    file?: any,
  ): Promise<{ message: string; data: Ticket }> {
    try {
      // Check if ticket exists
      const ticket = await this.getTicketById(id);
      if (!ticket) {
        throw new NotFoundException('Ticket not found');
      }

      // Handle file update if provided
      const updateData = { ...updateTicketDto };
      if (file) {
        // Convert file to base64
        const fileData = this.fileUploadService.convertFileToBase64(file);
        updateData.piece_jointe = fileData?.base64 || undefined;
      }

      // Update ticket data
      await this.ticketRepository.update(id, updateData);

      // Fetch and return updated ticket
      const updatedTicket = await this.getTicketById(id);

      return {
        message: 'Ticket updated successfully',
        data: updatedTicket,
      };
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      console.error('Update ticket error:', error);
      throw new BadRequestException('Failed to update ticket');
    }
  }

  async deleteTicket(id: number): Promise<{ message: string; id: number }> {
    try {
      // Check if ticket exists
      await this.getTicketById(id);

      // Delete ticket
      await this.ticketRepository.delete(id);

      return {
        message: 'Ticket deleted successfully',
        id,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      console.error('Delete ticket error:', error);
      throw new BadRequestException('Failed to delete ticket');
    }
  }

  async getDashboardStats(): Promise<{
    averageResponseTime: string | null;
    openTickets: number;
    resolvedTickets: number;
  }> {
    try {
      const averageSeconds =
        await this.ticketRepository.getAverageResponseTime();
      const openCount = await this.ticketRepository.getCountOpenTickets();
      const resolvedCount =
        await this.ticketRepository.getCountResolvedTickets();

      // Convert average seconds to HH:mm:ss format
      let averageResponseTime: string | null = null;
      if (averageSeconds !== null) {
        const hours = Math.floor(averageSeconds / 3600);
        const minutes = Math.floor((averageSeconds % 3600) / 60);
        const seconds = averageSeconds % 60;
        averageResponseTime = `${hours.toString().padStart(2, '0')}:${minutes
          .toString()
          .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      }

      return {
        averageResponseTime,
        openTickets: openCount,
        resolvedTickets: resolvedCount,
      };
    } catch (error) {
      console.error('Get dashboard stats error:', error);
      throw new BadRequestException('Failed to fetch dashboard statistics');
    }
  }
}
