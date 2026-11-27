import styles from "../Customers.module.css";
import type { CustomerDetailsProps } from "../logic/customer.props";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

function CustomerDetails({
  customer,
  projects,
  onClose,
}: CustomerDetailsProps) {
  const { t } = useLanguage();
  if (!customer) return null;

  const customerProjects = projects.filter(
    (project) => project.customerId === customer.id
  );

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h2>{t("customerDetails")}</h2>

        <div>
          <label>{t("customerName")}</label>
          <p>{customer.name}</p>
        </div>

        <div>
          <label>{t("phone")}</label>
          <p>{customer.phone}</p>
        </div>

        <div>
          <label>{t("email")}</label>
          <p>{customer.email || t("notRegistered")}</p>
        </div>

        <div>
          <label>{t("projectCount")}</label>
          <p>{customerProjects.length}</p>
        </div>

        <button type="button" onClick={onClose}>
          {t("close")}
        </button>
      </div>
    </div>
  );
}

export default CustomerDetails;