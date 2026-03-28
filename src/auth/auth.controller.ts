/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Controller,
  Post,
  Get,
  Body,
  BadRequestException,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() loginDto: { email: string; password: string }) {
    if (!loginDto.email || !loginDto.password) {
      throw new BadRequestException('Email and password are required');
    }

    return this.authService.login(loginDto.email, loginDto.password);
  }

  @Post('refresh')
  async refreshToken(@Body() body: { refreshToken: string }): Promise<any> {
    if (!body.refreshToken) {
      throw new BadRequestException('Refresh token is required');
    }

    return await this.authService.refreshToken(body.refreshToken);
  }

  @Get('validate-token')
  @UseGuards(JwtAuthGuard)
  // eslint-disable-next-line @typescript-eslint/require-await
  async validateToken(@Request() req: any) {
    const user = req.user;
    return {
      valid: true,
      message: 'Token is valid',
      user: {
        id: user.id,
        email: user.email,
        nom: user.nom,
        prenom: user.prenom,
      },
      expiresIn: '15m',
    };
  }

  @Get('token-info')
  @UseGuards(JwtAuthGuard)
  // eslint-disable-next-line @typescript-eslint/require-await
  async getTokenInfo(@Request() req: any) {
    const user = req.user;
    return {
      status: 'valid',
      user: user,
      timestamp: new Date().toISOString(),
    };
  }
}
