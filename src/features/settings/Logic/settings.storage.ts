
import type { AppSettings, AppUser } from "./settings.types";

const KEY = "miniSweilemSettings";

export const defaultSettings: AppSettings = {
  companyName: "Mini SWEILEM",
  phone: "",
  email: "",
  address: "",
  taxNumber: "",
  currency: "EGP",

  minStockAlert: 5,
  allowNegativeStock: false,
  stockValuation: "average",
  qualityGrades: true,

  requireApproval: true,
  maxRequestQuantity: 1000,
  allowEditApproved: false,
  allowCancelIssued: false,

  requireMovementNote: true,
  allowEditMovements: false,

  projectTypes: "سكني, تجاري, إداري",
  projectStatuses: "جديد, جاري التنفيذ, مكتمل, متوقف",

  defaultLanguage: "ar",
  dateFormat: "dd/mm/yyyy",
  notifications: true,
};

export function getSettings(): AppSettings {
  try {
    const saved = localStorage.getItem(KEY);
    if (!saved) return defaultSettings;

    return { ...defaultSettings, ...JSON.parse(saved) };
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(settings: AppSettings) {
  localStorage.setItem(KEY, JSON.stringify(settings));
}

export function formatConfiguredDate(
  value: string,
  settings = getSettings()
): string {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return settings.dateFormat === "mm/dd/yyyy"
    ? `${month}/${day}/${year}`
    : `${day}/${month}/${year}`;
}

export const USERS_KEY = "miniSweilemUsers";
export const ACTIVE_USER_KEY = "miniSweilemActiveUser";

export const defaultUsers: AppUser[] = [
  {
    id: 1,
    name: "مدير النظام",
    username: "admin",
    role: "admin",
    active: true,
    permissions: [
      "dashboard",
      "customers",
      "projects",
      "inventory",
      "stockMovements",
      "stockRequests",
      "settings",
    ],
  },
];

export function getUsers(): AppUser[] {
  try {
    const saved = localStorage.getItem(USERS_KEY);
    if (!saved) return defaultUsers;
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) ? (parsed as AppUser[]) : defaultUsers;
  } catch {
    return defaultUsers;
  }
}

export function saveUsers(users: AppUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getActiveUser(): AppUser | null {
  const users = getUsers();
  const savedId = Number(localStorage.getItem(ACTIVE_USER_KEY));
  return users.find((user) => user.id === savedId && user.active) ??
    users.find((user) => user.active) ??
    null;
}

export function setActiveUser(id: number) {
  localStorage.setItem(ACTIVE_USER_KEY, String(id));
  window.dispatchEvent(new CustomEvent("active-user-changed", { detail: id }));
}
