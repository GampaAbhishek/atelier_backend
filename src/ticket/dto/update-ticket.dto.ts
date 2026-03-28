/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, IsOptional, MinLength, IsIn } from 'class-validator';

export class UpdateTicketDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  poste?: string = undefined;

  @IsOptional()
  @IsString()
  @MinLength(2)
  type?: string = undefined;

  @IsOptional()
  @IsString()
  @IsIn(['Basse', 'Moyenne', 'Haute', 'Critique'])
  priorite?: string = undefined;

  @IsOptional()
  @IsString()
  @IsIn(['Faible', 'Moyen', 'Élevé', 'Critique'])
  impact?: string = undefined;

  @IsOptional()
  @IsString()
  @MinLength(5)
  sujet?: string = undefined;

  @IsOptional()
  @IsString()
  @MinLength(10)
  description?: string = undefined;

  @IsOptional()
  @IsString()
  piece_jointe?: string = undefined;

  @IsOptional()
  @IsString()
  @IsIn(['Ouvert', 'Fermé', 'En Attente', 'En Cours'])
  status?: string = undefined;
}
