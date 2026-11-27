import styles from "../Customers.module.css";
import type { CustomerFormProps } from "../logic/customer.props";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

function CustomerForm({
  isOpen,
  isEditing,
  customerName,
  customerPhone,
  customerEmail,
  onNameChange,
  onPhoneChange,
  onEmailChange,
  onSubmit,
  onClose,
}: CustomerFormProps) {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h2>
          {isEditing ? t("editCustomer") : t("addCustomerNew")}
        </h2>

        <div>
          <label>{t("customerName")}</label>
          <input
            type="text"
            placeholder={t("enterCustomerName")}
            value={customerName}
            onChange={(e) => onNameChange(e.target.value)}
          />
        </div>

        <div>
          <label>{t("phone")}</label>
          <input
            type="tel"
            placeholder={t("enterPhone")}
            value={customerPhone}
            onChange={(e) => onPhoneChange(e.target.value)}
          />
        </div>

        <div>
          <label>{t("email")}</label>
          <input
            type="email"
            placeholder={t("enterEmail")}
            value={customerEmail}
            onChange={(e) => onEmailChange(e.target.value)}
          />
        </div>

        <button
          type="button"
          className={styles.primaryButton}
          onClick={onSubmit}
        >
          {isEditing ? t("saveChanges") : t("addCustomerSave")}
        </button>

        <button
          type="button"
          className={styles.secondaryButton}
          onClick={onClose}
        >
          {t("close")}
        </button>
      </div>
    </div>
  );
}

export default CustomerForm;