import { Controller, Get, Post, Body, Param, Delete, Patch } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { User } from './user.entity';
import { Paginated, Paginate, PaginateQuery } from 'nestjs-paginate';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}

  @Get()
  @ApiOkResponse({ type: User, isArray: true, description: 'Paginated users (meta у відповіді)' })
  getUsers(@Paginate() query: PaginateQuery): Promise<Paginated<User>> {
    return this.users.findAll(query);
  }

  @Get(':id')
  @ApiOkResponse({ type: User })
  getOne(@Param('id') id: number): Promise<User> {
    return this.users.findOne(Number(id));
  }

  @Post()
  @ApiOkResponse({ type: User })
  create(@Body() dto: CreateUserDto): Promise<User> {
    return this.users.create(dto);
  }

  @Patch(':id')
  @ApiOkResponse({ type: User })
  update(@Param('id') id: number, @Body() dto: UpdateUserDto): Promise<User> {
    return this.users.update(Number(id), dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.users.remove(Number(id));
  }
}
