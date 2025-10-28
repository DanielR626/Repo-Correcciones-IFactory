
import { Column, Entity, PrimaryGeneratedColumn, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { MaintenanceOrderTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/maintenance-orders/infrastructure/adapters/out/database/typeorm/entities/maintenance-order.typeorm.entity';
import { UserPersonTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/user/user-persons/infrastructure/adapters/out/database/typeorm/entities/user-person.typeorm.entity';

@Entity('clients')
export class UserClientTypeormEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'client_code', unique: true })
  clientCode: string;

  @Column({ name: 'status' })
  status: string;

  @Column({ name: 'observations', type: 'text', nullable: true })
  observations?: string;

  @Column({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updatedAt: Date;

  // Relationships
  @OneToMany(() => MaintenanceOrderTypeormEntity, (order) => order.client)
  orders: MaintenanceOrderTypeormEntity[];

  @ManyToOne(() => UserPersonTypeormEntity, (person) => person.clients, { eager: true, nullable: false })
  @JoinColumn({ name: 'person_id' })
  person: UserPersonTypeormEntity;
}