import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { Ctx, EventPattern, MessagePattern, Payload, RmqContext } from '@nestjs/microservices';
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

  @EventPattern('product.updated')
  async handleProductUpdated(@Payload() data: any, @Ctx() context: RmqContext) {
    const channel = context.getChannelRef();
    const originalMessage = context.getMessage();
    console.log('Product updated event received via RMQ:', data);
    await this.appService.handleProductUpdated(data);
    channel.ack(originalMessage);
  }

  @EventPattern('product.deleted')
  async handleProductDeleted(@Payload() data: any, @Ctx() context: RmqContext) {
    const channel = context.getChannelRef();
    const originalMessage = context.getMessage();
    console.log('Product deleted event received via RMQ:', data);
    await this.appService.handleProductDeleted(data);
    channel.ack(originalMessage);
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

  @Patch(':id')
  async updateProduct(@Body() data: any, @Param('id') id: string) {
    console.log('Product updated directly via HTTP:', data, id);
    const updatedProduct = await this.appService.handleProductUpdated(data, id);
    return { success: true, message: 'Product updated successfully directly to customer service', data: updatedProduct };
  }

  @Delete(':id')
  async deleteProductDirect(@Param('id') id: string) {
    console.log('Product deleted directly via HTTP:', id);
    const deletedProduct = await this.appService.handleProductDeleted({}, id);
    return { success: true, message: 'Product deleted successfully directly to customer service', data: deletedProduct };
  }

}