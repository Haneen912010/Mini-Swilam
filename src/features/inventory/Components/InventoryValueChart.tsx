
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import type { InventoryItem } from "../Logic/inventory.types";
import styles from "../Inventory.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import { getSettings } from "../../settings/Logic/settings.storage";

type InventoryValueChartProps = {
  items: InventoryItem[];
};

function InventoryValueChart({ items }: InventoryValueChartProps) {
  const { t, language } = useLanguage();
  const settings = getSettings();
  const numberFormatter = new Intl.NumberFormat(
    language === "ar" ? "ar-EG" : "en-US"
  );
  const currencyFormatter = new Intl.NumberFormat(
    language === "ar" ? "ar-EG" : "en-US",
    {
      style: "currency",
      currency: settings.currency,
      maximumFractionDigits: 0,
    }
  );
  const chartData = items
    .map((item) => {
      const quantity =
        item.firstGrade +
        item.secondGrade +
        item.thirdGrade;

      return {
        name: item.name,
        value: quantity * item.unitCost,
      };
    })
    .sort((a, b) => b.value - a.value);

  return (
    <section className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div>
          <h2>{t("inventoryValueByItem")}</h2>
          <p>{t("inventoryValueDesc")}</p>
        </div>
      </div>

      <div className={styles.chartContainer}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 8, right: 8, left: 12, bottom: 8 }}
              barCategoryGap="25%"
            >
              <CartesianGrid
                stroke="#edf1f5"
                strokeDasharray="3 3"
                horizontal={false}
                vertical
              />

              <XAxis
                type="number"
                orientation="bottom"
                tick={{ fill: "#8493a3", fontSize: 10 }}
                tickFormatter={(value) =>
                  numberFormatter.format(value)
                }
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                type="category"
                dataKey="name"
                orientation="right"
                width={115}
                tick={{
                  fill: "#43576b",
                  fontSize: 11,
                  fontWeight: 600,
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                cursor={{ fill: "#f3f7f8" }}
                contentStyle={{
                  direction: "rtl",
                  textAlign: "right",
                  border: "1px solid #e5ebf0",
                  borderRadius: "10px",
                  boxShadow: "0 5px 18px rgba(15, 35, 55, 0.08)",
                  fontSize: "12px",
                }}
                labelStyle={{
                  color: "#173b57",
                  fontWeight: 700,
                  marginBottom: "5px",
                }}
                formatter={(value) => [
                  currencyFormatter.format(Number(value)),
                  t("inventoryValue"),
                ]}
                labelFormatter={(label) => `${t("item")}: ${label}`}
              />

              <Bar
                dataKey="value"
                name={t("inventoryValue")}
                fill="#159b91"
                radius={[0, 6, 6, 0]}
                maxBarSize={25}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className={styles.emptyChart}>
            {t("noChartData")}
          </div>
        )}
      </div>
    </section>
  );
}

export default InventoryValueChart;
