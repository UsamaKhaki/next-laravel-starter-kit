import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
import type { UpdateUser, CreateUser } from '@repo/contracts';

/**
 * UsersRepository — single responsibility: data access.
 * Wraps Prisma queries. Does NOT contain business logic.
 */
@Injectable()
export class UsersRepository {
  constructor(private readonly db: DatabaseService) {}

  async findById(id: string) {
    return this.db.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string) {
    return this.db.user.findUnique({ where: { email } });
  }

  async findAll(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      this.db.user.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.db.user.count(),
    ]);

    return { users, total };
  }

  async create(data: CreateUser & { password: string }) {
    return this.db.user.create({ data });
  }

  async update(id: string, data: UpdateUser) {
    return this.db.user.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return this.db.user.delete({ where: { id } });
  }

  async setOtp(email: string, otp: string, expiresAt: Date) {
    return this.db.user.update({
      where: { email },
      data: { otp, otpExpiresAt: expiresAt },
    });
  }

  async clearOtp(email: string) {
    return this.db.user.update({
      where: { email },
      data: { otp: null, otpExpiresAt: null },
    });
  }

  async updatePassword(email: string, hashedPassword: string) {
    return this.db.user.update({
      where: { email },
      data: { password: hashedPassword, otp: null, otpExpiresAt: null },
    });
  }
}
