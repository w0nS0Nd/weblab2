import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { paginate, Paginated } from 'nestjs-paginate';
import type { PaginateQuery } from 'nestjs-paginate';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private readonly repo: Repository<User>) {}

  async findAll(query: PaginateQuery): Promise<Paginated<User>> {
    return paginate(query, this.repo, {
      relations: [],
      sortableColumns: ['id', 'name', 'email', 'createdAt'],
      searchableColumns: ['name', 'email'],
      defaultSortBy: [['id', 'DESC']],
      select: ['id', 'name', 'email', 'createdAt', 'updatedAt'],
      maxLimit: 50,
      defaultLimit: 10,
    });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  async create(dto: CreateUserDto): Promise<User> {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    await this.repo.update(id, dto);
    return this.findOne(id); 
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
  }
}
