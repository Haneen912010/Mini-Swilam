
import {
  LayoutDashboard,
  Users,
  Building2,
  Package,
  ArrowLeftRight,
  ClipboardList,
  Settings,
} from "lucide-react";

import styles from "./css/Sidebar.module.css";
import { useLanguage } from "../pages/dashboard/Logic/language-context";
import { useEffect, useState } from "react";
import { getActiveUser } from "../features/settings/Logic/settings.storage";

type SidebarProps = {
  activePage: string;
  setActivePage: (page: string) => void;
};

function Sidebar({ activePage, setActivePage }: SidebarProps) {
  const { t } = useLanguage();
  const [activeUser, setActiveUserState] = useState(getActiveUser);
  useEffect(() => {
    const refresh = () => setActiveUserState(getActiveUser());
    window.addEventListener("active-user-changed", refresh);
    return () => window.removeEventListener("active-user-changed", refresh);
  }, []);
  const navigationItems = [
    { label: t("dashboard"), icon: LayoutDashboard, page: "dashboard" },
    { label: t("customers"), icon: Users, page: "customers" },
    { label: t("projects"), icon: Building2, page: "projects" },
    { label: t("inventory"), icon: Package, page: "inventory" },
  {label: t("stockMovements"),icon: ArrowLeftRight,page: "stockMovements",},
 {label: t("stockRequests"),icon: ClipboardList,page: "stockRequests",},
 { label: t("settings"), icon: Settings, page: "settings" },
  ];
  const visibleNavigationItems = navigationItems.filter(
    (item) =>
      activeUser?.permissions.includes(
        item.page as "dashboard" | "customers" | "projects" | "inventory" | "stockMovements" | "stockRequests" | "settings"
      ) ?? true
  );

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h1 className={styles.logoText}>
          Mini <span className={styles.logoAccent}>SWEILEM</span>
        </h1>
      </div>

      <nav className={styles.navigation}>
        {visibleNavigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                if (item.page) {
                  setActivePage(item.page);
                }
              }}
              className={`${styles.navItem} ${
                activePage === item.page ? styles.active : ""
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

  
    </aside>
  );
}

export default Sidebar;
