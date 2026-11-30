
import styles from "../Projects.module.css";
import type { Customer } from "../../customers/logic/customer.types";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import { getSettings } from "../../settings/Logic/settings.storage";

type ProjectFormProps = {
  isOpen: boolean;
  isEditing: boolean;
  projectName: string;
  customerId: string;
  projectLocation: string;
  projectStatus: string;
  customers: Customer[];
  onNameChange: (value: string) => void;
  onCustomerChange: (value: string) => void;
  onLocationChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onSubmit: () => void;
  onClose: () => void;
};

function ProjectForm({
  isOpen,
  isEditing,
  projectName,
  customerId,
  projectLocation,
  projectStatus,
  customers,
  onNameChange,
  onCustomerChange,
  onLocationChange,
  onStatusChange,
  onSubmit,
  onClose,
}: ProjectFormProps) {
  const { t } = useLanguage();
  const projectStatuses = getSettings().projectStatuses
    .split(",")
    .map((status) => status.trim())
    .filter(Boolean);
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h2>{isEditing ? t("editProject") : t("addProjectNew")}</h2>

        <div>
          <label>{t("projectName")}</label>
          <input
            type="text"
            placeholder={t("enterProjectName")}
            value={projectName}
            onChange={(e) => onNameChange(e.target.value)}
          />
        </div>

        <div>
          <label>{t("customer")}</label>
          <select
            value={customerId}
            onChange={(e) => onCustomerChange(e.target.value)}
          >
            <option value=""> {t("selectCustomer")}</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>{t("location")}</label>
          <input
            type="text"
            placeholder={t("enterLocation")}
            value={projectLocation}
            onChange={(e) => onLocationChange(e.target.value)}
          />
        </div>

        <div>
          <label>{t("projectStatus")}</label>
          <select
            value={projectStatus}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            {projectStatuses.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <button type="button" onClick={onSubmit}>
          {isEditing ? t("saveChanges") : t("saveProject")}
        </button>

        <button type="button" onClick={onClose}>
          {t("close")}
        </button>
      </div>
    </div>
  );
}

export default ProjectForm;
