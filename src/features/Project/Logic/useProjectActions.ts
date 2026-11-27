
import type { Dispatch, SetStateAction } from "react";
import type { Project } from "./project.types";

type UseProjectActionsProps = {
  setProjects: Dispatch<SetStateAction<Project[]>>;
};

export function useProjectActions({
  setProjects,
}: UseProjectActionsProps) {

  // إضافة مشروع
  function addProject(
    name: string,
    customerId: string,
    location: string,
    status: string
  ) {
    if (!name.trim() || !customerId || !location.trim()) {
      alert("من فضلك أكمل جميع بيانات المشروع");
      return false;
    }

    const newProject: Project = {
      id: Date.now(),
      name: name.trim(),
      customerId: Number(customerId),
      location: location.trim(),
      status,
    };

    setProjects((currentProjects) => [
      ...currentProjects,
      newProject,
    ]);

    return true;
  }

  // تعديل مشروع
  function updateProject(
    id: number,
    name: string,
    customerId: string,
    location: string,
    status: string
  ) {
    if (!name.trim() || !customerId || !location.trim()) {
      alert("من فضلك أكمل جميع بيانات المشروع");
      return false;
    }

    setProjects((currentProjects) =>
      currentProjects.map((project) =>
        project.id === id
          ? {
              ...project,
              name: name.trim(),
              customerId: Number(customerId),
              location: location.trim(),
              status,
            }
          : project
      )
    );

    return true;
  }

  // حذف مشروع
 function deleteProject(id: number) {
  setProjects((currentProjects) =>
    currentProjects.filter((project) => project.id !== id)
  );
}

  return {
    addProject,
    updateProject,
    deleteProject,
  };
}
