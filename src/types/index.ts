// Database entity types
export interface User {
  id: number;
  email: string;
  password: string;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  created_at: string;
}

export interface Item {
  id: number;
  name: string;
  category_id: number;
  category_name?: string;
  price: number;
  quantity: number;
  created_at: string;
}

export interface Customer {
  id: number;
  name: string;
  phone: string;
  email?: string;
  created_at: string;
}

export interface Invoice {
  id: number;
  invoice_number: string;
  customer_id: number;
  customer_name?: string;
  invoice_date: string;
  subtotal: number;
  vat_amount: number;
  total_due: number;
  created_at: string;
}

export interface InvoiceItem {
  id: number;
  invoice_id: number;
  item_id: number;
  item_name?: string;
  quantity: number;
  price: number;
  extended_amount: number;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface ItemFormData {
  name: string;
  category_id: number;
  price: string;
  quantity: string;
}

export interface CustomerFormData {
  name: string;
  phone: string;
  email?: string;
}

export interface InvoiceLineItem {
  item_id: number;
  item_name: string;
  quantity: number;
  price: number;
  extended_amount: number;
}

export interface InvoiceFormData {
  customer_id: number;
  invoice_date: Date;
  category_id: number;
  lineItems: InvoiceLineItem[];
}

export interface DashboardSummary {
  totalItems: number;
  totalInvoices: number;
  totalCustomers: number;
}

import type { StackScreenProps } from '@react-navigation/stack';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  AddItem: undefined;
  ItemList: undefined;
  CategoryManagement: undefined;
  Inventory: undefined;
  CustomerManagement: undefined;
  InvoiceList: undefined;
  CreateInvoice: undefined;
  Settings: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  StackScreenProps<RootStackParamList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
