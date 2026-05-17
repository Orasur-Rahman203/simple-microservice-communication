import { Injectable } from '@nestjs/common';
import { DatabaseService } from './database/database.service.js';
import { CreateOrderDto } from './order.dto.js';

@Injectable()
export class AppService {
  constructor(private readonly prisma: DatabaseService) { }

  getHello(): string {
    return 'Hello World!';
  }

  async handleOrderCreated(order: CreateOrderDto) {

    // For fix db connection error
    const result = await this.prisma.order.create({
      data: {
        name: order.name,
        email: order.email,
        quantity: order.quantity,
        total: order.total,
      },
    });
    return result;
  }

  async getOrders() {
    const orders = await this.prisma.order.findMany({
      orderBy: {
        createdAt: "desc",
      }
    });
    return orders;
  }
}
