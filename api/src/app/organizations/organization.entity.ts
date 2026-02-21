import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Organization {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  // parent organization (for hierarchy)
  @Column({ nullable: true })
  parentId: number;
}
