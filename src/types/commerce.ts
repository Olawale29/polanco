/**
 * Types for the demo cart / account / checkout flow. Everything built on
 * these lives entirely in the browser (localStorage) — there is no backend,
 * no real payment processing, and nothing here should be treated as a real
 * transaction or a real account system.
 */

export interface Customer {
  id: string;
  name: string;
  email: string;
}

export interface OrderItem {
  vehicleId: string;
  name: string;
  unitPrice: number;
}

export interface DeliveryDetails {
  name: string;
  phone: string;
  address: string;
}

export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  total: number;
  /** ISO timestamp. */
  placedAt: string;
  delivery: DeliveryDetails;
}
