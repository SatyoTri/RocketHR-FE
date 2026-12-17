import type { Component } from 'vue';

export interface TabItem {
  id: string;
  label: string;
  route?: string;
  icon?: string;
  iconComponent?: Component;
  badge?: string | number;
  permission?: string;
}
/**
 * Defines the complete configuration for a detail page with tabs.
 *
 * This is the single source of truth for any entity detail page
 * that uses the tab pattern (Employee, Asset, Payroll, etc.).
 */
export interface DetailTabsConfig {
  /** Unique key to identify this config (e.g. 'employee', 'asset') */
  key: string;

  /** Page title shown in the header */
  title: string;

  /** Fallback route for the back button */
  backRoute: string;

  /** Route name suffixes used to detect create/edit modes */
  routeNames: {
    /** Route name for the detail/view mode (e.g. 'employee-detail') */
    detail: string;
    /** Route name for edit mode (e.g. 'employee-edit') */
    edit?: string;
    /** Route name for cre
     * ate mode (e.g. 'employee-create') */
    create?: string;

    clone?: string;
  };

  /** Tab definitions */
  tabs: TabItem[];

  /**
   * Optional: route names where tabs should be hidden
   * (defaults to hide on create & edit modes)
   */
  hideTabsOnRoutes?: string[];
}
