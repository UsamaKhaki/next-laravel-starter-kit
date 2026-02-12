import { Controller } from '@nestjs/common';
import { TsRestHandler, tsRestHandler } from '@ts-rest/nest';
import { contract } from '@repo/contracts';
import { AuthService } from './auth.service';
import { Public } from '../../common/decorators';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @TsRestHandler(contract.auth.login)
  async login() {
    return tsRestHandler(contract.auth.login, async ({ body }) => {
      const result = await this.authService.login(body.email, body.password);

      if (!result) {
        return { status: 401 as const, body: { message: 'Invalid credentials' } };
      }

      return { status: 200 as const, body: result };
    });
  }

  @Public()
  @TsRestHandler(contract.auth.register)
  async register() {
    return tsRestHandler(contract.auth.register, async ({ body }) => {
      const result = await this.authService.register(body);

      if (!result) {
        return { status: 409 as const, body: { message: 'User already exists' } };
      }

      return { status: 201 as const, body: result };
    });
  }

  @Public()
  @TsRestHandler(contract.auth.refreshToken)
  async refreshToken() {
    return tsRestHandler(contract.auth.refreshToken, async ({ body }) => {
      const result = await this.authService.refreshToken(body.refreshToken);

      if (!result) {
        return { status: 401 as const, body: { message: 'Invalid refresh token' } };
      }

      return { status: 200 as const, body: result };
    });
  }

  @Public()
  @TsRestHandler(contract.auth.forgotPassword)
  async forgotPassword() {
    return tsRestHandler(contract.auth.forgotPassword, async ({ body }) => {
      const result = await this.authService.forgotPassword(body.email);

      if (!result) {
        return { status: 404 as const, body: { message: 'User not found' } };
      }

      return { status: 200 as const, body: { message: 'OTP sent to your email' } };
    });
  }

  @Public()
  @TsRestHandler(contract.auth.verifyOtp)
  async verifyOtp() {
    return tsRestHandler(contract.auth.verifyOtp, async ({ body }) => {
      const result = await this.authService.verifyOtp(body.email, body.otp);

      if (!result) {
        return { status: 400 as const, body: { message: 'Invalid or expired OTP' } };
      }

      return { status: 200 as const, body: { message: 'OTP verified successfully' } };
    });
  }

  @Public()
  @TsRestHandler(contract.auth.resetPassword)
  async resetPassword() {
    return tsRestHandler(contract.auth.resetPassword, async ({ body }) => {
      const result = await this.authService.resetPassword(body.email, body.otp, body.password);

      if (!result) {
        return { status: 400 as const, body: { message: 'Invalid or expired OTP' } };
      }

      return { status: 200 as const, body: { message: 'Password reset successfully' } };
    });
  }
}
