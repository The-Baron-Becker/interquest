export const APP_NAME = "Factory App";
export const APP_DESCRIPTION = "Built with the Factory standardized stack";

export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  dashboard: "/dashboard",
  settings: "/settings",
  api: {
    health: "/api/health",
  },
} as const;
