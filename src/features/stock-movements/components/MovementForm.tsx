
import { useState } from "react";
import type { FormEvent } from "react";
import type { InventoryItem, StockMovement } from "../../inventory/Logic/inventory.types";
import type { MovementFormData } from "../Logic/movements.types";
import FormField from "./FormField";
import styles from "./css/MovementForm.module.css";
import { useLanguage } from "../../../pages/dashboard/Logic/language-context";
import { getSettings } from "../../settings/Logic/settings.storage";

type Props = {
  items: InventoryItem[];
  onClose: () => void;
  onSubmit: (form: MovementFormData) => string | null;
  initialMovement?: StockMovement | null;
};

function MovementForm({ items, onClose, onSubmit, initialMovement }: Props) {
  const { language, direction } = useLanguage();
  const isArabic = language === "ar";
  const qualityGradesEnabled = getSettings().qualityGrades;
  const [form, setForm] = useState<MovementFormData>({
    itemId: initialMovement?.itemId ?? "",
    type: initialMovement?.type ?? "in",
    grade: initialMovement?.grade ??
      (qualityGradesEnabled ? "" : "first"),
    quantity: initialMovement?.quantity ?? "",
    date: initialMovement?.date ?? new Date().toISOString().slice(0, 10),
    note: initialMovement?.note ?? "",
  });
  const [error, setError] = useState("");

  function update<K extends keyof MovementFormData>(
    key: K, value: MovementFormData[K]
  ) {
    setError("");
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = onSubmit(form);
    if (result) return setError(result);
    onClose();
  }

  const selectedItem = items.find((item) => item.id === form.itemId);

  return (
    <form className={styles.form} onSubmit={handleSubmit} dir={direction} lang={language}>
      <FormField label={isArabic ? "الصنف" : "Item"} htmlFor="item">
        <select id="item" className={styles.control} required
          value={form.itemId}
          onChange={(e) => update("itemId", Number(e.target.value) || "")}>
          <option value="">{isArabic ? "اختاري الصنف" : "Select item"}</option>
          {items.map((item) => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>
      </FormField>

      <FormField label={isArabic ? "نوع الحركة" : "Movement Type"} htmlFor="type">
        <select id="type" className={styles.control}
          value={form.type}
          onChange={(e) => update("type", e.target.value as "in" | "out")}>
          <option value="in">{isArabic ? "وارد" : "Incoming"}</option>
          <option value="out">{isArabic ? "منصرف" : "Outgoing"}</option>
        </select>
      </FormField>

      {qualityGradesEnabled && (
      <FormField label={isArabic ? "درجة الجودة" : "Quality Grade"} htmlFor="grade">
        <select id="grade" className={styles.control} required
          value={form.grade}
          onChange={(e) => update("grade", e.target.value as MovementFormData["grade"])}>
          <option value="">{isArabic ? "اختاري الدرجة" : "Select grade"}</option>
          <option value="first">
            {isArabic ? "الأولى" : "First"}{selectedItem ? ` — ${isArabic ? "متاح" : "Available"} ${selectedItem.firstGrade}` : ""}
          </option>
          <option value="second">
            {isArabic ? "الثانية" : "Second"}{selectedItem ? ` — ${isArabic ? "متاح" : "Available"} ${selectedItem.secondGrade}` : ""}
          </option>
          <option value="third">
            {isArabic ? "الثالثة" : "Third"}{selectedItem ? ` — ${isArabic ? "متاح" : "Available"} ${selectedItem.thirdGrade}` : ""}
          </option>
        </select>
      </FormField>
      )}

      <FormField label={isArabic ? "الكمية" : "Quantity"} htmlFor="quantity">
        <input id="quantity" className={styles.control} type="number"
          min="1" step="1" required value={form.quantity}
          onChange={(e) => update("quantity", e.target.value ? Number(e.target.value) : "")} />
      </FormField>

      <FormField label={isArabic ? "التاريخ" : "Date"} htmlFor="date">
        <input id="date" className={styles.control} type="date" required
          value={form.date} onChange={(e) => update("date", e.target.value)} />
      </FormField>

      <FormField label={isArabic ? "ملاحظات" : "Notes"} htmlFor="note">
        <textarea id="note" className={styles.control}
          value={form.note} onChange={(e) => update("note", e.target.value)} />
      </FormField>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <div className={styles.actions}>
        <button type="button" onClick={onClose}>{isArabic ? "إلغاء" : "Cancel"}</button>
        <button type="submit">{isArabic ? "حفظ الحركة" : "Save Movement"}</button>
      </div>
    </form>
  );
}

export default MovementForm;
