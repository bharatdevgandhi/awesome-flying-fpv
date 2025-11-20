export interface Snack {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  blinkitUrl: string;
  addedAt: string;
}

export interface Snacklist {
  id: string;
  name: string;
  snacks: Snack[];
  createdAt: string;
  updatedAt: string;
}

export interface BlinkitProduct {
  name: string;
  price: number;
  imageUrl: string;
}
