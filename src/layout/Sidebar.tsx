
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

type SidebarProps = {
  activePage: string;
  setActivePage: (page: string) => void;
};

function Sidebar({ activePage, setActivePage }: SidebarProps) {
  const { t } = useLanguage();
  const navigationItems = [
    { label: t("dashboard"), icon: LayoutDashboard, page: "dashboard" },
    { label: t("customers"), icon: Users, page: "customers" },
    { label: t("projects"), icon: Building2, page: "projects" },
    { label: t("inventory"), icon: Package, page: "inventory" },
    { label: t("stockMovements"), icon: ArrowLeftRight },
    { label: t("stockRequests"), icon: ClipboardList },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h1 className={styles.logoText}>
          Mini <span className={styles.logoAccent}>SWEILEM</span>
        </h1>
      </div>

      <nav className={styles.navigation}>
        {navigationItems.map((item) => {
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

      <div className={styles.settings}>
        <button type="button" className={styles.navItem}>
          <Settings size={20} />
          <span>{t("settings")}</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
