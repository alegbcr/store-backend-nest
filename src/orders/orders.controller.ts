import { Controller } from '@nestjs/common';

interface Order {
  id: number;
  item: string;
  quantity: number;
  price: number;
  subtotal: number;
  total: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

@Controller('orders')
export class OrdersController {}
