import { IsNumber, IsOptional, IsString } from 'class-validator';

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

export class CreateProductoDto {
  @IsOptional()
  id?: number;

  @IsString()
  nombre: string;

  @IsString()
  descripcion: string;

  @IsString()
  categoria: string;

  @IsString()
  marca: string;

  @IsNumber()
  precio: number;

  @IsString()
  unidad_medida: string;

  @IsNumber()
  stock: number;

  @IsOptional()
  @IsNumber()
  descuento?: number;

  @IsOptional()
  fecha_ingreso?: Date;

  @IsOptional()
  fecha_vencimiento?: Date;

  @IsOptional()
  es_organico: boolean;

  @IsOptional()
  es_local: boolean;

  @IsOptional()
  @IsString()
  imagen_url?: string;

  @IsOptional()
  ingredientes?: string[];

  @IsOptional()
  valor_nutricional?: Record<string, string | number>;
}

export class UpdateProductoDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsString()
  categoria?: string;

  @IsOptional()
  @IsString()
  marca?: string;

  @IsOptional()
  @IsNumber()
  precio?: number;

  @IsOptional()
  @IsString()
  unidad_medida?: string;

  @IsOptional()
  @IsNumber()
  stock?: number;

  @IsOptional()
  @IsNumber()
  descuento?: number;

  @IsOptional()
  fecha_ingreso?: Date;

  @IsOptional()
  fecha_vencimiento?: Date;

  @IsOptional()
  es_organico?: boolean;

  @IsOptional()
  es_local?: boolean;

  @IsOptional()
  @IsString()
  imagen_url?: string;

  @IsOptional()
  ingredientes?: string[];

  @IsOptional()
  valor_nutricional?: Record<string, string | number>;
}
