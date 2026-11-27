
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import styles from "../../css/Components Css/StockStatusChart.module.css";
import { useLanguage } from "../Logic/language-context";

function StockStatusChart() {
  const { t } = useLanguage();
  const stockStatusData = [
    { name: t("available"), value: 60, color: "#0d9488" },
    { name: t("lowStock"), value: 25, color: "#f59e0b" },
    { name: t("outOfStock"), value: 15, color: "#ef4444" },
  ];
  return (
    <section className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <h2>{t("stockStatus")}</h2>
        <p>{t("stockStatusDesc")}</p>
      </div>

      <div className={styles.chartContainer}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={stockStatusData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={3}
              label
            >
              {stockStatusData.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default StockStatusChart;
