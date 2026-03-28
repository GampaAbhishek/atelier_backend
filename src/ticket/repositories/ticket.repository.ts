/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
import { ticketQueries } from '../../database/ticket.queries';
import { Ticket } from '../../common/interfaces/ticket.interface';

export interface ITicketRepository {
  findById(id: number): Promise<Ticket | null>;
  findAll(limit: number, offset: number): Promise<Ticket[]>;
  search(searchTerm: string, limit: number, offset: number): Promise<Ticket[]>;
  getCount(): Promise<number>;
  getByStatus(status: string, limit: number, offset: number): Promise<Ticket[]>;
  getByPriorite(
    priorite: string,
    limit: number,
    offset: number,
  ): Promise<Ticket[]>;
  create(ticketData: Partial<Ticket>): Promise<number>;
  update(id: number, ticketData: Partial<Ticket>): Promise<void>;
  updateTimer(
    id: number,
    timerStartedAt: Date | null,
    timerEndedAt: Date | null,
    status: string,
  ): Promise<void>;
  delete(id: number): Promise<void>;
  getCountOpenTickets(): Promise<number>;
  getCountResolvedTickets(): Promise<number>;
  getAverageResponseTime(): Promise<number | null>;
}

@Injectable()
export class TicketRepository implements ITicketRepository {
  constructor(private readonly databaseService: DatabaseService) {}

  async findById(id: number): Promise<Ticket | null> {
    const result: Ticket[] = await this.databaseService.executeQuery<Ticket[]>(
      ticketQueries.GET_TICKET_BY_ID,
      [id],
    );

    return result && result.length > 0 ? result[0] : null;
  }

  async findAll(
    limit: number,
    offset: number,
    customerId?: number,
  ): Promise<Ticket[]> {
    const safeOffset = Math.max(0, parseInt(String(offset), 10) || 0);
    const safeLimit = Math.max(1, parseInt(String(limit), 10) || 10);
    const safeCustomerId = customerId ? parseInt(String(customerId), 10) : 0;
    const result: Ticket[] = await this.databaseService.executeHardcodedQuery<
      Ticket[]
    >(ticketQueries.GET_ALL_TICKETS, [safeCustomerId, safeLimit, safeOffset]);

    return result || [];
  }

  async search(
    searchTerm: string,
    limit: number,
    offset: number,
  ): Promise<Ticket[]> {
    const safeOffset = Math.max(0, parseInt(String(offset), 10) || 0);
    const safeLimit = Math.max(1, parseInt(String(limit), 10) || 10);
    const searchPattern = `%${searchTerm}%`;
    const result: Ticket[] = await this.databaseService.executeQuery<Ticket[]>(
      ticketQueries.SEARCH_TICKETS,
      [searchPattern, searchPattern, searchPattern, safeLimit, safeOffset],
    );

    return result || [];
  }

  async getCount(customerId?: number): Promise<number> {
    const result: any[] = await this.databaseService.executeQuery(
      ticketQueries.GET_TICKETS_COUNT,
      [customerId],
    );

    return result && result.length > 0 ? result[0].total : 0;
  }

  async getByStatus(
    status: string,
    limit: number,
    offset: number,
  ): Promise<Ticket[]> {
    const safeOffset = Math.max(0, parseInt(String(offset), 10) || 0);
    const safeLimit = Math.max(1, parseInt(String(limit), 10) || 10);
    const result: Ticket[] = await this.databaseService.executeQuery<Ticket[]>(
      ticketQueries.GET_TICKETS_BY_STATUS,
      [status, safeLimit, safeOffset],
    );

    return result || [];
  }

  async getByPriorite(
    priorite: string,
    limit: number,
    offset: number,
  ): Promise<Ticket[]> {
    const safeOffset = Math.max(0, parseInt(String(offset), 10) || 0);
    const safeLimit = Math.max(1, parseInt(String(limit), 10) || 10);
    const result: Ticket[] = await this.databaseService.executeQuery<Ticket[]>(
      ticketQueries.GET_TICKETS_BY_PRIORITE,
      [priorite, safeLimit, safeOffset],
    );

    return result || [];
  }

  async create(ticketData: Partial<Ticket>): Promise<number> {
    const result: any = await this.databaseService.executeInsert(
      ticketQueries.CREATE_TICKET,
      [
        ticketData.poste,
        ticketData.type,
        ticketData.priorite,
        ticketData.impact,
        ticketData.sujet,
        ticketData.description,
        ticketData.piece_jointe || null,
        ticketData.customerId,
        ticketData.timer_started_at || null,
        ticketData.status || null,
      ],
    );

    return result.insertId;
  }

  async update(id: number, ticketData: Partial<Ticket>): Promise<void> {
    await this.databaseService.executeQuery(ticketQueries.UPDATE_TICKET, [
      ticketData.poste || null,
      ticketData.type || null,
      ticketData.priorite || null,
      ticketData.impact || null,
      ticketData.sujet || null,
      ticketData.description || null,
      ticketData.piece_jointe || null,
      ticketData.status || null,
      id,
    ]);
  }

  async updateTimer(
    id: number,
    timerStartedAt: Date | null,
    timerEndedAt: Date | null,
    status: string,
  ): Promise<void> {
    await this.databaseService.executeQuery(ticketQueries.UPDATE_TICKET_TIMER, [
      timerStartedAt,
      timerEndedAt,
      status,
      id,
    ]);
  }

  async delete(id: number): Promise<void> {
    await this.databaseService.executeQuery(ticketQueries.DELETE_TICKET, [id]);
  }

  async getCountOpenTickets(): Promise<number> {
    const result: any[] = await this.databaseService.executeQuery(
      ticketQueries.COUNT_OPEN_TICKETS,
      [],
    );

    return result && result.length > 0 ? result[0].total : 0;
  }

  async getCountResolvedTickets(): Promise<number> {
    const result: any[] = await this.databaseService.executeQuery(
      ticketQueries.COUNT_RESOLVED_TICKETS,
      [],
    );

    return result && result.length > 0 ? result[0].total : 0;
  }

  async getAverageResponseTime(): Promise<number | null> {
    const result: any[] = await this.databaseService.executeQuery(
      ticketQueries.GET_AVERAGE_RESPONSE_TIME,
      [],
    );

    return result && result.length > 0 && result[0].average_seconds
      ? Math.round(result[0].average_seconds)
      : null;
  }
}
