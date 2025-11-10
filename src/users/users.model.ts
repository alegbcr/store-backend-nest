export interface User {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  phone?: string;
  rol: string;
  shippingAddress?: string;
  preferences?: {
    vegetarian?: boolean;
    vegan?: boolean;
    glutenFree?: boolean;
    keto?: boolean;
    [key: string]: boolean | undefined;
  };
  purchaseHistory?: Array<{
    itemId: number;
    itemName: string;
    purchaseDate: Date;
    amount: number;
  }>;
  loyaltyPoints?: number;
  registrationDate?: Date;
  last_login: Date;
}
