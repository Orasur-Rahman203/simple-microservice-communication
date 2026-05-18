import { Injectable } from '@nestjs/common';
import { DatabaseService } from './database/database.service.js';

@Injectable()
export class AppService {
  constructor(private readonly database: DatabaseService) { }

  getHello(): string {
    return 'Hello World!';
  }

  async handleOrderCreated(product: any) {
    return await this.database.product.create({
      data: {
        name: product.name,
        price: product.price,
      },
    });
  }

  async getProducts() {
    return await this.database.product.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async handleProductUpdated(product: any, id?: string | number) {
    const productId = Number(product.id || id);
    return await this.database.product.update({
      where: { id: productId },
      data: {
        name: product.name,
        price: product.price,
      },
    });
  }

  async handleProductDeleted(product: any, id?: string | number) {
    const productId = Number(product.id || id);
    return await this.database.product.delete({
      where: { id: productId },
    });
  }
}

