import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './users/users.controller';
import { ProductsController } from './products/products.controller';
import { CategoriesController } from './categories/categories.controller';
import { SuppliersController } from './suppliers/suppliers.controller';
import { OrdersController } from './orders/orders.controller';
import { UsersService } from './users/users.service';

@Module({
  imports: [],
  controllers: [AppController, UsersController, ProductsController, CategoriesController, SuppliersController, OrdersController],
  providers: [AppService, UsersService],
})
export class AppModule {}
