/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, IsEmail, IsOptional, MinLength } from 'class-validator';

export class UpdateCustomerDto {
  @IsOptional()
  @IsString()
  civilite?: string = undefined;

  @IsOptional()
  @IsString()
  @MinLength(2)
  nom?: string = undefined;

  @IsOptional()
  @IsString()
  @MinLength(2)
  prenom?: string = undefined;

  @IsOptional()
  @IsEmail()
  email?: string = undefined;

  @IsOptional()
  @IsString()
  telephone?: string = undefined;

  @IsOptional()
  @IsString()
  adresse?: string = undefined;

  @IsOptional()
  @IsString()
  code_postal?: string = undefined;

  @IsOptional()
  @IsString()
  ville?: string = undefined;

  @IsOptional()
  @IsString()
  departement?: string = undefined;

  @IsOptional()
  @IsString()
  societe?: string = undefined;

  @IsOptional()
  @IsString()
  site_web?: string = undefined;

  @IsOptional()
  @IsString()
  @MinLength(6)
  new_password?: string = undefined;
}
