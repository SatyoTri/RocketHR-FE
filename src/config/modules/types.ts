import { Component } from 'vue';

export interface ModuleMenuItem {
  label: string;
  icon: Component;
  to: string;
  permission?: string;
  children?: ModuleMenuItem[];
}

export interface ModuleConfig {
  key: string;
  title: string;
  description: string;
  icon: Component;
  basePath: string;
  sidebar: ModuleMenuItem[];

  loadSidebar?: () => Promise<ModuleMenuItem[]>;
  // permission?: string;
}
