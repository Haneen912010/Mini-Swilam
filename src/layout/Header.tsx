
import { useLanguage } from "../pages/dashboard/Logic/language-context";
import { Bell, Sun, Moon } from "lucide-react";
import styles from "./css/Header.module.css";
import { getSettings } from "../features/settings/Logic/settings.storage";
import { getActiveUser } from "../features/settings/Logic/settings.storage";

type HeaderProps = {
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

function Header({ theme, onToggleTheme }: HeaderProps) {
  const { t, toggleLanguage, language } = useLanguage();
  const settings = getSettings();
  const activeUser = getActiveUser();

  return (
    <header className={styles.header}>
      <h2 className={styles.pageTitle}>{t("dashboard")}</h2>

      <div className={styles.actions}>
        <input
          type="search"
          placeholder={t("search")}
          className={styles.search}
        />

        {settings.notifications && <button
          type="button"
          className={styles.iconButton}
          aria-label={t("notifications")}
        >
          <Bell size={20} />
        </button>}

        <div className={styles.user}>
          <div className={styles.avatar}>
            {(activeUser?.name ?? "م").slice(0, 1)}
          </div>
          <span className={styles.userName}>
            {activeUser?.name ?? settings.companyName}
          </span>

          <button
            type="button"
            className={styles.iconButton}
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Light Mode" : "Dark Mode"}
            title={theme === "dark" ? "Light Mode" : "Dark Mode"}
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button
            type="button"
            className={styles.iconButton}
            onClick={toggleLanguage}
            aria-label={t("switchLanguage")}
            title={t("switchLanguage")}
          >
            {language === "ar" ? "EN" : "ع"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
