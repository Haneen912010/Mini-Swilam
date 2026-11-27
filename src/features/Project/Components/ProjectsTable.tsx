
import styles from "../Projects.module.css";

import type { Customer } from "../../customers/logic/customer.types";
import type { Project } from "../Logic/project.types";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

type ProjectsTableProps = {
  customers: Customer[];
  projects: Project[];
  onView: (project: Project) => void;
  onEdit: (project: Project) => void;
  onDelete: (id: number) => void;
};

function ProjectsTable({
  customers,
  projects,
  onView,
  onEdit,
  onDelete,
}: ProjectsTableProps) {
  const { t } = useLanguage();
  return (
    <div className={styles.tableCard}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>{t("projectName")}</th>
            <th>{t("customer")}</th>
            <th>{t("location")}</th>
            <th>{t("status")}</th>
            <th>{t("actions")}</th>
          </tr>
        </thead>

        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td>{project.name}</td>
              <td>
                {customers.find(
                  (customer) => customer.id === project.customerId
                )?.name || t("unknownCustomer")}
              </td>
              <td>{project.location}</td>
              <td>
                {project.status === "جاري التنفيذ"
                  ? t("inProgress")
                  : project.status === "مكتمل"
                    ? t("completed")
                    : project.status === "متوقف"
                      ? t("stopped")
                      : project.status}
              </td>
              <td>
                <button type="button" onClick={() => onView(project)}>
                  {t("view")}
                </button>
                <button type="button" onClick={() => onEdit(project)}>
                  {t("edit")}
                </button>
                <button type="button" onClick={() => onDelete(project.id)}>
                  {t("delete")}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProjectsTable;
