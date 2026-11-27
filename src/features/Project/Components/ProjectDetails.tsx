
import styles from "../Projects.module.css";

import type { Customer } from "../../customers/logic/customer.types";
import type { Project } from "../Logic/project.types";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

type ProjectDetailsProps = {
  project: Project | null;
  customers: Customer[];
  onClose: () => void;
};

function ProjectDetails({
  project,
  customers,
  onClose,
}: ProjectDetailsProps) {
  const { t } = useLanguage();
  if (!project) return null;

  const customer = customers.find(
    (customer) => customer.id === project.customerId
  );

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h2>{t("projectDetails")}</h2>

        <p>{t("projectName")}: {project.name}</p>
        <p>{t("customer")}: {customer?.name || t("unknownCustomer")}</p>
        <p>{t("location")}: {project.location}</p>
        <p>
          {t("status")}:{" "}
          {project.status === "جاري التنفيذ"
            ? t("inProgress")
            : project.status === "مكتمل"
              ? t("completed")
              : project.status === "متوقف"
                ? t("stopped")
                : project.status}
        </p>

        <button type="button" onClick={onClose}>
          {t("close")}
        </button>
      </div>
    </div>
  );
}

export default ProjectDetails;
