import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { UserClientMapper } from '../database/typeorm/mappers/user-client.mapper';
import { UserClient } from '../../../domain/entities';
import { UserClientFilterDto } from '../../../application/ports/in/dtos/user-client-filter.dto';
import type { UserClientRepositoryPort } from '../../../application/ports/out/repositories/user-client-repository.port';
import { UserClientTypeormEntity } from 'apps/multi-nestjs-maintenance-management/src/user/user-clients/infrastructure/out/database/typeorm/entities';

@Injectable()
export class UserClientRepository implements UserClientRepositoryPort {
  constructor(
    @InjectRepository(UserClientTypeormEntity)
    private readonly clientTypeOrmRepository: Repository<UserClientTypeormEntity>,
  ) {}

  async create(userClient: UserClient): Promise<UserClient> {
    const entity = UserClientMapper.toTypeorm(userClient);
    const saved = await this.clientTypeOrmRepository.save(entity);
    return UserClientMapper.toDomain(saved);
  }

  async getAll(filters: UserClientFilterDto): Promise<UserClient[]> {
    // Tu lógica existente de getAll está correcta, pero es la que activa el error
    // de UUID al mapear datos inválidos. Por eso creamos existsByClientCode.
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 20;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (filters.clientCode) {
      where.clientCode = Like(`%${filters.clientCode}%`);
    }

    if (filters.search) {
      const qb = this.clientTypeOrmRepository.createQueryBuilder('client');
      qb.where('client.name LIKE :search OR client.email LIKE :search OR client.phone LIKE :search', {
        search: `%${filters.search}%`,
      });

      if (filters.clientCode) {
        qb.andWhere('client.clientCode LIKE :clientCode', { clientCode: `%${filters.clientCode}%` });
      }

      qb.skip(skip).take(limit);
      const [items] = await qb.getManyAndCount();
      return items.map(UserClientMapper.toDomain);
    }

    const [entities] = await this.clientTypeOrmRepository.findAndCount({ where, skip, take: limit });
    return entities.map(UserClientMapper.toDomain);
  }

  async findById(id: string): Promise<UserClient | null> {
    const found = await this.clientTypeOrmRepository.findOne({ where: { id } });
    return found ? UserClientMapper.toDomain(found) : null;
  }

  async update(id: string, userClient: UserClient): Promise<UserClient> {
    const entity = UserClientMapper.toTypeorm(userClient);
    entity.id = id; // asegurar que actualiza el registro correcto
    const saved = await this.clientTypeOrmRepository.save(entity);
    return UserClientMapper.toDomain(saved);
  }

  async delete(id: string): Promise<void> {
    await this.clientTypeOrmRepository.delete(id);
  }

  // 🎯 CORRECCIÓN TS2420: Implementación del método 'existsByClientCode'
  async existsByClientCode(clientCode: string): Promise<boolean> {
    const exists = await this.clientTypeOrmRepository.exists({
        where: { 
            // Usa el nombre de la columna en la entidad de TypeORM, que parece ser 'clientCode'
            clientCode: clientCode 
        },
    });
    
    return exists;
  }
}