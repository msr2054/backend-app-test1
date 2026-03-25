import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { Role } from '../user.types';

@Entity()
export class User {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  fname: string;

  @Column()
  lname: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: Role.Student })
  role: string;
}