import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum TaskCategory {
  WORK = 'Work',
  PERSONAL = 'Personal',
}

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({
    type: 'text',
  })
  category: TaskCategory;

  @Column()
  ownerId: number;

  @Column()
  organizationId: number;
}
