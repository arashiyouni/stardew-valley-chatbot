import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ExpressAdapter } from '@nestjs/platform-express';
import * as express from 'express';
import { Request, Response } from 'express';

const expressApp = express();

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new ExpressAdapter(expressApp));
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: false }));
  await app.init();

  // In local development, also start an HTTP server so you can hit localhost
  const shouldListenLocally = !process.env.VERCEL; // Vercel uses the exported handler below
  if (shouldListenLocally) {
    const port = parseInt(process.env.PORT ?? '3000', 10);
    await app.listen(port);
    // eslint-disable-next-line no-console
    console.log(`Server listening at http://localhost:${port}`);
  }
}
bootstrap();

export default (req, res) => {
  expressApp(req, res);
};