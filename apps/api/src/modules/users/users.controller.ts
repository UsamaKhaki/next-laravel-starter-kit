import { Controller, UseGuards } from '@nestjs/common';
import { TsRestHandler, tsRestHandler } from '@ts-rest/nest';
import { contract } from '@repo/contracts';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../../common/guards';
import { CurrentUser } from '../../common/decorators';

/**
 * UsersController — single responsibility: HTTP request handling.
 * Delegates all business logic to UsersService.
 */
@Controller()
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @TsRestHandler(contract.users.getMe)
  async getMe(@CurrentUser() user: { userId: string }) {
    return tsRestHandler(contract.users.getMe, async () => {
      const result = await this.usersService.findById(user.userId);

      if (!result) {
        return { status: 401 as const, body: { message: 'User not found' } };
      }

      return { status: 200 as const, body: result };
    });
  }

  @TsRestHandler(contract.users.getUsers)
  async getUsers() {
    return tsRestHandler(contract.users.getUsers, async ({ query }) => {
      const result = await this.usersService.findAll(query.page, query.limit);
      return { status: 200 as const, body: result };
    });
  }

  @TsRestHandler(contract.users.getUser)
  async getUser() {
    return tsRestHandler(contract.users.getUser, async ({ params }) => {
      const result = await this.usersService.findById(params.id);

      if (!result) {
        return { status: 404 as const, body: { message: 'User not found' } };
      }

      return { status: 200 as const, body: result };
    });
  }

  @TsRestHandler(contract.users.updateUser)
  async updateUser() {
    return tsRestHandler(contract.users.updateUser, async ({ params, body }) => {
      const result = await this.usersService.update(params.id, body);

      if (!result) {
        return { status: 404 as const, body: { message: 'User not found' } };
      }

      return { status: 200 as const, body: result };
    });
  }

  @TsRestHandler(contract.users.deleteUser)
  async deleteUser() {
    return tsRestHandler(contract.users.deleteUser, async ({ params }) => {
      const result = await this.usersService.delete(params.id);

      if (!result) {
        return { status: 404 as const, body: { message: 'User not found' } };
      }

      return { status: 200 as const, body: { message: 'User deleted successfully' } };
    });
  }
}
