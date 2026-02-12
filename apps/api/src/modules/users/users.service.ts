import { Injectable, Logger } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import type { User, UpdateUser } from '@repo/contracts';

/**
 * UsersService — single responsibility: business logic.
 * Does NOT handle HTTP concerns or database queries directly.
 */
@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(private readonly usersRepository: UsersRepository) {}

  async findById(id: string): Promise<User | null> {
    const user = await this.usersRepository.findById(id);

    if (!user) {
      return null;
    }

    return this.toUserResponse(user);
  }

  async findAll(page: number, limit: number) {
    const { users, total } = await this.usersRepository.findAll(page, limit);

    return {
      data: users.map(this.toUserResponse),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async update(id: string, data: UpdateUser): Promise<User | null> {
    const existing = await this.usersRepository.findById(id);

    if (!existing) {
      return null;
    }

    const updated = await this.usersRepository.update(id, data);
    return this.toUserResponse(updated);
  }

  async delete(id: string): Promise<boolean> {
    const existing = await this.usersRepository.findById(id);

    if (!existing) {
      return false;
    }

    await this.usersRepository.delete(id);
    this.logger.log(`User ${id} deleted`);
    return true;
  }

  /**
   * Map database entity to API response shape.
   * Strips sensitive fields (password) and formats dates.
   */
  private toUserResponse(user: {
    id: string;
    email: string;
    name: string | null;
    createdAt: Date;
    updatedAt: Date;
  }): User {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }
}
