import { connection } from "next/server";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  createHmac,
  timingSafeEqual,
} from "node:crypto";
import { Suspense } from "react";
import BillingStudio from "./BillingStudio";
import styles from "./billing.module.css";



export const metadata: Metadata = {
  title: "Private Billing Studio | ShootBySwaruu",
  robots: {
    index: false,
    follow: false,
  },
};

const COOKIE_NAME = "sbs_billing_session";
const SESSION_DURATION = 60 * 60 * 8;

function safeCompare(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  return (
    left.length === right.length &&
    timingSafeEqual(left, right)
  );
}

function signSession(expires: string) {
  const secret = process.env.BILLING_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    return null;
  }

  return createHmac("sha256", secret)
    .update(`sbs-billing:${expires}`)
    .digest("hex");
}

 async function isAuthenticated() {
  await connection();

  if (
    !process.env.BILLING_ADMIN_USERNAME ||
    !process.env.BILLING_ADMIN_PASSWORD
  ) {
    return false;
  }

  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;

  if (!token) return false;

  const parts = token.split(".");

  if (parts.length !== 2) return false;

  const [expires, signature] = parts;
  const expiry = Number(expires);

  if (
    !Number.isSafeInteger(expiry) ||
    expiry <= Date.now()
  ) {
    return false;
  }

  const expected = signSession(expires);

  return (
    expected !== null &&
    safeCompare(signature, expected)
  );
}

async function login(formData: FormData) {
  "use server";

  const username = String(
    formData.get("username") ?? ""
  );

  const password = String(
    formData.get("password") ?? ""
  );

  const expectedUser =
    process.env.BILLING_ADMIN_USERNAME;

  const expectedPassword =
    process.env.BILLING_ADMIN_PASSWORD;

  if (
    !expectedUser ||
    !expectedPassword ||
    expectedPassword.length < 5 ||
    !safeCompare(username, expectedUser) ||
    !safeCompare(password, expectedPassword)
  ) {
    redirect("/admin/billing?error=1");
  }

  const expires = String(
    Date.now() + SESSION_DURATION * 1000
  );

  const signature = signSession(expires);

  if (!signature) {
    redirect("/admin/billing?error=1");
  }

  const store = await cookies();

  store.set(
    COOKIE_NAME,
    `${expires}.${signature}`,
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/admin/billing",
      maxAge: SESSION_DURATION,
    }
  );

  redirect("/admin/billing");
}

async function logout() {
  "use server";

  const store = await cookies();

  store.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin/billing",
    maxAge: 0,
  });

  redirect("/admin/billing");
}

async function BillingPageContent({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
  }>;
}) {

  const authenticated = await isAuthenticated();
  const params = await searchParams;

  if (!authenticated) {
    return (
      <main className={styles.loginPage}>
        <section className={styles.loginCard}>
          <div className={styles.brand}>
            SHOOTBY<span>SWARUU</span>
          </div>

          <p className={styles.eyebrow}>
            PRIVATE BILLING STUDIO
          </p>

          <h1>Admin access</h1>

          <p className={styles.muted}>
            Sign in to create invoices and quotations.
          </p>

          <form action={login} className={styles.loginForm}>
            <label>
              Username
              <input
                name="username"
                type="text"
                autoComplete="username"
                required
              />
            </label>

            <label>
              Password
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </label>

            {params.error && (
              <p role="alert" className={styles.error}>
                Invalid credentials or missing server configuration.
              </p>
            )}

            <button
              type="submit"
              className={styles.primary}
            >
              Sign in
            </button>
          </form>

          <p className={styles.loginFooter}>
            Authorized personnel only.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.dashboard}>
      <header className={styles.topbar}>
        <div>
          <div className={styles.brand}>
            SHOOTBY<span>SWARUU</span>
          </div>

          <p className={styles.eyebrow}>
            PRIVATE BILLING STUDIO
          </p>
        </div>

        <form action={logout}>
          <button className={styles.secondary}>
            Sign out
          </button>
        </form>
      </header>

      <BillingStudio />
    </main>
  );
}
export default function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{
    error?: string;
  }>;
}) {
  return (
    <Suspense fallback={<div>Loading billing studio...</div>}>
      <BillingPageContent searchParams={searchParams} />
    </Suspense>
  );
}