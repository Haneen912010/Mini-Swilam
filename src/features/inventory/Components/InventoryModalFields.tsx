
import type { FormData } from "../Logic/inventory.form";
import {
  inputStyle,
  labelStyle,
} from "../Logic/inventoryModal.styles";
import styles from "../Inventory.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";

type Props = {
  formData: FormData;
  updateField: (field: keyof FormData, value: string) => void;
};

function InventoryModalFields({ formData, updateField }: Props) {
  const { t, language } = useLanguage();

  const fields: [keyof FormData, string, string][] = [
    ["name", t("item"), "Example"],
    ["sku", t("itemCode"), "TIL-1001"],
    ["category", t("category"), "Example"],
    ["unit", language === "ar" ? "وحدة القياس" : "Unit", "Piece"],
    ["firstGrade", t("firstGrade"), "0"],
    ["secondGrade", t("secondGrade"), "0"],
    ["thirdGrade", t("thirdGrade"), "0"],
    ["reserved", language === "ar" ? "الكمية المحجوزة" : "Reserved Quantity", "0"],
    ["unitCost", language === "ar" ? "سعر الوحدة بالجنيه" : "Unit Cost (EGP)", "0"],
    ["minQuantity", language === "ar" ? "الحد الأدنى للمخزون" : "Minimum Quantity", "0"],
  ];

  return (
    <div
      className={styles.modalFields}
      style={{
        direction: language === "ar" ? "rtl" : "ltr",
      }}
    >
      {fields.map(([field, label, placeholder]) => (
        <div key={field}>
          <label htmlFor={field} style={labelStyle}>
            {label}
          </label>
          <input
            id={field}
            type={
              ["firstGrade", "secondGrade", "thirdGrade", "reserved", "unitCost", "minQuantity"].includes(field)
                ? "number"
                : "text"
            }
            min="0"
            step={field === "unitCost" ? "0.01" : "1"}
            value={formData[field]}
            onChange={(event) => updateField(field, event.target.value)}
            placeholder={placeholder}
            style={inputStyle}
            required
          />
        </div>
      ))}
    </div>
  );
}

export default InventoryModalFields;
