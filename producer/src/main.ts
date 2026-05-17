import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://admin:admin@localhost:5672'],
      queue: 'products',
      queueOptions: {
        durable: false,
      },
    },
  })

  await app.startAllMicroservices();
  await app.listen(process.env.PORT ?? 3002);
  console.log(`Producer service is running on HTTP port ${process.env.PORT ?? 3002}`);
}
bootstrap();
