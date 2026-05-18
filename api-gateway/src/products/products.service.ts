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

    updateProduct(product: CreateProductDto, id: string) {
        this.rabbitClient.emit('product.updated', { id: Number(id), ...product });
        return { success: true, message: 'Product updated successfully' };
    }

    deleteProduct(id: string) {
        this.rabbitClient.emit('product.deleted', { id: Number(id) });
        return { success: true, message: 'Product deleted successfully' };
    }

}
