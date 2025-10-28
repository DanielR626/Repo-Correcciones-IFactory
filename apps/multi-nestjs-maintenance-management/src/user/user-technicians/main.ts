import { NestFactory } from '@nestjs/core';
import { UserTechniciansModule } from './user-technicians.module';


async function bootstrap() {
  const app = await NestFactory.create(UserTechniciansModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
