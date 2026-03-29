export const siteConfig = {
  name: "Factory App",
  description: "Built with the Factory standardized stack",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  links: {
    github: "https://github.com/The-Baron-Becker",
  },
} as const;
