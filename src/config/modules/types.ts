export interface ModuleMenuItem {
  label: string;
  icon: string;
  to: string;
  permission?: string;
  children?: ModuleMenuItem[];
}

export interface ModuleConfig {
  key: string;
  title: string;
  description: string;
  icon: string;
  basePath: string;
  sidebar: ModuleMenuItem[];

  loadSidebar?: () => Promise<ModuleMenuItem[]>;
  // permission?: string;
}
