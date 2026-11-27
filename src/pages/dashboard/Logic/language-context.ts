import { createContext, useContext } from "react";

export type Language = "ar" | "en";

export type TranslationKey =
  | "dashboard"
  | "customers"
  | "projects"
  | "inventory"
  | "stockMovements"
  | "stockRequests"
  | "settings"
  | "manageCustomers"
  | "manageCustomersDesc"
  | "addCustomer"
  | "manageProjects"
  | "manageProjectsDesc"
  | "addProject"
  | "manageInventory"
  | "manageInventoryDesc"
  | "exportData"
  | "addInventoryItem"
  | "dashboardOverview"
  | "totalCustomers"
  | "registeredCustomers"
  | "totalProjects"
  | "registeredProjects"
  | "inventoryItems"
  | "registeredItems"
  | "inventoryValue"
  | "totalInventoryValue"
  | "lowStockItems"
  | "restockNeeded"
  | "minimum"
  | "lowStock"
  | "available"
  | "outOfStock"
  | "discontinued"
  | "stockStatus"
  | "stockStatusDesc"
  | "stockMovement"
  | "stockMovementDesc"
  | "incoming"
  | "outgoing"
  | "recentMovements"
  | "recentMovementsDesc"
  | "movementNumber"
  | "item"
  | "movementType"
  | "quantity"
  | "customer"
  | "project"
  | "date"
  | "add"
  | "out"
  | "projectName"
  | "location"
  | "status"
  | "actions"
  | "view"
  | "edit"
  | "delete"
  | "customerName"
  | "phone"
  | "email"
  | "projectCount"
  | "customerDetails"
  | "projectDetails"
  | "unknownCustomer"
  | "notRegistered"
  | "close"
  | "category"
  | "itemCode"
  | "firstGrade"
  | "secondGrade"
  | "thirdGrade"
  | "total"
  | "reserved"
  | "totalItems"
  | "totalQuantities"
  | "totalInventoryValueDesc"
  | "restockItems"
  | "inventoryAlerts"
  | "inventoryAlertsDesc"
  | "itemCodeLabel"
  | "noRestockItems"
  | "noInventoryMatches"
  | "inventoryValueByItem"
  | "inventoryValueDesc"
  | "noChartData"
  | "editCustomer"
  | "addCustomerNew"
  | "enterCustomerName"
  | "enterPhone"
  | "enterEmail"
  | "saveChanges"
  | "addCustomerSave"
  | "editProject"
  | "addProjectNew"
  | "enterProjectName"
  | "selectCustomer"
  | "enterLocation"
  | "projectStatus"
  | "inProgress"
  | "completed"
  | "stopped"
  | "saveProject"
  | "allItems"
  | "discontinuedItems"
  | "searchInventory"
  | "search"
  | "notifications"
  | "systemManager"
  | "switchLanguage";

export type LanguageContextType = {
  language: Language;
  direction: "rtl" | "ltr";
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
};

export const LanguageContext =
  createContext<LanguageContextType | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
