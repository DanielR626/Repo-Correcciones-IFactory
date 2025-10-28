import { NestFactory } from '@nestjs/core';
import { AppModule } from './multi-nestjs-maintenance-management.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Obtener ConfigService para leer variables de entorno
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3000;

  await app.listen(port);
  console.log(` App running on http://localhost:${port}`);
}
bootstrap();
