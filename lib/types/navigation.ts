export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  match?: "exact" | "prefix";
  requiresAuth?: boolean;
}
