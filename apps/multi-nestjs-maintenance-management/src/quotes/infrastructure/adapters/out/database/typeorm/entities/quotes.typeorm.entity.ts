import { MaintenanceOrderTypeormEntity as MaintenanceOrder } from 'apps/multi-nestjs-maintenance-management/src/maintenance-orders/infrastructure/adapters/out/database/typeorm/entities/maintenance-order.typeorm.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';


interface QuoteDetailEntity{
  item: string;
  quantity: number;
  price: number;
}

@Entity('quotes')
export class QuoteTypeormEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'quote_number' })
  quoteNumber: string;

  @Column({ type: 'json' })
  details: QuoteDetailEntity[];

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  vat: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  total: number;

  @Column()
  status: string;

  @Column({ name: 'generated_at', type: 'timestamp', nullable: true })
  generatedAt: Date;

  @Column({ name: 'responded_at', type: 'timestamp', nullable: true })
  respondedAt: Date;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => MaintenanceOrder, (order) => order.quotes, { eager: true })
  @JoinColumn({ name: 'order_id' })
  order: MaintenanceOrder;
}