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


import { QuoteTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/quotes/infrastructure/adapters/out/database/typeorm/entities/quotes.typeorm.entity';
import { UserClientTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/user/user-clients/infrastructure/out/database/typeorm/entities';
import { UserTechnicianTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/user/user-technicians/infrastructure/adapters/out/database/typeorm/entities/user-technician.typeorm.entity';

@Entity('maintenance_orders')
export class MaintenanceOrderTypeormEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'equipment_type' })
  equipmentType: string;

  @Column()
  brand: string;

  @Column()
  model: string;

  @Column({ name: 'serial_number' })
  serialNumber: string;

  @Column({ name: 'failure_description', type: 'text' })
  failureDescription: string;

  @Column()
  state: string;

  @Column()
  priority: string;

  @Column({ name: 'received_at', type: 'timestamp', nullable: true })
  receivedAt: Date;

  @Column({ name: 'assigned_at', type: 'timestamp', nullable: true })
  assignedAt: Date;

  @Column({ name: 'estimated_delivery_at', type: 'timestamp', nullable: true })
  estimatedDeliveryAt: Date;

  @Column({ name: 'delivered_at', type: 'timestamp', nullable: true })
  deliveredAt: Date;

  @Column({ type: 'text', nullable: true })
  observations: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;

  @OneToMany(() => QuoteTypeormEntity, (quote) => quote.order)
  quotes: QuoteTypeormEntity[];

  @ManyToOne(() => UserClientTypeormEntity, (client) => client.orders)
  @JoinColumn({ name: 'client_id' })
  client: UserClientTypeormEntity;

  @ManyToOne(() => UserTechnicianTypeormEntity, (technician) => technician.orders, { eager: true })
  @JoinColumn({ name: 'technician_id' })
  technician: UserTechnicianTypeormEntity;
}
