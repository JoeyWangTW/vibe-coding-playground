export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  thumbnail?: string;
  color: string;
  path: string;
}

export interface ProjectsData {
  [key: string]: Project;
}