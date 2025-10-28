

import { UserClientTypeormEntity } from "apps/multi-nestjs-maintenance-management/src/user/user-clients/infrastructure/out/database/typeorm/entities";
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from "typeorm";


@Entity('persons')
export class UserPersonTypeormEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  name: string;

  @Column({ name: 'document_number', unique: true, nullable: false })
  documentNumber: string;

  @Column({ name: 'document_type' })
  documentType: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  address: string;

  @Column({ unique: true, nullable: false })
  email: string;

  @Column({ name: 'person_type' })
  personType: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;

  // Relationships
  @OneToMany(() => UserClientTypeormEntity, (client) => client.person)
  clients: UserClientTypeormEntity[];
}
