export interface Medicine {
  id: string;
  name: string;
  description: string | null;
  category: string;
  price: number;
  stock: number;
  requiresPrescription: boolean;
  manufacturer: string | null;
  dosage: string | null;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  orderId: string;
  medicineId: string;
  quantity: number;
  price: number;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  total: number;
  status: string;
  prescriptionUrl: string | null;
  shippingAddress: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  id: string;
  userId: string;
  fullName: string | null;
  phone: string | null;
  address: string | null;
  createdAt: string;
  updatedAt: string;
}
