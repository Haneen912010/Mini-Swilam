
import type { ReactNode } from "react";
import styles from "./css/FormField.module.css";

type Props = {
  label: string;
  htmlFor: string;
  children: ReactNode;
};

function FormField({ label, htmlFor, children }: Props) {
  return (
    <div className={styles.field}>
      <label htmlFor={htmlFor}>{label}</label>
      {children}
    </div>
  );
}

export default FormField;
