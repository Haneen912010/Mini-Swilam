
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import type { InventoryItem } from "../Logic/inventory.types";
import styles from "../Inventory.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

type StockStatusChartProps = {
  items: InventoryItem[];
};


function StockStatusChart({ items }: StockStatusChartProps) {
  const { t, language } = useLanguage();
  const numberFormatter = new Intl.NumberFormat(
    language === "ar" ? "ar-EG" : "en-US"
  );
  const totalItems = items.length;

  const chartData = [
    {
      name: t("available"),
      value: items.filter((item) => item.status === "in-stock").length,
      color: "#159b91",
    },
    {
      name: t("lowStock"),
      value: items.filter((item) => item.status === "low-stock").length,
      color: "#e9a23b",
    },
    {
      name: t("outOfStock"),
      value: items.filter((item) => item.status === "out-of-stock").length,
      color: "#dc6262",
    },
    {
      name: t("discontinued"),
      value: items.filter((item) => item.status === "discontinued").length,
      color: "#94a3b8",
    },
  ].filter((item) => item.value > 0);

  return (
    <section className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div>
          <h2>{t("stockStatus")}</h2>
          <p>{t("stockStatusDesc")}</p>
        </div>
      </div>

      <div className={styles.pieChartContainer}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="43%"
                outerRadius={88}
                innerRadius={60}
                paddingAngle={4}
                stroke="none"
                cornerRadius={5}
              >
                {chartData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                  />
                ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  direction: "rtl",
                  textAlign: "right",
                  border: "1px solid #e5ebf0",
                  borderRadius: "10px",
                  boxShadow: "0 5px 18px rgba(15, 35, 55, 0.08)",
                  fontSize: "12px",
                }}
                formatter={(value, name) => [
                  `${numberFormatter.format(Number(value))} ${t("item")}`,
                  name,
                ]}
              />

              <Legend
                verticalAlign="bottom"
                align="center"
                iconType="circle"
                formatter={(value) => (
                  <span
                    style={{
                      color: "#526477",
                      fontSize: "11px",
                      marginInlineStart: "3px",
                    }}
                  >
                    {value}
                  </span>
                )}
                wrapperStyle={{
                  direction: "rtl",
                  paddingTop: "8px",
                }}
              />

              <text
                x="50%"
                y="39%"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#173b57"
                fontSize="25"
                fontWeight="800"
              >
                {numberFormatter.format(totalItems)}
              </text>

              <text
                x="50%"
                y="49%"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#8493a3"
                fontSize="11"
              >
                {t("totalItems")}
              </text>
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className={styles.emptyChart}>
            {t("noInventoryMatches")}
          </div>
        )}
      </div>
    </section>
  );
}

export default StockStatusChart;
