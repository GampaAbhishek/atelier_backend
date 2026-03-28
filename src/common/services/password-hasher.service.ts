/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

export interface IPasswordHasher {
  hash(password: string): Promise<string>;
  compare(password: string, hash: string): Promise<boolean>;
}

@Injectable()
export class PasswordHasherService implements IPasswordHasher {
  private readonly rounds = 10;

  async hash(password: string | undefined): Promise<string> {
    if (!password) {
      throw new Error('Password is required');
    }
    return await bcrypt.hash(password, this.rounds);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async compare(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
