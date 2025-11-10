import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './users.model';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      name: 'Andrea Salas',
      email: 'andrea.salas@example.com',
      rol: 'cliente',
      password_hash: 'b109f3bbbc244eb82441917ed06d618b9008dd09', // hash simulado
      phone: '+506 8888-1234',
      shippingAddress: 'San José, Costa Rica',
      preferences: {
        vegetarian: true,
        glutenFree: false,
        keto: false,
      },
      purchaseHistory: [
        {
          itemId: 101,
          itemName: 'Ensalada Mediterránea',
          purchaseDate: new Date('2025-09-12'),
          amount: 8.5,
        },
        {
          itemId: 102,
          itemName: 'Smoothie Verde',
          purchaseDate: new Date('2025-10-05'),
          amount: 5.0,
        },
      ],
      loyaltyPoints: 120,
      last_login: new Date('2025-10-15T09:30:00'),
    },
    {
      id: 2,
      name: 'Luis Ramírez',
      email: 'luis.ramirez@example.com',
      rol: 'vendedor',
      phone: '+506 8888-5678',
      password_hash: '5f4dcc3b5aa765d61d8327deb882cf99', // hash simulado (md5)
      last_login: new Date('2025-10-14T14:20:00'),
    },
    {
      id: 3,
      name: 'María Fernández',
      email: 'maria.fernandez@example.com',
      phone: '+506 8888-9012',
      rol: 'admin',
      password_hash: 'aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d', // hash simulado (sha1)
      last_login: new Date('2025-10-10T18:45:00'),
    },
  ];

  findAll() {
    return this.users;
  }

  findOne(id: string) {
    const user = this.users.find((user) => user.id === parseInt(id));
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  create(@Body() body: CreateUserDto) {
    body.id = this.users.length + 1;

    const newUser = {
      ...body,
      id: body.id,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(@Param('id') id: string, @Body() body: UpdateUserDto) {
    const user = this.users.find((user) => user.id === parseInt(id));

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    Object.assign(user, body);
    return user;
  }

  delete(@Param('id') id: string) {
    const index = this.users.findIndex((user) => user.id === parseInt(id));
    if (index === -1) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    this.users.splice(index, 1);

    return {
      message: `User with id ${id} deleted`,
    };
  }
}
