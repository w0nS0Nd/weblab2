import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Factory } from 'nestjs-seeder';

@Entity('users')
export class User {
  @ApiProperty()
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Alice Johnson' })
  @Column({ length: 120 })
  @Factory((faker) => faker.person.fullName())
  name: string;

  @ApiProperty({ example: 'alice@example.com' })
  @Column({ unique: true })
  @Factory((faker) => faker.internet.email().toLowerCase())
  email: string;

  @Column({ select: false })
  @Factory((faker) => faker.internet.password())
  password: string;

  @ApiProperty()
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ApiProperty()
  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
