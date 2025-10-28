import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { UserPersonTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/user/user-persons/infrastructure/adapters/out/database/typeorm/entities/user-person.typeorm.entity';
import { MaintenanceOrderTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/maintenance-orders/infrastructure/adapters/out/database/typeorm/entities/maintenance-order.typeorm.entity';

/**
 * UserTechnicianTypeormEntity
 * TypeORM entity for user technicians.
 */
@Entity({ name: 'technicians' })
export class UserTechnicianTypeormEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'specialty', type: 'varchar', length: 100, nullable: false })
  specialty: string;

  @Column({ name: 'status', type: 'varchar', length: 20, nullable: false })
  status: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => UserPersonTypeormEntity, (person) => person.clients, { eager: true, nullable: false })
  @JoinColumn({ name: 'person_id' })
  person: UserPersonTypeormEntity;

  @OneToMany(() => MaintenanceOrderTypeormEntity, (order) => order.technician)
  orders: MaintenanceOrderTypeormEntity[];
}
