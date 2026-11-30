import { useEffect, useState } from "react";

import Sidebar from "./Sidebar";
import Header from "./Header";

import Dashboard from "../pages/dashboard/Dashboard";
import Customers from "../features/customers/Customers";
import Projects from "../features/Project/Projects";
import type { Project } from "../features/Project/Logic/project.types";
import { useCustomers } from "../features/customers/logic/useCustomers";
import Inventory from "../features/inventory/Inventory";
import { LanguageProvider } from "../pages/dashboard/Components/LanguageContext";
import { useLanguage } from "../pages/dashboard/Logic/language-context";
import StockMovements from "../features/stock-movements/StockMovements";
import StockRequests from "../features/stock-requests/StockRequests";
import Settings from "../features/settings/Settings";
import { getActiveUser } from "../features/settings/Logic/settings.storage";

export type Customer = {
  id: number;
  name: string;
  phone: string;
  email: string;
};

function AppLayout() {
  return (
    <LanguageProvider>
      <AppLayoutContent />
    </LanguageProvider>
  );
}

function AppLayoutContent() {
  const [activePage, setActivePage] = useState("dashboard");
  useEffect(() => {
    const refresh = () => {
      const nextActiveUser = getActiveUser();
      setActivePage((currentPage) => {
        if (
          currentPage !== "dashboard" &&
          nextActiveUser &&
          !nextActiveUser.permissions.includes(
            currentPage as "customers" | "projects" | "inventory" | "stockMovements" | "stockRequests" | "settings"
          )
        ) {
          return "dashboard";
        }
        return currentPage;
      });
    };
    window.addEventListener("active-user-changed", refresh);
    return () => window.removeEventListener("active-user-changed", refresh);
  }, []);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
  return localStorage.getItem("app-theme") === "dark"
    ? "dark"
    : "light";
});

useEffect(() => {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("app-theme", theme);
}, [theme]);

const toggleTheme = () => {
  setTheme((current) => current === "light" ? "dark" : "light");
};
const setPageTheme = (nextTheme: "light" | "dark") => {
  setTheme(nextTheme);
};
  const { direction } = useLanguage();

  const { customers, setCustomers } = useCustomers();
  const [projects, setProjects] = useState<Project[]>(() => {
    const savedProjects = localStorage.getItem("projects");

    if (savedProjects) {
      return JSON.parse(savedProjects) as Project[];
    }

    return [
      {
        id: 1,
        name: "مشروع سكني - القاهرة",
        customerId: 1,
        location: "القاهرة",
        status: "جاري التنفيذ",
      },
      {
        id: 2,
        name: "مشروع المبنى الإداري",
        customerId: 2,
        location: "الجيزة",
        status: "مكتمل",
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  return (
      <div dir={direction} className="appShell">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />

        <main className="appMain">
          <Header
  theme={theme}
  onToggleTheme={toggleTheme}
/>

          {activePage === "dashboard" && <Dashboard />}

          {activePage === "customers" && (
            <Customers
              customers={customers}
              setCustomers={setCustomers}
              projects={projects}
            />
          )}

          {activePage === "projects" && (
            <Projects
              customers={customers}
              projects={projects}
              setProjects={setProjects}
            />
          )}
          {activePage === "inventory" && <Inventory />}
          {activePage === "stockMovements" && <StockMovements />}
          {activePage === "stockRequests" && <StockRequests />}
        {activePage === "settings" && (
  <Settings
    theme={theme}
    onThemeChange={setPageTheme}
  />
)}
        </main>
      </div>
  );
}

export default AppLayout;