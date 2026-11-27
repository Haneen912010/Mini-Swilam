import styles from "../Customers.module.css";
import type { CustomersTableProps } from "../logic/customer.props";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

function CustomersTable({
  customers,
  projects,
  onView,
  onEdit,
  onDelete,
}: CustomersTableProps) {
  const { t } = useLanguage();
  return (
    <div className={styles.tableCard}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>{t("customerName")}</th>
            <th>{t("phone")}</th>
            <th>{t("email")}</th>
            <th>{t("projectCount")}</th>
            <th>{t("actions")}</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>{customer.phone}</td>
              <td>{customer.email}</td>

              <td>
                {
                  projects.filter(
                    (project) => project.customerId === customer.id
                  ).length
                }
              </td>

              <td>
                <button
                  type="button"
                  className={styles.viewButton}
                  onClick={() => onView(customer)}
                >
                  {t("view")}
                </button>

                <button
                  type="button"
                  className={styles.editButton}
                  onClick={() => onEdit(customer)}
                >
                  {t("edit")}
                </button>

                <button
                  type="button"
                  className={styles.deleteButton}
                  onClick={() => onDelete(customer.id)}
                >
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

export default CustomersTable;