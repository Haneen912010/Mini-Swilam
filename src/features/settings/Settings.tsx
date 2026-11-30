
import { useState } from "react";
import {
  Building2, Package, ClipboardList, ArrowLeftRight,
  FolderKanban, Users, SlidersHorizontal, Database,
} from "lucide-react";
import { useSettings } from "./Logic/useSettings";
import type {
  AppPermission,
  AppRole,
  AppUser,
  SettingsSection,
} from "./Logic/settings.types";
import {
  getActiveUser,
  getUsers,
  saveUsers,
  setActiveUser,
} from "./Logic/settings.storage";
import { exportCompleteBackup } from "./Logic/settings.backup";
import styles from "./css/Settings.module.css";
import { useLanguage } from "../../pages/dashboard/Logic/language-context";

type SettingsProps = {
  theme: "light" | "dark";
  onThemeChange: (theme: "light" | "dark") => void;
};

function Settings({ theme, onThemeChange }: SettingsProps) {
  const { settings, updateSetting, saveChanges } = useSettings();
  const { language, toggleLanguage } = useLanguage();
  const [users, setUsers] = useState<AppUser[]>(getUsers);
  const [activeUser, setActiveUserState] = useState<AppUser | null>(getActiveUser);
  const [toast, setToast] = useState("");
  const [newUserName, setNewUserName] = useState("");
  const [newUserUsername, setNewUserUsername] = useState("");
  const [newUserRole, setNewUserRole] =
    useState<AppRole>("employee");
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("company");
  const ar = language === "ar";

  const sections = [
    { id: "company", label: ar ? "بيانات الشركة" : "Company", icon: Building2 },
    { id: "inventory", label: ar ? "المخزون" : "Inventory", icon: Package },
    { id: "requests", label: ar ? "طلبات الصرف" : "Stock Requests", icon: ClipboardList },
    { id: "movements", label: ar ? "حركات المخزون" : "Stock Movements", icon: ArrowLeftRight },
    { id: "projects", label: ar ? "المشروعات" : "Projects", icon: FolderKanban },
    { id: "users", label: ar ? "المستخدمون والصلاحيات" : "Users & Permissions", icon: Users },
    { id: "system", label: ar ? "إعدادات النظام" : "System", icon: SlidersHorizontal },
    { id: "backup", label: ar ? "النسخ الاحتياطي" : "Backup", icon: Database },
  ] as const;

  const title = sections.find((item) => item.id === activeSection)?.label;

  const field = (
    label: string,
    value: string | number,
    onChange: (value: string) => void,
    type = "text"
  ) => (
    <label className={styles.field}>
      <span>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );

  const toggle = (
    label: string,
    checked: boolean,
    onChange: (value: boolean) => void
  ) => (
    <label className={styles.toggleRow}>
      <span>{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );

  function showSavedMessage() {
    saveChanges();
    setToast(ar ? "تم حفظ التعديلات بنجاح" : "Changes saved successfully");
    window.setTimeout(() => setToast(""), 3000);
  }

  function persistUsers(nextUsers: AppUser[]) {
    setUsers(nextUsers);
    saveUsers(nextUsers);
  }

  function addUser() {
    const name = newUserName.trim();
    const username = newUserUsername.trim();
    if (!name || !username) return;
    if (users.some((user) => user.username === username)) return;

    const permissions: AppPermission[] =
      newUserRole === "admin"
        ? [
            "dashboard",
            "customers",
            "projects",
            "inventory",
            "stockMovements",
            "stockRequests",
            "settings",
          ]
        : newUserRole === "manager"
          ? ["dashboard", "projects", "inventory", "stockMovements", "stockRequests"]
          : ["dashboard", "stockRequests"];

    persistUsers([
      ...users,
      {
        id: Date.now(),
        name,
        username,
        role: newUserRole,
        active: true,
        permissions,
      },
    ]);
    setNewUserName("");
    setNewUserUsername("");
  }

  function updateUserPermission(
    userId: number,
    permission: AppPermission,
    checked: boolean
  ) {
    persistUsers(
      users.map((user) =>
        user.id === userId
          ? {
              ...user,
              permissions: checked
                ? [...new Set([...user.permissions, permission])]
                : user.permissions.filter((item) => item !== permission),
            }
          : user
      )
    );
  }

  function exportBackup() {
    exportCompleteBackup(language);
  }

  return (
    <main className={styles.page} dir={ar ? "rtl" : "ltr"}>
      <header className={styles.header}>
        <div>
          <h1>{ar ? "إعدادات النظام" : "System Settings"}</h1>
          <p>{ar ? "إدارة وتخصيص نظام Mini SWEILEM" : "Manage and customize Mini SWEILEM"}</p>
        </div>
        <span className={styles.saved}>
          {ar ? "● يتم الحفظ تلقائيًا" : "● Auto saved"}
        </span>
      </header>

      <div className={styles.layout}>
        <nav className={styles.navigation}>
          {sections.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`${styles.navItem} ${
                  activeSection === item.id ? styles.active : ""
                }`}
                onClick={() => setActiveSection(item.id)}
                type="button"
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <section className={styles.content}>
          <h2>{title}</h2>

          {activeSection === "company" && (
            <div className={styles.grid}>
              {field(ar ? "اسم الشركة" : "Company Name", settings.companyName, (v) => updateSetting("companyName", v))}
              {field(ar ? "رقم الهاتف" : "Phone", settings.phone, (v) => updateSetting("phone", v))}
              {field(ar ? "البريد الإلكتروني" : "Email", settings.email, (v) => updateSetting("email", v), "email")}
              {field(ar ? "العنوان" : "Address", settings.address, (v) => updateSetting("address", v))}
              {field(ar ? "الرقم الضريبي" : "Tax Number", settings.taxNumber, (v) => updateSetting("taxNumber", v))}
              <label className={styles.field}>
                <span>{ar ? "العملة" : "Currency"}</span>
                <select value={settings.currency} onChange={(e) => updateSetting("currency", e.target.value)}>
                  <option value="EGP">EGP - جنيه مصري</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="SAR">SAR - ريال سعودي</option>
                </select>
              </label>
            </div>
          )}

          {activeSection === "inventory" && (
            <div className={styles.form}>
              {field(ar ? "حد تنبيه المخزون المنخفض" : "Low Stock Alert", settings.minStockAlert, (v) => updateSetting("minStockAlert", Math.max(0, Number(v))), "number")}
              <label className={styles.field}>
                <span>{ar ? "طريقة تقييم المخزون" : "Stock Valuation"}</span>
                <select value={settings.stockValuation} onChange={(e) => updateSetting("stockValuation", e.target.value as "average" | "fifo")}>
                  <option value="average">{ar ? "متوسط التكلفة" : "Weighted Average"}</option>
                  <option value="fifo">FIFO</option>
                </select>
              </label>
              {toggle(ar ? "السماح بالمخزون السالب" : "Allow Negative Stock", settings.allowNegativeStock, (v) => updateSetting("allowNegativeStock", v))}
              {toggle(ar ? "تفعيل درجات الجودة (أولى، ثانية، ثالثة)" : "Enable quality grades", settings.qualityGrades, (v) => updateSetting("qualityGrades", v))}
            </div>
          )}

          {activeSection === "requests" && (
            <div className={styles.form}>
              {field(ar ? "أقصى كمية لطلب الصرف" : "Maximum Request Quantity", settings.maxRequestQuantity, (v) => updateSetting("maxRequestQuantity", Math.max(1, Number(v))), "number")}
              {toggle(ar ? "اشتراط الموافقة قبل الصرف" : "Require approval before issuing", settings.requireApproval, (v) => updateSetting("requireApproval", v))}
              {toggle(ar ? "السماح بتعديل الطلب بعد الموافقة" : "Allow editing approved requests", settings.allowEditApproved, (v) => updateSetting("allowEditApproved", v))}
              {toggle(ar ? "السماح بإلغاء طلب تم تسليمه" : "Allow cancelling issued requests", settings.allowCancelIssued, (v) => updateSetting("allowCancelIssued", v))}
            </div>
          )}

          {activeSection === "movements" && (
            <div className={styles.form}>
              {toggle(ar ? "إلزام المستخدم بكتابة سبب الحركة" : "Require movement notes", settings.requireMovementNote, (v) => updateSetting("requireMovementNote", v))}
              {toggle(ar ? "السماح بتعديل حركات المخزون" : "Allow editing stock movements", settings.allowEditMovements, (v) => updateSetting("allowEditMovements", v))}
            </div>
          )}

          {activeSection === "projects" && (
            <div className={styles.form}>
              {field(ar ? "أنواع المشروعات (افصلي بينها بفاصلة)" : "Project Types (comma separated)", settings.projectTypes, (v) => updateSetting("projectTypes", v))}
              {field(ar ? "حالات المشروعات (افصلي بينها بفاصلة)" : "Project Statuses (comma separated)", settings.projectStatuses, (v) => updateSetting("projectStatuses", v))}
            </div>
          )}

          {activeSection === "users" && (
            <div className={styles.usersPanel}>
              <div className={styles.userForm}>
                <label className={styles.field}>
                  <span>{ar ? "اسم المستخدم" : "User Name"}</span>
                  <input value={newUserName} onChange={(event) => setNewUserName(event.target.value)} />
                </label>
                <label className={styles.field}>
                  <span>{ar ? "اسم الدخول" : "Username"}</span>
                  <input value={newUserUsername} onChange={(event) => setNewUserUsername(event.target.value)} />
                </label>
                <label className={styles.field}>
                  <span>{ar ? "الدور" : "Role"}</span>
                  <select value={newUserRole} onChange={(event) => setNewUserRole(event.target.value as AppRole)}>
                    <option value="admin">{ar ? "مدير" : "Admin"}</option>
                    <option value="manager">{ar ? "مشرف" : "Manager"}</option>
                    <option value="employee">{ar ? "موظف" : "Employee"}</option>
                  </select>
                </label>
                <button className={styles.primaryButton} type="button" onClick={addUser}>
                  {ar ? "إضافة مستخدم" : "Add User"}
                </button>
              </div>

              <label className={styles.field}>
                <span>{ar ? "المستخدم النشط" : "Active User"}</span>
                <select
                  value={activeUser?.id ?? ""}
                  onChange={(event) => {
                    const id = Number(event.target.value);
                    setActiveUser(id);
                    setActiveUserState(users.find((user) => user.id === id) ?? null);
                  }}
                >
                  {users.filter((user) => user.active).map((user) => (
                    <option key={user.id} value={user.id}>{user.name} — {user.username}</option>
                  ))}
                </select>
              </label>

              <div className={styles.usersList}>
                {users.map((user) => (
                  <article className={styles.userCard} key={user.id}>
                    <div className={styles.userHeader}>
                      <div>
                        <strong>{user.name}</strong>
                        <span>{user.username} · {user.role}</span>
                      </div>
                      <label className={styles.activeToggle}>
                        <input
                          type="checkbox"
                          checked={user.active}
                          onChange={(event) => {
                            const active = event.target.checked;
                            persistUsers(users.map((item) =>
                              item.id === user.id ? { ...item, active } : item
                            ));
                          }}
                        />
                        {ar ? "نشط" : "Active"}
                      </label>
                    </div>
                    <div className={styles.permissionsGrid}>
                      {([
                        ["dashboard", ar ? "لوحة التحكم" : "Dashboard"],
                        ["customers", ar ? "العملاء" : "Customers"],
                        ["projects", ar ? "المشروعات" : "Projects"],
                        ["inventory", ar ? "المخزون" : "Inventory"],
                        ["stockMovements", ar ? "حركات المخزون" : "Stock Movements"],
                        ["stockRequests", ar ? "طلبات الصرف" : "Stock Requests"],
                        ["settings", ar ? "الإعدادات" : "Settings"],
                      ] as [AppPermission, string][]).map(([permission, label]) => (
                        <label key={permission}>
                          <input
                            type="checkbox"
                            checked={user.permissions.includes(permission)}
                            onChange={(event) =>
                              updateUserPermission(user.id, permission, event.target.checked)
                            }
                          />
                          {label}
                        </label>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeSection === "system" && (
            <div className={styles.form}>
              <label className={styles.field}>
                <span>{ar ? "لغة النظام" : "System Language"}</span>
                <select
                  value={language}
                  onChange={(event) => {
                    const nextLanguage = event.target.value as "ar" | "en";
                    updateSetting("defaultLanguage", nextLanguage);
                    if (nextLanguage !== language) toggleLanguage();
                  }}
                >
                  <option value="ar">العربية</option>
                  <option value="en">English</option>
                </select>
              </label>
              <label className={styles.field}>
                <span>{ar ? "تنسيق التاريخ" : "Date Format"}</span>
                <select value={settings.dateFormat} onChange={(e) => updateSetting("dateFormat", e.target.value as "dd/mm/yyyy" | "mm/dd/yyyy")}>
                  <option value="dd/mm/yyyy">DD/MM/YYYY</option>
                  <option value="mm/dd/yyyy">MM/DD/YYYY</option>
                </select>
              </label>
              {toggle(ar ? "تفعيل الإشعارات" : "Enable Notifications", settings.notifications, (v) => updateSetting("notifications", v))}
              <div className={styles.field}>
                <span>{ar ? "مظهر النظام" : "System Theme"}</span>
                <select
                  value={theme}
                  onChange={(event) =>
                    onThemeChange(event.target.value as "light" | "dark")
                  }
                >
                  <option value="light">{ar ? "فاتح" : "Light"}</option>
                  <option value="dark">{ar ? "داكن" : "Dark"}</option>
                </select>
              </div>
            </div>
          )}

          {activeSection === "backup" && (
            <div className={styles.notice}>
              <Database size={30} />
              <h3>{ar ? "النسخ الاحتياطي للبيانات" : "Data Backup"}</h3>
              <p>{ar ? "حمّلي نسخة من بيانات النظام المحفوظة على هذا المتصفح." : "Download a backup of data stored in this browser."}</p>
              <button className={styles.primaryButton} onClick={exportBackup} type="button">
                {ar ? "تحميل نسخة احتياطية" : "Download Backup"}
              </button>
            </div>
          )}
        </section>
      </div>
      <button className={styles.saveButton} type="button" onClick={showSavedMessage}>
        {ar ? "حفظ التعديلات" : "Save Changes"}
      </button>
      {toast && <div className={styles.toast} role="status">{toast}</div>}
    </main>
  );
}

export default Settings;
