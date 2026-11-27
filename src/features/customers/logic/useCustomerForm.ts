import { useState } from "react";
import type { Customer } from "./customer.types";

export function useCustomerForm() {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");

  const [editingCustomerId, setEditingCustomerId] =
    useState<number | null>(null);

  // فتح نموذج إضافة عميل
  function openAddForm() {
    resetForm();
    setIsFormOpen(true);
  }

  // فتح نموذج تعديل عميل
  function openEditForm(customer: Customer) {
    setEditingCustomerId(customer.id);
    setCustomerName(customer.name);
    setCustomerPhone(customer.phone);
    setCustomerEmail(customer.email);
    setIsFormOpen(true);
  }

  // إعادة ضبط النموذج
  function resetForm() {
    setCustomerName("");
    setCustomerPhone("");
    setCustomerEmail("");
    setEditingCustomerId(null);
  }

  // إغلاق النموذج
  function closeForm() {
    resetForm();
    setIsFormOpen(false);
  }

  return {
    isFormOpen,
    isEditing: editingCustomerId !== null,
    editingCustomerId,

    customerName,
    customerPhone,
    customerEmail,

    setCustomerName,
    setCustomerPhone,
    setCustomerEmail,

    openAddForm,
    openEditForm,
    resetForm,
    closeForm,

  };
}