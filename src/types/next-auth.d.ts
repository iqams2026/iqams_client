import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    apiAccessToken: string;
    user: {
      id: string;
      role: string;
    } & DefaultSession["user"];
  }

  interface User {
    apiAccessToken: string;
    role: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    apiAccessToken: string;
    id: string;
    role: string;
  }
}
