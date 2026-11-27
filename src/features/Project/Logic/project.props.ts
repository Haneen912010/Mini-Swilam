
import type { Customer } from "../../customers/logic/customer.types";
import type { Project } from "./project.types";
import type { Dispatch, SetStateAction } from "react";

export type ProjectsProps = {
  customers: Customer[];
  projects: Project[];
  setProjects: Dispatch<SetStateAction<Project[]>>;
};
