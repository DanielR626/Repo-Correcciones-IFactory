import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { UserClientMapper } from '../database/typeorm/mappers/user-client.mapper';
import { UserClient } from '../../../domain/entities';
import { UserClientFilterDto } from '../../../application/ports/in/dtos';
import { UserClientTypeOrmRepositoryPort } from '../../../application/ports/out/repositories/user-client-typeorm-repository.port';
import { UserClientTypeormEntity } from '../database/typeorm/entities';

@Injectable()
export class UserClientTypeOrmRepository implements UserClientTypeOrmRepositoryPort {
  constructor(
    @InjectRepository(UserClientTypeormEntity)
    private readonly repo: Repository<UserClientTypeormEntity>,
  ) {}

  async save(userClient: UserClient): Promise<UserClient> {
    const entity = UserClientMapper.toTypeorm(userClient);
    const saved = await this.repo.save(entity);
    return UserClientMapper.toDomain(saved);
  }

  async findById(id: string): Promise<UserClient | null> {
    const found = await this.repo.findOne({ where: { id } });
    return found ? UserClientMapper.toDomain(found) : null;
  }

  async find(filters: UserClientFilterDto): Promise<{ items: UserClient[]; total: number }> {
    const page = filters.page ?? 1;
    const limit = filters.limit ?? 20;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (filters.clientCode) {
      where.clientCode = Like(`%${filters.clientCode}%`);
    }

    if (filters.search) {
      const qb = this.repo.createQueryBuilder('client');
      qb.where('client.name LIKE :search OR client.email LIKE :search OR client.phone LIKE :search', {
        search: `%${filters.search}%`,
      });

      if (filters.clientCode) {
        qb.andWhere('client.clientCode LIKE :clientCode', { clientCode: `%${filters.clientCode}%` });
      }

      qb.skip(skip).take(limit);
      const [items, total] = await qb.getManyAndCount();
      return {
        items: items.map(UserClientMapper.toDomain),
        total,
      };
    }

    const [entities, total] = await this.repo.findAndCount({ where, skip, take: limit });
    return {
      items: entities.map(UserClientMapper.toDomain),
      total,
    };
  }
}