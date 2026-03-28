import { Injectable, BadRequestException } from '@nestjs/common';
import { CreateTicketDto } from '../../ticket/dto/create-ticket.dto';

export interface ITicketValidator {
  validateCreateTicket(dto: CreateTicketDto): void;
}

@Injectable()
export class TicketValidatorService implements ITicketValidator {
  validateCreateTicket(dto: CreateTicketDto): void {
    if (!dto.poste || !dto.poste.trim()) {
      throw new BadRequestException('Poste is required');
    }

    if (!dto.type || !dto.type.trim()) {
      throw new BadRequestException('Type is required');
    }

    if (
      !dto.priorite ||
      !['basse', 'moyenne', 'haute', 'critique'].includes(dto.priorite)
    ) {
      throw new BadRequestException(
        'Priorite must be one of: Basse, Moyenne, Haute, Critique',
      );
    }

    if (
      !dto.impact ||
      ![
        'aucun_impact',
        'site_desactive',
        'probleme_de_serveur',
        'mineur',
        'majeur',
        'crise',
      ].includes(dto.impact)
    ) {
      throw new BadRequestException(
        'Impact must be one of: Aucun Impact, Site Désactivé, Problème de Serveur, Mineur, Majeur, Crise',
      );
    }

    if (!dto.sujet || dto.sujet.trim().length < 5) {
      throw new BadRequestException('Sujet must be at least 5 characters');
    }

    if (!dto.description || dto.description.trim().length < 10) {
      throw new BadRequestException(
        'Description must be at least 10 characters',
      );
    }
  }
}
