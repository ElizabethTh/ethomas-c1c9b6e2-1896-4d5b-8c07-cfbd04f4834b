import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum UserRole {
  OWNER = 'Owner',
  ADMIN = 'Admin',
  VIEWER = 'Viewer',
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    type: 'text',
  })
  role: UserRole;

  @Column({ nullable: true })
  organizationId: number;
}