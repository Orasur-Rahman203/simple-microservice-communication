import { Body, Controller, Get, Post } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { AppService } from './app.service.js';

@Controller('customer-orders')
export class AppController {
  constructor(private readonly appService: AppService) { }

  // RabbitMQ Handlers
  @EventPattern('order.created')
  handleOrderCreated(@Payload() data: any) {
    console.log('Order created event received via RMQ:', data);
    return this.appService.handleOrderCreated(data);
  }

  @MessagePattern({ cmd: 'fetch-orders' })
  getOrders(@Payload() data: any) {
    console.log('Fetch orders message received via RMQ:', data);
    return this.appService.getOrders();
  }

  // Direct HTTP Handlers
  @Post()
  placeOrderDirect(@Body() data: any) {
    console.log('Order created directly via HTTP:', data);
    this.appService.handleOrderCreated(data);
    return { success: true, message: 'Order placed successfully directly to customer service' };
  }

  @Get()
  getOrdersDirect() {
    console.log('Fetch orders directly via HTTP');
    return this.appService.getOrders();
  }

  @Get('hello')
  getHello(): string {
    return this.appService.getHello();
  }
}
