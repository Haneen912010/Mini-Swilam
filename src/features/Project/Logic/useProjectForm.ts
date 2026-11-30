
import { useState } from "react";
import type { Project } from "./project.types";
import { getSettings } from "../../settings/Logic/settings.storage";

export function useProjectForm() {
  // حالة ظهور النموذج
  const [isFormOpen, setIsFormOpen] = useState(false);

  // بيانات النموذج
  const [projectName, setProjectName] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [projectLocation, setProjectLocation] = useState("");
  const getDefaultStatus = () =>
    getSettings().projectStatuses
      .split(",")
      .map((status) => status.trim())
      .find(Boolean) ?? "جاري التنفيذ";
  const [projectStatus, setProjectStatus] =
    useState(getDefaultStatus);

  // المشروع الجاري تعديله
  const [editingProjectId, setEditingProjectId] =
    useState<number | null>(null);

  // إعادة ضبط النموذج
  function resetForm() {
    setProjectName("");
    setCustomerId("");
    setProjectLocation("");
    setProjectStatus(getDefaultStatus());
    setEditingProjectId(null);
  }

  // فتح نموذج إضافة مشروع
  function openAddForm() {
    resetForm();
    setIsFormOpen(true);
  }

  // فتح نموذج تعديل مشروع
  function openEditForm(project: Project) {
    setEditingProjectId(project.id);
    setProjectName(project.name);
    setCustomerId(String(project.customerId));
    setProjectLocation(project.location);
    setProjectStatus(project.status);
    setIsFormOpen(true);
  }

  // إغلاق النموذج
  function closeForm() {
    resetForm();
    setIsFormOpen(false);
  }

  return {
    isFormOpen,
    isEditing: editingProjectId !== null,
    editingProjectId,

    projectName,
    customerId,
    projectLocation,
    projectStatus,

    setProjectName,
    setCustomerId,
    setProjectLocation,
    setProjectStatus,

    openAddForm,
    openEditForm,
    closeForm,
    resetForm,
  };
}
