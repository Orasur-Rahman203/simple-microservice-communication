import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { CreateProductDto } from './products.dto.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) { }

  @Post('place-product')
  placeProduct(@Body() product: CreateProductDto) {
    return this.productsService.placeProduct(product);
  }

  @Get()
  getProducts() {
    return this.productsService.getProducts();
  }

}
