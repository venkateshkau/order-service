export interface OrderItemInput {
    productId: string;
    quantity: number;
    unitPrice: number;
}

export interface CreateOrder {
    customerId: string;
    orderItems: OrderItemInput[];
}
