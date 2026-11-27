import type { Customer } from "./customer.types";
import { initialCustomers } from "./customer.data";

const STORAGE_KEY = "customers";

// استرجاع بيانات العملاء
export function getCustomers(): Customer[] {
  try {
    const savedCustomers = localStorage.getItem(STORAGE_KEY);

    if (savedCustomers) {
      return JSON.parse(savedCustomers) as Customer[];
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }

  return initialCustomers;
}

// حفظ بيانات العملاء
export function saveCustomers(customers: Customer[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
}