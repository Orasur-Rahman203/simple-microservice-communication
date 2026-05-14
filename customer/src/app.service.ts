import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './order.dto';

@Injectable()
export class AppService {
  private orders: any[] = [];

  getHello(): string {
    return 'Hello World!';
  }

  handleOrderCreated(order: CreateOrderDto) {
    this.orders.push(order);
  }

  getOrders() {
    return this.orders;
  }
}
