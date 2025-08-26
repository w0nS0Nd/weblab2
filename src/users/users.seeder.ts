import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seeder } from 'nestjs-seeder';
import { User } from './user.entity';
import { DataFactory } from 'nestjs-seeder';

@Injectable()
export class UsersSeeder implements Seeder {
  constructor(@InjectRepository(User) private readonly repo: Repository<User>) {}

  async seed(): Promise<any> {
    const users = DataFactory.createForClass(User).generate(30);
    return this.repo.save(users);
  }

  async drop(): Promise<any> {
    await this.repo.query(`TRUNCATE TABLE "users" RESTART IDENTITY CASCADE`);
  }
}
