import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

const swaggerConfig = new DocumentBuilder()
  .setTitle('Project Name Swagger')
  .setDescription('The projects API description')
  .setVersion('1.0')
  .build();

const swaggerDocument = (app: INestApplication) =>
  SwaggerModule.createDocument(app, swaggerConfig);

export const swaggerApply = (app: INestApplication) =>
  SwaggerModule.setup('api', app, swaggerDocument(app));
