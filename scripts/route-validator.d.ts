import type { Plugin } from 'vite';

export interface RouteValidationIssue {
  type:
    | 'ANCESTOR_DUPLICATE_NAME'
    | 'DUPLICATE_NAME'
    | 'INVALID_META_SPREAD'
    | 'MISSING_COMPONENT_FILE'
    | 'EMPTY_ROUTE'
    | 'VUE_ROUTER_ERROR';
  message: string;
  locations?: string[];
}

export function validateProjectRoutes(rootDir: string): {
  issues: RouteValidationIssue[];
  routeCount: number;
};

export function formatRouteIssues(issues: RouteValidationIssue[]): string;

export function routeValidatorPlugin(): Plugin;
