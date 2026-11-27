
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import styles from "../../css/Components Css/StockMovementsChart.module.css";
import { useLanguage } from "../Logic/language-context";

// بيانات تجريبية لحركة المخزون خلال الأسبوع
function StockMovementsChart() {
  const { t } = useLanguage();
  const arabicDays = ["السبت","الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"];
  const englishDays = ["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday"];
  const movementsData = arabicDays.map((day, index) => ({
    day: t("switchLanguage").includes("Arabic") ? englishDays[index] : day,
    incoming: [120,200,150,180,90,220,130][index],
    outgoing: [80,110,90,140,60,160,100][index],
  }));
  return (
    <section className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div>
          <h2>{t("stockMovement")}</h2>
          <p>{t("stockMovementDesc")}</p>
        </div>
      </div>

      <div className={styles.chartContainer}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={movementsData}
            margin={{ top: 15, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="day"
              tick={{ fill: "#64748b", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: "#64748b", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="incoming"
              name={t("incoming")}
              fill="#0d9488"
              radius={[5, 5, 0, 0]}
            />

            <Bar
              dataKey="outgoing"
              name={t("outgoing")}
              fill="#f59e0b"
              radius={[5, 5, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default StockMovementsChart;
