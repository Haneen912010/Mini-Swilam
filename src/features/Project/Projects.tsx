
import { useState } from "react";

import styles from "./Projects.module.css";

import type { ProjectsProps } from "./Logic/project.props";
import type { Project } from "./Logic/project.types";

import { useProjectActions } from "./Logic/useProjectActions";
import { useProjectForm } from "./Logic/useProjectForm";

import ProjectsTable from "./Components/ProjectsTable";
import ProjectForm from "./Components/ProjectForm";
import ProjectDetails from "./Components/ProjectDetails";
import { useLanguage } from "../../pages/dashboard/Logic/language-context";
import ConfirmDialog from "../../components/common/ConfirmDialog";

function Projects({ customers, projects, setProjects }: ProjectsProps) {
  const { t } = useLanguage();
  // عمليات المشاريع
  const {
    addProject,
    updateProject,
    deleteProject,
  } = useProjectActions({ setProjects });

  // إدارة نموذج المشروع
  const {
    isFormOpen,
    projectName,
    customerId,
    projectLocation,
    projectStatus,
    editingProjectId,
    isEditing,
    setProjectName,
    setCustomerId,
    setProjectLocation,
    setProjectStatus,
    openAddForm,
    openEditForm,
    closeForm,
  } = useProjectForm();

  // المشروع المعروض
  const [viewingProject, setViewingProject] =
    useState<Project | null>(null);
const [projectToDelete, setProjectToDelete] =
  useState<number | null>(null);
  // حفظ المشروع
  function handleSaveProject() {
    if (editingProjectId !== null) {
      const isUpdated = updateProject(
        editingProjectId,
        projectName,
        customerId,
        projectLocation,
        projectStatus
      );

      if (!isUpdated) return;
    } else {
      const isAdded = addProject(
        projectName,
        customerId,
        projectLocation,
        projectStatus
      );

      if (!isAdded) return;
    }

    closeForm();
  }

  function handleConfirmDelete() {
  if (projectToDelete === null) return;

  deleteProject(projectToDelete);
  setProjectToDelete(null);
}
  return (
    <section className={styles.projects}>
      <div className={styles.pageHeading}>
        <div>
          <h1>{t("manageProjects")}</h1>
          <p>{t("manageProjectsDesc")}</p>
        </div>

        <button type="button" onClick={openAddForm}>
          + {t("addProject")}
        </button>
      </div>

      <ProjectsTable
        customers={customers}
        projects={projects}
        onView={setViewingProject}
        onEdit={openEditForm}
        onDelete={setProjectToDelete}
      />

      <ProjectForm
        isOpen={isFormOpen}
        isEditing={isEditing}
        projectName={projectName}
        customerId={customerId}
        projectLocation={projectLocation}
        projectStatus={projectStatus}
        customers={customers}
        onNameChange={setProjectName}
        onCustomerChange={setCustomerId}
        onLocationChange={setProjectLocation}
        onStatusChange={setProjectStatus}
        onSubmit={handleSaveProject}
        onClose={closeForm}
      />

      <ProjectDetails
        project={viewingProject}
        customers={customers}
        onClose={() => setViewingProject(null)}
      />
      <ConfirmDialog
  isOpen={projectToDelete !== null}
  title="تأكيد الحذف"
  message="هل أنتِ متأكدة من حذف هذا المشروع؟"
  onConfirm={handleConfirmDelete}
  onCancel={() => setProjectToDelete(null)}
/>
    </section>
  );
}

export default Projects;
