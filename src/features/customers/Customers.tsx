
import { useState } from "react";

import styles from "./Customers.module.css";

import type { Customer } from "./logic/customer.types";
import type { CustomersProps } from "./logic/customer.props";

import { useCustomerActions } from "./logic/useCustomerActions";
import { useCustomerForm } from "./logic/useCustomerForm";

import CustomersTable from "./components/CustomersTable";
import CustomerForm from "./components/CustomerForm";
import CustomerDetails from "./components/CustomerDetails";
import { useLanguage } from "../../pages/dashboard/Logic/language-context";
import ConfirmDialog from "../../components/common/ConfirmDialog";

function Customers({
  customers,
  setCustomers,
  projects,
}: CustomersProps) {
  const { t } = useLanguage();
  // عمليات العملاء
  const {
    addCustomer,
    updateCustomer,
    deleteCustomer,
  } = useCustomerActions({ setCustomers });

  // إدارة نموذج العميل
  const {
    isFormOpen,
    isEditing,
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
  } = useCustomerForm();

  // العميل الذي نعرض تفاصيله
  const [viewingCustomer, setViewingCustomer] =
    useState<Customer | null>(null);

    const [customerToDelete, setCustomerToDelete] =
  useState<number | null>(null);

  // حفظ العميل: إضافة أو تعديل
  function handleSaveCustomer() {
    if (editingCustomerId !== null) {
      const isUpdated = updateCustomer(
        editingCustomerId,
        customerName,
        customerPhone,
        customerEmail
      );

      if (!isUpdated) return;
    } else {
      const isAdded = addCustomer(
        customerName,
        customerPhone,
        customerEmail
      );

      if (!isAdded) return;
    }

    resetForm();
    closeForm();
  }
function handleConfirmDelete() {
  if (customerToDelete === null) return;

  deleteCustomer(customerToDelete);
  setCustomerToDelete(null);
}
  return (
    <section className={styles.customers}>
      <div className={styles.pageHeading}>
        <div>
          <h1>{t("manageCustomers")}</h1>
          <p>{t("manageCustomersDesc")}</p>
        </div>

        <button
          type="button"
          className={styles.addButton}
          onClick={openAddForm}
        >
          + {t("addCustomer")}
        </button>
      </div>

      <CustomersTable
        customers={customers}
        projects={projects}
        onView={setViewingCustomer}
        onEdit={openEditForm}
       onDelete={setCustomerToDelete}
      />

      <CustomerForm
        isOpen={isFormOpen}
        isEditing={isEditing}
        customerName={customerName}
        customerPhone={customerPhone}
        customerEmail={customerEmail}
        onNameChange={setCustomerName}
        onPhoneChange={setCustomerPhone}
        onEmailChange={setCustomerEmail}
        onSubmit={handleSaveCustomer}
        onClose={closeForm}
      />

      <CustomerDetails
        customer={viewingCustomer}
        projects={projects}
        onClose={() => setViewingCustomer(null)}
      />
      <ConfirmDialog
  isOpen={customerToDelete !== null}
  title="تأكيد الحذف"
  message="هل أنتِ متأكدة من حذف هذا العميل؟"
  onConfirm={handleConfirmDelete}
  onCancel={() => setCustomerToDelete(null)}
/>
    </section>
  );
}

export default Customers;
