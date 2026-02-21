/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { DataSource } from 'typeorm';
import { Organization } from './app/organizations/organization.entity';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
  origin: 'http://localhost:4200',
});
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  const port = process.env.PORT || 3000;
  await app.listen(port);

const dataSource = app.get(DataSource);
const orgRepo = dataSource.getRepository(Organization);

// Check if organizations exist
const count = await orgRepo.count();

if (count === 0) {
  const parent = orgRepo.create({
    name: 'Company',
    parentId: null,
  });
  await orgRepo.save(parent);

  const child = orgRepo.create({
    name: 'Team A',
    parentId: parent.id,
  });
  await orgRepo.save(child);

  console.log('Default organizations created');
};
  Logger.log(
    `🚀 Application is running on: http://localhost:${port}/${globalPrefix}`,
  );
}

bootstrap();
