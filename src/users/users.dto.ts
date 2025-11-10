import { IsEmail, IsOptional, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateUserDto {
  @IsNumber()
  @IsOptional()
  id: number;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsOptional()
  phone: string;

  @IsString()
  password_hash: string;

  @IsString()
  rol: string;

  @IsString()
  @IsOptional()
  shippingAddress: string;

  @IsOptional()
  preferences?: {
    vegetarian?: boolean;
    vegan?: boolean;
    glutenFree?: boolean;
    keto?: boolean;
    [key: string]: boolean | undefined;
  };

  @IsOptional()
  purchaseHistory?: Array<{
    itemId: number;
    itemName: string;
    purchaseDate: Date;
    amount: number;
  }>;

  @IsNumber()
  @IsOptional()
  loyaltyPoints?: number;

  @IsNotEmpty()
  @IsOptional()
  registrationDate?: Date;

  @IsNotEmpty()
  last_login: Date;
}

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsEmail()
  @IsOptional()
  email: string;

  @IsString()
  @IsOptional()
  phone: string;

  @IsString()
  @IsOptional()
  password_hash: string;

  @IsString()
  @IsOptional()
  rol: string;

  @IsString()
  @IsOptional()
  shippingAddress: string;

  @IsOptional()
  preferences?: {
    vegetarian?: boolean;
    vegan?: boolean;
    glutenFree?: boolean;
    keto?: boolean;
    [key: string]: boolean | undefined;
  };

  @IsOptional()
  purchaseHistory?: Array<{
    itemId: number;
    itemName: string;
    purchaseDate: Date;
    amount: number;
  }>;

  @IsNumber()
  @IsOptional()
  loyaltyPoints?: number;

  @IsNotEmpty()
  registrationDate?: Date;

  @IsNotEmpty()
  last_login: Date;
}

export class DeleteUserDto {
  @IsNumber()
  id: number;
}
