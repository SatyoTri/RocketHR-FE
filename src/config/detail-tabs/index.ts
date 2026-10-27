export type { DetailTabsConfig } from './types';

import type { DetailTabsConfig } from './types';
import { employeeDetailTabs } from './employee-detail.tabs';
import { employmentDetailTabs } from './employement-detail.tab';

/**
 * Registry of all detail tab configs.
 * Add new module tab configs here as they are created.
 */
const DETAIL_TABS_REGISTRY: DetailTabsConfig[] = [
  employeeDetailTabs,
  employmentDetailTabs,
  // Add more here:
  // assetDetailTabs,
  // payrollDetailTabs,
];

/**
 * Look up a detail tabs config by key.
 */
export function getDetailTabsConfig(key: string): DetailTabsConfig | undefined {
  return DETAIL_TABS_REGISTRY.find((c) => c.key === key);
}
