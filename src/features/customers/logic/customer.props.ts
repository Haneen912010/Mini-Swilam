import type { Customer } from "./customer.types";
import type { Project } from "../../../layout/AppLayout";
import type { Dispatch, SetStateAction } from "react";

// خصائص صفحة العملاء
export type CustomersProps = {
  customers: Customer[];
  setCustomers: Dispatch<SetStateAction<Customer[]>>;
  projects: Project[];
};

// خصائص جدول العملاء
export type CustomersTableProps = {
  customers: Customer[];
  projects: Project[];
  onView: (customer: Customer) => void;
  onEdit: (customer: Customer) => void;
  onDelete: (id: number) => void;
};

// خصائص نموذج إضافة وتعديل العميل
export type CustomerFormProps = {
  isOpen: boolean;
  isEditing: boolean;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onSubmit: () => void;
  onClose: () => void;
};

// خصائص نافذة تفاصيل العميل
export type CustomerDetailsProps = {
  customer: Customer | null;
  projects: Project[];
  onClose: () => void;
};