
import {
  Users,
  Building2,
  Package,
  Wallet,
} from "lucide-react";

import styles from "../css/Dashboard.module.css";
import StockMovementsChart from "./Components/StockMovementsChart";
import StockStatusChart from "./Components/StockStatusChart";
import RecentMovements from "./Components/RecentMovements";
import { useLanguage } from "./Logic/language-context";

const statistics = [
  {
    titleKey: "totalCustomers",
    value: "125",
    descriptionKey: "registeredCustomers",
    icon: Users,
  },
  {
    titleKey: "totalProjects",
    value: "48",
    descriptionKey: "registeredProjects",
    icon: Building2,
  },
  {
    titleKey: "inventoryItems",
    value: "320",
    descriptionKey: "registeredItems",
    icon: Package,
  },
  {
    titleKey: "inventoryValue",
    value: "850,000",
    descriptionKey: "totalInventoryValue",
    icon: Wallet,
  },
];

const lowStockItems = [
  {
    id: 1,
    name: "أسمنت السويس",
    code: "MAT-001",
    quantity: 5,
    minimumQuantity: 10,
    unit: "شيكارة",
  },
  {
    id: 2,
    name: "حديد عز 12 مم",
    code: "MAT-002",
    quantity: 8,
    minimumQuantity: 20,
    unit: "طن",
  },
  {
    id: 3,
    name: "رمل ناعم",
    code: "MAT-003",
    quantity: 3,
    minimumQuantity: 15,
    unit: "متر",
  },
];


function Dashboard() {
  const { t } = useLanguage();

  return (
    <section className={styles.dashboard}>
      <div className={styles.pageHeading}>
        <h1>{t("dashboard")}</h1>
        <p>{t("dashboardOverview")}</p>
      </div>

      <div className={styles.statistics}>
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className={styles.statCard} key={item.title}>
              <div className={styles.statInfo}>
                <span>{t(item.titleKey as "totalCustomers")}</span>
                <strong>{item.value}</strong>
                <small>{t(item.descriptionKey as "registeredCustomers")}</small>
              </div>

              <div className={styles.statIcon}>
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>
<div className={styles.chartsGrid}>
  <StockMovementsChart />
  <StockStatusChart />
</div>
  <RecentMovements />
<div className={styles.section}>
  <div className={styles.sectionHeader}>
    <h2>{t("lowStockItems")}</h2>
    <span>{t("restockNeeded")}</span>
  </div>

  <div className={styles.stockList}>
    {lowStockItems.map((item) => (
      <div className={styles.stockItem} key={item.id}>
        <div className={styles.stockInfo}>
          <strong>{item.name}</strong>
          <small>{item.code}</small>
        </div>

        <div className={styles.stockQuantity}>
          <strong>{item.quantity} {item.unit}</strong>
          <small>{t("minimum")}: {item.minimumQuantity}</small>
        </div>

        <span className={styles.lowStockBadge}>
          {t("lowStock")}
        </span>
      </div>
    ))}
  </div>
</div>

    </section>
  );
}

export default Dashboard;
