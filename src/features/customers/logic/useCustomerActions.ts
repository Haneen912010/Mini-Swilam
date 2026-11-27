
import type { Customer } from "./customer.types";
import type { Dispatch, SetStateAction } from "react";

type UseCustomerActionsProps = {
  setCustomers: Dispatch<SetStateAction<Customer[]>>;
};

export function useCustomerActions({
  setCustomers,
}: UseCustomerActionsProps) {
  function addCustomer(name: string, phone: string, email: string) {
    if (!name.trim() || !phone.trim()) {
      alert("من فضلك أدخل اسم العميل ورقم الهاتف");
      return false;
    }

    const newCustomer: Customer = {
      id: Date.now(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    };

    setCustomers((current) => [...current, newCustomer]);
    return true;
  }

  function updateCustomer(
    id: number,
    name: string,
    phone: string,
    email: string
  ) {
    if (!name.trim() || !phone.trim()) {
      alert("من فضلك أدخل اسم العميل ورقم الهاتف");
      return false;
    }

    setCustomers((current) =>
      current.map((customer) =>
        customer.id === id
          ? { ...customer, name: name.trim(), phone: phone.trim(), email: email.trim() }
          : customer
      )
    );

    return true;
  }

  function deleteCustomer(id: number) {
    setCustomers((current) =>
      current.filter((customer) => customer.id !== id)
    );
  }

  return { addCustomer, updateCustomer, deleteCustomer };
}
