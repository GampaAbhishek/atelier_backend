/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, MinLength, IsIn } from 'class-validator';

export class CreateTicketDto {
  @IsString()
  @MinLength(2)
  poste!: string;

  @IsString()
  @MinLength(2)
  type!: string;

  @IsString()
  @IsIn(['basse', 'moyenne', 'haute', 'critique'])
  priorite!: string;

  @IsString()
  @IsIn([
    'aucun_impact',
    'site_desactive',
    'probleme_de_serveur',
    'mineur',
    'majeur',
    'crise',
  ])
  impact!: string;

  @IsString()
  @MinLength(5)
  sujet!: string;

  @IsString()
  @MinLength(10)
  description!: string;

  @IsString()
  customerId?: string;

  // piece_jointe is handled as file upload via @UseInterceptors(FileInterceptor)
  // Not validated with class-validator, handled in controller
}
