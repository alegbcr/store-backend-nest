import { Controller, Body, Param, Get, Post, Delete, Put, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto, UpdateCategoryDto } from './categories.dto';

interface Category {
  id: number;
  name: string;
  description?: string;
}

@Controller('categories')
export class CategoriesController {
  private categories: Category[] = [
    { id: 1, name: 'Electronics', description: 'Gadgets and devices' },
    { id: 2, name: 'Books', description: 'Printed and digital books' },
    { id: 3, name: 'Clothing', description: 'Apparel and accessories' },
  ];

  @Get()
  getCategories(): Category[] {
    return this.categories;
  }

  @Get(':id')
  getCategory(@Param('id') id: string) {
    const category = this.categories.find((cat) => cat.id === parseInt(id));
    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }
    return category;
  }

  @Post()
  createCategory(@Body() body: CreateCategoryDto) {
    body.id = this.categories.length + 1;

    const newCategory = {
      ...body,
      id: body.id,
    };

    this.categories.push(newCategory);
    return newCategory;
  }

  @Put(':id')
  updateCategory(@Param('id') id: string, @Body() body: UpdateCategoryDto) {
    const category = this.categories.find((cat) => cat.id === parseInt(id));

    if (!category) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }

    Object.assign(category, body);
    return category;
  }

  @Delete(':id')
  deleteCategory(@Param('id') id: string) {
    const index = this.categories.findIndex((cat) => cat.id === parseInt(id));
    if (index === -1) {
      throw new NotFoundException(`Category with id ${id} not found`);
    }

    this.categories.splice(index, 1);

    return { message: `Category with id ${id} deleted successfully` };
  }
}
