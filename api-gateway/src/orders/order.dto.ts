export class CreateOrderDto {
    constructor(
        public name: string,
        public email: string,
        public quantity: number,
        public total: number,
    ) { }
}