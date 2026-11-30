
export type AppSettings = {
  companyName: string;
  phone: string;
  email: string;
  address: string;
  taxNumber: string;
  currency: string;

  minStockAlert: number;
  allowNegativeStock: boolean;
  stockValuation: "average" | "fifo";
  qualityGrades: boolean;

  requireApproval: boolean;
  maxRequestQuantity: number;
  allowEditApproved: boolean;
  allowCancelIssued: boolean;

  requireMovementNote: boolean;
  allowEditMovements: boolean;

  projectTypes: string;
  projectStatuses: string;

  defaultLanguage: "ar" | "en";
  dateFormat: "dd/mm/yyyy" | "mm/dd/yyyy";
  notifications: boolean;
};

export type SettingsSection =
  | "company"
  | "inventory"
  | "requests"
  | "movements"
  | "projects"
  | "users"
  | "system"
  | "backup";

export type AppPermission =
  | "dashboard"
  | "customers"
  | "projects"
  | "inventory"
  | "stockMovements"
  | "stockRequests"
  | "settings";

export type AppRole = "admin" | "manager" | "employee";

export type AppUser = {
  id: number;
  name: string;
  username: string;
  role: AppRole;
  active: boolean;
  permissions: AppPermission[];
};
