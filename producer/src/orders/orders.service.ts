import { Inject, Injectable } from '@nestjs/common';
import { CreateOrderDto } from './order.dto.js';
import { ClientProxy } from '@nestjs/microservices';
import { timeout } from 'rxjs';

@Injectable()
export class OrdersService {
    constructor(@Inject('ORDER_SERVICE') private readonly rabbitClient: ClientProxy) { }

    placeOrder(order: CreateOrderDto) {
        this.rabbitClient.emit('order.created', order);
        return { success: true, message: 'Order placed successfully' };
    }


    getOrders() {
        return this.rabbitClient
            .send({ cmd: 'fetch-orders' }, {})
            .pipe(timeout(5000));
    }
}
