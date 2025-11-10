import { Controller, Body, Param, Get, Post, Delete, Put, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './customers.dto';

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  marca: string;
  precio: number;
  unidad_medida: string;
  stock: number;
  descuento?: number;
  fecha_ingreso?: Date;
  fecha_vencimiento?: Date;
  es_organico: boolean;
  es_local: boolean;
  imagen_url?: string;
  ingredientes?: string[];
  valor_nutricional?: Record<string, string | number>;
}

@Controller('products')
export class ProductsController {
  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Arroz Integral Orgánico',
      descripcion: 'Arroz integral cultivado sin pesticidas ni químicos, ideal para una dieta saludable.',
      categoria: 'Granos',
      marca: 'Origen Natural',
      precio: 2500,
      unidad_medida: 'kg',
      stock: 120,
      descuento: 10,
      fecha_ingreso: new Date('2025-10-10'),
      fecha_vencimiento: new Date('2026-04-10'),
      es_organico: true,
      es_local: true,
      imagen_url: 'https://example.com/images/arroz-integral.jpg',
      ingredientes: ['Arroz integral 100%'],
      valor_nutricional: {
        calorías: 360,
        proteínas: '7g',
        carbohidratos: '77g',
        grasas: '2.5g',
        fibra: '3.5g',
      },
    },
    {
      id: 2,
      nombre: 'Leche Descremada',
      descripcion: 'Leche descremada pasteurizada, fuente de calcio y proteínas.',
      categoria: 'Lácteos',
      marca: 'Monteverde',
      precio: 1800,
      unidad_medida: 'L',
      stock: 80,
      fecha_ingreso: new Date('2025-10-12'),
      fecha_vencimiento: new Date('2025-11-12'),
      es_organico: false,
      es_local: true,
      imagen_url: 'https://example.com/images/leche-descremada.jpg',
      ingredientes: ['Leche de vaca descremada', 'Vitamina D'],
      valor_nutricional: {
        calorías: 42,
        proteínas: '3.4g',
        calcio: '120mg',
      },
    },
  ];

  @Get()
  getProducts() {
    return this.productos;
  }

  @Get(':id')
  getProductById(@Param('id') id: string) {
    const product = this.productos.find((p) => p.id === parseInt(id));
    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }
    return product;
  }

  @Post()
  createProduct(@Body() body: CreateProductoDto) {
    body.id = this.productos.length + 1;

    const newProduct = {
      ...body,
      id: body.id,
    };

    this.productos.push(newProduct);
    return newProduct;
  }

  @Put(':id')
  updateProduct(@Param('id') id: string, @Body() body: CreateProductoDto) {
    const product = this.productos.find((p) => p.id === parseInt(id));

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    Object.assign(product, body);
    return product;
  }

  @Delete(':id')
  deleteProduct(@Param('id') id: string) {
    const index = this.productos.findIndex((p) => p.id === parseInt(id));
    if (index === -1) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    this.productos.splice(index, 1);

    return {
      message: `Product with id ${id} deleted`,
    };
  }
}
