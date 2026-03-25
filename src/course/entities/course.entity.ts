import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Course {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  level: string;

  @Column('decimal')
  price: number;
}