import type { CSSProperties } from "react";

export const overlayStyle: CSSProperties = {
  position: "fixed",
  inset: 0,
  zIndex: 1000,
  background: "rgba(15, 23, 42, 0.55)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px",
};

export const modalStyle: CSSProperties = {
  width: "100%",
  maxWidth: "650px",
  maxHeight: "90vh",
  overflowY: "auto",
  background: "var(--surface)",
  borderRadius: "16px",
  padding: "24px",
  boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
  color: "var(--text-primary)",
};

export const inputStyle: CSSProperties = {
  width: "100%",
  minHeight: "42px",
  padding: "9px 12px",
  border: "1px solid var(--border)",
  borderRadius: "8px",
  fontSize: "14px",
  background: "var(--surface)",
  color: "var(--text-primary)",
  boxSizing: "border-box",
};

export const labelStyle: CSSProperties = {
  display: "block",
  marginBottom: "7px",
  fontSize: "13px",
  fontWeight: 600,
  color: "var(--text-secondary)",
};