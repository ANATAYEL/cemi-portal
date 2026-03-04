import { cookies } from "next/headers";

const COOKIE = "cemi_admin";

export function isAdmin() {
  return cookies().get(COOKIE)?.value === "1";
}

export function setAdminCookie() {
  cookies().set(COOKIE, "1", { httpOnly: true, sameSite: "lax", path: "/" });
}

export function clearAdminCookie() {
  cookies().set(COOKIE, "0", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
}

export function checkPassword(pw: string) {
  const expected = process.env.ADMIN_PASSWORD || "";
  return expected.length > 0 && pw === expected;
}
