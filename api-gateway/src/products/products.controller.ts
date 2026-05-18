import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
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

  @Patch('update/:id')
  updateProduct(@Body() product: CreateProductDto, @Param('id') id: string) {
    return this.productsService.updateProduct(product, id);
  }

  @Delete('delete/:id')
  deleteProduct(@Param('id') id: string) {
    return this.productsService.deleteProduct(id);
  }

}
