import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { timeout } from 'rxjs';
import { CreateProductDto } from './products.dto.js';

@Injectable()
export class ProductsService {
    constructor(@Inject('PRODUCT_SERVICE') private readonly rabbitClient: ClientProxy) { }

    placeProduct(product: CreateProductDto) {
        this.rabbitClient.emit('product.created', product);
        return { success: true, message: 'Product placed successfully' };
    }


    getProducts() {
        return this.rabbitClient
            .send({ cmd: 'fetch-products' }, {})
            .pipe(timeout(5000));
    }
}
