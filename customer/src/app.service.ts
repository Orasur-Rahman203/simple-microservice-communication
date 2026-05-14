import { Injectable } from '@nestjs/common';
// import { PrismaService } from './prisma.service';

@Injectable()
export class AppService {
  // constructor(private readonly prisma: PrismaService) { }
  private readonly orders: any[] = [];


  getHello(): string {
    return 'Hello World!';
  }

  async handleOrderCreated(order: any) {
    this.orders.push(order);

    // return await this.prisma.order.create({
    //   data: {
    //     name: order.name,
    //     email: order.email,
    //     quantity: order.quantity,
    //     total: order.total,
    //   },
    // });
  }

  async getOrders() {
    return this.orders;

    //   return await this.prisma.order.findMany({
    //     orderBy: { createdAt: 'desc' },
    //   });
  }
}
