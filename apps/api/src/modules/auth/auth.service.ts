import { Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { UsersRepository } from '../users/users.repository';
import { EmailService } from '../email/email.service';
import type { Register, TokenResponse, User } from '@repo/contracts';

/**
 * AuthService — single responsibility: authentication logic.
 * Handles login, registration, token generation and refresh.
 */
@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly emailService: EmailService,
  ) {}

  async login(email: string, password: string): Promise<TokenResponse | null> {
    const user = await this.usersRepository.findByEmail(email);

    if (!user) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return null;
    }

    return this.generateTokens(user.id, user.email);
  }

  async register(data: Register): Promise<User | null> {
    const existing = await this.usersRepository.findByEmail(data.email);

    if (existing) {
      return null;
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.usersRepository.create({
      email: data.email,
      name: data.name,
      password: hashedPassword,
    });

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }

  async refreshToken(refreshToken: string): Promise<TokenResponse | null> {
    try {
      const payload = this.jwtService.verify(refreshToken, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
      });

      return this.generateTokens(payload.sub, payload.email);
    } catch {
      this.logger.warn('Invalid refresh token attempt');
      return null;
    }
  }

  private generateTokens(userId: string, email: string): TokenResponse {
    const payload = { sub: userId, email };

    const accessToken = this.jwtService.sign(payload);

    const refreshToken = this.jwtService.sign(payload, {
      secret: this.configService.getOrThrow<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.configService.get<string>(
        'JWT_REFRESH_EXPIRES_IN',
        '7d',
      ) as `${number}${'s' | 'm' | 'h' | 'd'}`,
    });

    return { accessToken, refreshToken };
  }

  /**
   * Generate a 6-digit OTP, store it, and send it via email.
   */
  async forgotPassword(email: string): Promise<boolean> {
    const user = await this.usersRepository.findByEmail(email);
    if (!user) return false;

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await this.usersRepository.setOtp(email, otp, expiresAt);
    const sent = await this.emailService.sendOtp(email, otp);

    if (!sent) {
      this.logger.error(`Failed to send OTP to ${email}`);
    }

    return true; // Always return true to prevent email enumeration
  }

  /**
   * Verify that the OTP matches and hasn't expired.
   */
  async verifyOtp(email: string, otp: string): Promise<boolean> {
    const user = await this.usersRepository.findByEmail(email);
    if (!user || !user.otp || !user.otpExpiresAt) return false;
    if (user.otp !== otp) return false;
    if (new Date() > user.otpExpiresAt) return false;
    return true;
  }

  /**
   * Reset the password after OTP verification.
   */
  async resetPassword(email: string, otp: string, newPassword: string): Promise<boolean> {
    const isValid = await this.verifyOtp(email, otp);
    if (!isValid) return false;

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.usersRepository.updatePassword(email, hashedPassword);
    this.logger.log(`Password reset for ${email}`);
    return true;
  }
}
