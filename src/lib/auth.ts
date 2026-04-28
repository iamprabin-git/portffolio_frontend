import { cookies } from "next/headers";

export const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin@1234";
export const ADMIN_COOKIE_NAME = "portfolio_admin_session";
export const ADMIN_COOKIE_VALUE = "authenticated";

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE_NAME)?.value === ADMIN_COOKIE_VALUE;
}
