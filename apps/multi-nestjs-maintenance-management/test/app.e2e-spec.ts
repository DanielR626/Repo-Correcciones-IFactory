import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
// 👇 Usamos require porque con "nodenext" la import ESM falla
const request = require('supertest');
import { AppModule } from '../src/multi-nestjs-maintenance-management.module';

describe('AppController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hola Daniel');
  });
});
