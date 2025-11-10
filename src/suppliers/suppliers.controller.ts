import { Controller, Body, Param, Get, Post, Delete, Put, NotFoundException } from '@nestjs/common';
import { CreateSupplierDto, UpdateSupplierDto } from './suppliers.dto';

interface Supplier {
  id: number;
  name: string;
  email?: string;
  phone: string;
  address?: string;
}

@Controller('suppliers')
export class SuppliersController {
  private suppliers: Supplier[] = [
    { id: 1, name: 'Supplier One', email: 'gM5Zq@example.com', phone: '123-456-7890', address: '123 Main St' },
    { id: 2, name: 'Supplier Two', email: 'L2oGt@example.com', phone: '987-654-3210', address: '456 Elm St' },
  ];

  @Get()
  getSuppliers() {
    return this.suppliers;
  }

  @Get(':id')
  getSupplier(@Param('id') id: string) {
    const supplier = this.suppliers.find((sup) => sup.id === parseInt(id));
    if (!supplier) {
      throw new NotFoundException(`Supplier with id ${id} not found`);
    }
    return supplier;
  }

  @Post()
  createSupplier(@Body() body: CreateSupplierDto) {
    body.id = this.suppliers.length + 1;
    const newSupplier = {
      ...body,
      id: body.id,
    };

    this.suppliers.push(newSupplier);
    return newSupplier;
  }

  @Put(':id')
  updateSupplier(@Param('id') id: string, @Body() body: UpdateSupplierDto) {
    const supplier = this.suppliers.find((sup) => sup.id === parseInt(id));

    if (!supplier) {
      throw new NotFoundException(`Supplier with id ${id} not found`);
    }

    Object.assign(supplier, body);
    return supplier;
  }

  @Delete(':id')
  deleteSupplier(@Param('id') id: string) {
    const index = this.suppliers.findIndex((sup) => sup.id === parseInt(id));
    if (index === -1) {
      throw new NotFoundException(`Supplier with id ${id} not found`);
    }

    this.suppliers.splice(index, 1);
    return { message: `Supplier with id ${id} deleted successfully` };
  }
}
