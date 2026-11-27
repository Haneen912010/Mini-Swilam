import { useEffect, useState } from "react";
import type { Customer } from "./customer.types";
import { getCustomers, saveCustomers } from "./customer.storage";

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>(getCustomers);

  useEffect(() => {
    saveCustomers(customers);
  }, [customers]);

  return {
    customers,
    setCustomers,
  };
}