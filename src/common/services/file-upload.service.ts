/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Injectable } from '@nestjs/common';
import { existsSync, mkdirSync, writeFileSync, unlinkSync } from 'fs';
import { randomUUID } from 'crypto';
import { join } from 'path';

@Injectable()
export class FileUploadService {
  private readonly uploadDir = join(process.cwd(), 'uploads', 'tickets');

  constructor() {
    this.ensureUploadDirExists();
  }

  private ensureUploadDirExists(): void {
    if (!existsSync(this.uploadDir)) {
      mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  convertFileToBase64(file: any): { base64: string; originalName: string } | null {
    if (!file) {
      return null;
    }

    try {
      const base64String = file.buffer.toString('base64');
      return {
        base64: base64String,
        originalName: file.originalname,
      };
    } catch (error) {
      console.error('File conversion error:', error);
      throw new Error('Failed to convert file to base64');
    }
  }

  saveFile(file: any): string | null {
    if (!file) {
      return null;
    }

    const timestamp = Date.now();
    const uniqueFilename = `${timestamp}-${randomUUID()}-${file.originalname}`;
    const filePath = join(this.uploadDir, uniqueFilename);

    try {
      writeFileSync(filePath, file.buffer);
      return uniqueFilename; // Return only filename, not full path
    } catch (error) {
      console.error('File save error:', error);
      throw new Error('Failed to save file');
    }
  }

  deleteFile(filename: string): void {
    if (!filename) return;

    try {
      const filePath = join(this.uploadDir, filename);
      if (existsSync(filePath)) {
        unlinkSync(filePath);
      }
    } catch (error) {
      console.error('File delete error:', error);
    }
  }

  getFilePath(filename: string): string | null {
    return filename ? join(this.uploadDir, filename) : null;
  }
}
