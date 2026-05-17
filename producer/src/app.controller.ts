import { Body, Controller, Get, Post } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { AppService } from './app.service.js';

@Controller('producer-products')
export class AppController {
  constructor(private readonly appService: AppService) { }

  // RabbitMQ Handlers
  @EventPattern('product.created')
  handleProductCreated(@Payload() data: any) {
    console.log('Product created event received via RMQ:', data);
    return this.appService.handleOrderCreated(data);
  }

  @MessagePattern({ cmd: 'fetch-products' })
  getProducts(@Payload() data: any) {
    console.log('Fetch products message received via RMQ:', data);
    return this.appService.getProducts();
  }

  // Direct HTTP Handlers
  @Post()
  placeOrderDirect(@Body() data: any) {
    console.log('Order created directly via HTTP:', data);
    this.appService.handleOrderCreated(data);
    return { success: true, message: 'Order placed successfully directly to customer service' };
  }

  @Get()
  getProductsDirect() {
    console.log('Fetch products directly via HTTP');
    return this.appService.getProducts();
  }

  @Get('hello')
  getHello(): string {
    return this.appService.getHello();
  }
}