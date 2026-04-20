import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { loginAdminAction } from "@/app/[locale]/admin/actions";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { isAdminAuthenticated, isAdminPasswordConfigured } from "@/lib/admin-auth";
import { getAdminDashboardData } from "@/lib/admin-content";
import { isLocale, type Locale } from "@/lib/i18n";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const adminCopy: Record<
  Locale,
  {
    title: string;
    intro: string;
    setupTitle: string;
    setupBody: string;
    loginTitle: string;
    loginBody: string;
    passwordLabel: string;
    signIn: string;
  }
> = {
  ko: {
    title: "사이트 관리자",
    intro: "사이트 문구, 사진, 구성원, 동문, 소식, 갤러리를 직접 관리할 수 있는 내부 화면입니다.",
    setupTitle: "관리자 비밀번호 설정 필요",
    setupBody: "`.env.local` 파일에 `ADMIN_PASSWORD=원하는비밀번호`를 추가한 뒤 개발 서버를 다시 시작하면 관리자 기능을 사용할 수 있습니다.",
    loginTitle: "관리자 로그인",
    loginBody: "파일 기반 콘텐츠를 직접 수정하므로, 로그인 후 변경 사항은 즉시 `content/*`와 `public/uploads/*`에 저장됩니다.",
    passwordLabel: "비밀번호",
    signIn: "로그인",
  },
  en: {
    title: "Site Admin",
    intro: "This is the internal admin screen for editing site copy, images, people, alumni, updates, and gallery items.",
    setupTitle: "Admin password required",
    setupBody: "Add `ADMIN_PASSWORD=your-password` to `.env.local`, then restart the dev server to enable the admin tools.",
    loginTitle: "Admin Sign In",
    loginBody: "This screen writes directly to the file-based content source, so changes are saved straight into `content/*` and `public/uploads/*` after sign-in.",
    passwordLabel: "Password",
    signIn: "Sign In",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const copy = adminCopy[locale];
  return {
    title: copy.title,
    description: copy.intro,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function AdminPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ status?: string; pubFilter?: string }>;
}) {
  const [{ locale }, resolvedSearchParams] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) {
    notFound();
  }

  const copy = adminCopy[locale];
  const configured = isAdminPasswordConfigured();
  const authenticated = configured ? await isAdminAuthenticated() : false;
  const authStatus =
    resolvedSearchParams.status === "login-failed"
      ? {
          tone: "error",
          message: locale === "ko" ? "비밀번호가 올바르지 않습니다." : "The password did not match.",
        }
      : resolvedSearchParams.status === "logout-success"
        ? {
            tone: "success",
            message: locale === "ko" ? "관리자 세션이 종료되었습니다." : "Signed out of the admin session.",
          }
        : resolvedSearchParams.status === "auth-required"
          ? {
              tone: "error",
              message: locale === "ko" ? "먼저 관리자 로그인이 필요합니다." : "Please sign in first.",
            }
          : null;

  if (!configured || !authenticated) {
    return (
      <div className="site-container section-space">
        <div className="admin-panel">
          <div className="admin-panel-inner">
            <span className="eyebrow">{copy.title}</span>
            <h1 className="page-display mt-4">{copy.title}</h1>
            <p className="body-copy mt-4 max-w-3xl text-[color:var(--color-body)]">{copy.intro}</p>
          </div>
        </div>

        {!configured ? (
          <div className="admin-panel mt-6">
            <div className="admin-panel-inner">
              <h2 className="subsection-title">{copy.setupTitle}</h2>
              <p className="body-copy mt-4 max-w-3xl text-[color:var(--color-body)]">{copy.setupBody}</p>
            </div>
          </div>
        ) : (
          <div className="admin-panel mt-6">
            <div className="admin-panel-inner">
              <h2 className="subsection-title">{copy.loginTitle}</h2>
              <p className="body-copy mt-4 max-w-3xl text-[color:var(--color-body)]">{copy.loginBody}</p>
              <form action={loginAdminAction} className="admin-stack mt-6 max-w-xl">
                <input name="locale" type="hidden" value={locale} />
                <label className="admin-field">
                  <span className="admin-label">{copy.passwordLabel}</span>
                  <input className="admin-input" name="password" type="password" />
                </label>
                {authStatus ? (
                  <div className="admin-banner" data-tone={authStatus.tone}>
                    <p className="body-copy-sm m-0">{authStatus.message}</p>
                  </div>
                ) : null}
                <div className="admin-actions">
                  <button className="button-primary focus-ring" type="submit">
                    {copy.signIn}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  const data = await getAdminDashboardData();
  const publicationFilter = resolvedSearchParams.pubFilter === "featured" ? "featured" : "all";

  return (
    <AdminDashboard
      data={data}
      locale={locale}
      publicationFilter={publicationFilter}
      status={resolvedSearchParams.status ?? null}
    />
  );
}
