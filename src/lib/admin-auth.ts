import { timingSafeEqual, createHash } from "node:crypto";

import { cookies } from "next/headers";

const ADMIN_COOKIE_NAME = "mgl_admin_session";
const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 12;

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

function createSessionValue(password: string) {
  return createHash("sha256").update(`mgl-admin:${password}`).digest("hex");
}

function secureEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

export function isAdminPasswordConfigured() {
  return getAdminPassword().length > 0;
}

export function matchesAdminPassword(input: string) {
  const password = getAdminPassword();
  if (!password) {
    return false;
  }

  return secureEqual(input.trim(), password);
}

export async function isAdminAuthenticated() {
  const password = getAdminPassword();
  if (!password) {
    return false;
  }

  const cookieStore = await cookies();
  const sessionValue = cookieStore.get(ADMIN_COOKIE_NAME)?.value ?? "";
  return secureEqual(sessionValue, createSessionValue(password));
}

export async function createAdminSession() {
  const password = getAdminPassword();
  if (!password) {
    return;
  }

  const cookieStore = await cookies();
  cookieStore.set({
    name: ADMIN_COOKIE_NAME,
    value: createSessionValue(password),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_COOKIE_MAX_AGE,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}
