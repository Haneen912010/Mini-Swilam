
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

import styles from "../../css/Components Css/RecentMovements.module.css";
import { useLanguage } from "../Logic/language-context";

const movements = [
  {
    id: "MOV-001",
    item: "أسمنت السويس",
    type: "incoming",
    quantity: 100,
    unit: "شيكارة",
    customer: "شركة النور",
    project: "مشروع سكني A",
    date: "24 نوفمبر 2026",
  },
  {
    id: "MOV-002",
    item: "حديد عز 12 مم",
    type: "outgoing",
    quantity: 20,
    unit: "طن",
    customer: "شركة البناء",
    project: "مشروع B",
    date: "24 نوفمبر 2026",
  },
  {
    id: "MOV-003",
    item: "رمل ناعم",
    type: "incoming",
    quantity: 50,
    unit: "متر",
    customer: "-",
    project: "-",
    date: "23 نوفمبر 2026",
  },
];

function RecentMovements() {
  const { t } = useLanguage();
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h2>{t("recentMovements")}</h2>
          <p>{t("recentMovementsDesc")}</p>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t("movementNumber")}</th>
              <th>{t("item")}</th>
              <th>{t("movementType")}</th>
              <th>{t("quantity")}</th>
              <th>{t("customer")}</th>
              <th>{t("project")}</th>
              <th>{t("date")}</th>
            </tr>
          </thead>

          <tbody>
            {movements.map((movement) => {
              const isIncoming = movement.type === "incoming";

              return (
                <tr key={movement.id}>
                  <td>{movement.id}</td>

                  <td>{movement.item}</td>

                  <td>
                    <span
                      className={
                        isIncoming
                          ? styles.incoming
                          : styles.outgoing
                      }
                    >
                      {isIncoming ? (
                        <ArrowDownLeft size={15} />
                      ) : (
                        <ArrowUpRight size={15} />
                      )}

                      {isIncoming ? t("incoming") : t("outgoing")}
                    </span>
                  </td>

                  <td>
                    {movement.quantity} {movement.unit}
                  </td>

                  <td>{movement.customer}</td>

                  <td>{movement.project}</td>

                  <td>{movement.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default RecentMovements;
