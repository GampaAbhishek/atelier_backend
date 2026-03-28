/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, IsEmail, IsOptional, MinLength } from 'class-validator';

export class CreateCustomerDto {
  @IsOptional()
  @IsString()
  civilite?: string;

  @IsString()
  @MinLength(2)
  nom?: string;

  @IsString()
  @MinLength(2)
  prenom: string | undefined;

  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  telephone?: string;

  @IsOptional()
  @IsString()
  adresse?: string;

  @IsOptional()
  @IsString()
  code_postal?: string;

  @IsOptional()
  @IsString()
  ville?: string;

  @IsOptional()
  @IsString()
  departement?: string;

  @IsOptional()
  @IsString()
  societe?: string;

  @IsOptional()
  @IsString()
  site_web?: string;

  @IsString()
  @MinLength(6)
  password?: string;
}
