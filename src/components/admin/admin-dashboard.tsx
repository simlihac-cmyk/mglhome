/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

import {
  deleteAlumniAction,
  deleteGalleryItemAction,
  deleteMemberAction,
  deleteNewsAction,
  graduateMemberAction,
  logoutAdminAction,
  saveAlumniAction,
  saveGalleryItemAction,
  saveHomeCopyAction,
  saveMemberAction,
  saveNewsAction,
  savePiAction,
  savePublicationsAction,
  saveSiteSettingsAction,
} from "@/app/[locale]/admin/actions";
import { type AdminDashboardData, stringifyMultilineList } from "@/lib/admin-content";
import type { Locale } from "@/lib/i18n";

type AdminDashboardProps = {
  locale: Locale;
  data: AdminDashboardData;
  publicationFilter: "all" | "featured";
  status?: string | null;
};

type AdminCopy = {
  title: string;
  intro: string;
  writeNote: string;
  openSite: string;
  signOut: string;
  viewSite: string;
  save: string;
  add: string;
  delete: string;
  moveToAlumni: string;
  upload: string;
  currentPath: string;
  groupedActions: string;
  graduationYear: string;
  alumniGroup: string;
  newsBody: string;
  emptyNewsBody: string;
  photoHint: string;
  imageHint: string;
  membersSection: string;
  membersDesc: string;
  addMember: string;
  alumniSection: string;
  alumniDesc: string;
  addAlumni: string;
  siteSection: string;
  siteDesc: string;
  homeSection: string;
  homeDesc: string;
  piSection: string;
  piDesc: string;
  updatesSection: string;
  updatesDesc: string;
  addUpdate: string;
  gallerySection: string;
  galleryDesc: string;
  addGallery: string;
  publicationsSection: string;
  publicationsDesc: string;
  publicationsHelp: string;
  publicationsBibtexLabel: string;
  publicationsUploadBib: string;
  publicationsPreview: string;
  publicationsCount: string;
  publicationsFeaturedCount: string;
  publicationsTopicCount: string;
  publicationsYearRange: string;
  publicationsMetadataBuilder: string;
  publicationsSelectedLabel: string;
  publicationsTopicsLabel: string;
  publicationsTopicsHint: string;
  publicationsFigureLabel: string;
  publicationsFigureHint: string;
  publicationsPreviewAll: string;
  publicationsFilterAll: string;
  publicationsFilterFeatured: string;
  publicationsSuggestions: string;
  publicationsNoMatches: string;
  publicationsUntitledYear: string;
  adminLinkLabel: string;
};

const adminCopy: Record<Locale, AdminCopy> = {
  ko: {
    title: "사이트 관리자",
    intro: "홈 카피, 구성원, 동문, 소식, 갤러리를 한 곳에서 수정할 수 있습니다.",
    writeNote: "이 화면은 `content/*`와 `public/uploads/*`를 직접 수정합니다. 로컬 또는 쓰기 가능한 서버 환경에서 사용하세요.",
    openSite: "공개 사이트 열기",
    signOut: "로그아웃",
    viewSite: "공개 페이지 보기",
    save: "저장",
    add: "추가",
    delete: "삭제",
    moveToAlumni: "졸업생으로 이동",
    upload: "새 파일 업로드",
    currentPath: "현재 경로",
    groupedActions: "외부 링크는 줄바꿈으로 하나씩 입력하세요.",
    graduationYear: "졸업 연도 / 메모",
    alumniGroup: "이동할 동문 그룹",
    newsBody: "본문",
    emptyNewsBody: "본문은 Markdown 형식으로 입력할 수 있습니다.",
    photoHint: "이미 새 파일을 올리면 아래 경로보다 우선 적용됩니다.",
    imageHint: "갤러리 이미지는 새 업로드 또는 기존 경로 입력 중 하나만 사용해도 됩니다.",
    membersSection: "현재 구성원",
    membersDesc: "구성원 추가, 수정, 삭제와 졸업 처리까지 한 번에 관리합니다.",
    addMember: "새 구성원 추가",
    alumniSection: "동문",
    alumniDesc: "동문 항목을 직접 수정하거나 새로 추가할 수 있습니다.",
    addAlumni: "새 동문 추가",
    siteSection: "사이트 기본 정보",
    siteDesc: "헤더, 푸터, 연락처, 외부 링크에 공통으로 쓰이는 정보를 수정합니다.",
    homeSection: "홈페이지 문구",
    homeDesc: "홈 첫 화면과 주요 섹션 제목을 다듬을 수 있습니다.",
    piSection: "PI 정보",
    piDesc: "대표 소개 문구와 프로필 링크, 사진을 관리합니다.",
    updatesSection: "소식",
    updatesDesc: "한글/영문 소식 본문을 같은 슬러그로 함께 관리합니다.",
    addUpdate: "새 소식 추가",
    gallerySection: "갤러리",
    galleryDesc: "행사 사진과 캡션을 관리합니다.",
    addGallery: "새 갤러리 항목 추가",
    publicationsSection: "논문",
    publicationsDesc: "BibTeX 원문과 논문별 선정 여부, 주제 태그, figure 경로를 관리합니다.",
    publicationsHelp: "`publications.bib` 전체 원문입니다. 새 `.bib` 파일을 올리면 아래 텍스트보다 우선 적용됩니다.",
    publicationsBibtexLabel: "BibTeX 원문",
    publicationsUploadBib: "새 BibTeX 파일 업로드",
    publicationsPreview: "파싱 미리보기",
    publicationsCount: "논문 수",
    publicationsFeaturedCount: "선정 논문",
    publicationsTopicCount: "주제 태그",
    publicationsYearRange: "연도 범위",
    publicationsMetadataBuilder: "선정 논문 / 주제 태그 / 그림 설정",
    publicationsSelectedLabel: "선정 논문",
    publicationsTopicsLabel: "주제 태그",
    publicationsTopicsHint: "쉼표로 구분합니다. 예: rna-mediated-regulation, salmonella",
    publicationsFigureLabel: "Figure 경로",
    publicationsFigureHint: "선정 논문 카드에 쓸 이미지 또는 placeholder 경로",
    publicationsPreviewAll: "전체 논문 목록은 공개 논문 페이지에서 확인할 수 있습니다.",
    publicationsFilterAll: "전체 보기",
    publicationsFilterFeatured: "선정만 보기",
    publicationsSuggestions: "추천 주제 태그",
    publicationsNoMatches: "현재 필터에 맞는 논문이 없습니다.",
    publicationsUntitledYear: "연도 미상",
    adminLinkLabel: "Admin",
  },
  en: {
    title: "Site Admin",
    intro: "Manage homepage copy, people, alumni, updates, and gallery items from one place.",
    writeNote: "This screen writes directly to `content/*` and `public/uploads/*`. Use it in local or writable self-hosted environments.",
    openSite: "Open Public Site",
    signOut: "Sign Out",
    viewSite: "View Public Pages",
    save: "Save",
    add: "Add",
    delete: "Delete",
    moveToAlumni: "Move to Alumni",
    upload: "Upload New File",
    currentPath: "Current path",
    groupedActions: "Enter one external link per line.",
    graduationYear: "Graduation year / note",
    alumniGroup: "Target alumni group",
    newsBody: "Body",
    emptyNewsBody: "The body field accepts Markdown.",
    photoHint: "If you upload a new file, it overrides the existing path below.",
    imageHint: "For gallery items, you can either upload a new image or point to an existing path.",
    membersSection: "Current Members",
    membersDesc: "Add, edit, delete, and graduate current lab members.",
    addMember: "Add New Member",
    alumniSection: "Alumni",
    alumniDesc: "Edit alumni records directly or add new ones.",
    addAlumni: "Add Alumni Entry",
    siteSection: "Site Basics",
    siteDesc: "Update shared information used in the header, footer, contact block, and external links.",
    homeSection: "Homepage Copy",
    homeDesc: "Adjust the homepage intro and section labels.",
    piSection: "PI Profile",
    piDesc: "Manage the PI summary, links, and portrait.",
    updatesSection: "Updates",
    updatesDesc: "Manage Korean and English update posts together under the same slug.",
    addUpdate: "Add Update",
    gallerySection: "Gallery",
    galleryDesc: "Manage event images and captions.",
    addGallery: "Add Gallery Item",
    publicationsSection: "Publications",
    publicationsDesc: "Manage the raw BibTeX archive together with per-publication featured, topic, and figure settings.",
    publicationsHelp: "This is the full `publications.bib` source. If you upload a new `.bib` file, it overrides the textarea contents.",
    publicationsBibtexLabel: "BibTeX Source",
    publicationsUploadBib: "Upload New BibTeX File",
    publicationsPreview: "Parse Preview",
    publicationsCount: "Publications",
    publicationsFeaturedCount: "Featured",
    publicationsTopicCount: "Topic Tags",
    publicationsYearRange: "Year Range",
    publicationsMetadataBuilder: "Featured / topic / figure settings",
    publicationsSelectedLabel: "Featured",
    publicationsTopicsLabel: "Topics",
    publicationsTopicsHint: "Separate topics with commas, for example: rna-mediated-regulation, salmonella",
    publicationsFigureLabel: "Figure path",
    publicationsFigureHint: "Image or placeholder path used in the featured publication card",
    publicationsPreviewAll: "Use the public publications page to browse the full archive.",
    publicationsFilterAll: "Show All",
    publicationsFilterFeatured: "Featured Only",
    publicationsSuggestions: "Suggested Topic Tags",
    publicationsNoMatches: "No publications match the current filter.",
    publicationsUntitledYear: "Year Unknown",
    adminLinkLabel: "Admin",
  },
};

const statusMessages: Record<string, Record<Locale, string>> = {
  "login-success": { ko: "관리자 세션이 시작되었습니다.", en: "Admin session started." },
  "login-failed": { ko: "비밀번호가 올바르지 않습니다.", en: "The password did not match." },
  "logout-success": { ko: "관리자 세션이 종료되었습니다.", en: "Signed out of the admin session." },
  "auth-required": { ko: "계속하려면 먼저 로그인해 주세요.", en: "Please sign in before continuing." },
  "password-not-configured": {
    ko: "먼저 `.env.local`에 `ADMIN_PASSWORD`를 설정해야 합니다.",
    en: "Set `ADMIN_PASSWORD` in `.env.local` before using the admin page.",
  },
  "site-saved": { ko: "사이트 기본 정보를 저장했습니다.", en: "Site settings saved." },
  "home-saved": { ko: "홈페이지 문구를 저장했습니다.", en: "Homepage copy saved." },
  "pi-saved": { ko: "PI 정보를 저장했습니다.", en: "PI profile saved." },
  "member-added": { ko: "새 구성원을 추가했습니다.", en: "New member added." },
  "member-saved": { ko: "구성원 정보를 저장했습니다.", en: "Member changes saved." },
  "member-deleted": { ko: "구성원 항목을 삭제했습니다.", en: "Member entry deleted." },
  "member-graduated": {
    ko: "구성원을 현재 멤버 목록에서 제거하고 동문으로 옮겼습니다.",
    en: "The member was moved from current members to alumni.",
  },
  "member-id-required": { ko: "구성원 ID를 입력해 주세요.", en: "Please provide a member ID." },
  "member-id-duplicate": { ko: "이미 같은 구성원 ID가 있습니다.", en: "That member ID already exists." },
  "member-not-found": { ko: "이동할 구성원을 찾지 못했습니다.", en: "The member could not be found." },
  "alumni-group-required": { ko: "동문 그룹을 선택해 주세요.", en: "Please choose an alumni group." },
  "alumni-added": { ko: "동문 항목을 추가했습니다.", en: "Alumni entry added." },
  "alumni-saved": { ko: "동문 항목을 저장했습니다.", en: "Alumni entry saved." },
  "alumni-deleted": { ko: "동문 항목을 삭제했습니다.", en: "Alumni entry deleted." },
  "news-added": { ko: "새 소식을 추가했습니다.", en: "Update added." },
  "news-saved": { ko: "소식 글을 저장했습니다.", en: "Update saved." },
  "news-deleted": { ko: "소식 글을 삭제했습니다.", en: "Update deleted." },
  "news-slug-required": { ko: "소식 슬러그를 입력해 주세요.", en: "Please provide an update slug." },
  "news-slug-duplicate": { ko: "이미 같은 소식 슬러그가 있습니다.", en: "That update slug already exists." },
  "gallery-added": { ko: "갤러리 항목을 추가했습니다.", en: "Gallery item added." },
  "gallery-saved": { ko: "갤러리 항목을 저장했습니다.", en: "Gallery item saved." },
  "gallery-deleted": { ko: "갤러리 항목을 삭제했습니다.", en: "Gallery item deleted." },
  "gallery-slug-required": { ko: "갤러리 슬러그를 입력해 주세요.", en: "Please provide a gallery slug." },
  "gallery-slug-duplicate": { ko: "이미 같은 갤러리 슬러그가 있습니다.", en: "That gallery slug already exists." },
  "publications-saved": { ko: "논문 BibTeX와 메타데이터를 저장했습니다.", en: "Publication BibTeX and metadata saved." },
  "publications-empty": { ko: "BibTeX에서 논문 엔트리를 찾지 못했습니다.", en: "No BibTeX entries were found." },
  "publications-duplicate-key": { ko: "중복된 BibTeX key가 있습니다.", en: "A duplicate BibTeX key was found." },
  "publications-featured-invalid": { ko: "featured 메타데이터 JSON 형식이 올바르지 않습니다.", en: "The featured metadata JSON is invalid." },
  "publications-metadata-key-missing": {
    ko: "featured 메타데이터가 존재하지 않는 BibTeX key를 참조하고 있습니다.",
    en: "The featured metadata references a BibTeX key that does not exist.",
  },
  "publications-invalid": { ko: "논문 데이터를 저장하지 못했습니다. 원문 형식을 확인해 주세요.", en: "Could not save publication data. Please check the source format." },
};

const newsCategories = ["paper", "award", "seminar", "conference", "lab life", "notice"] as const;

function getStatusTone(status?: string | null) {
  if (!status) return "neutral";
  if (status.includes("failed") || status.includes("required") || status.includes("duplicate") || status.includes("not-found")) {
    return "error";
  }
  if (status.includes("password-not-configured")) {
    return "warning";
  }
  return "success";
}

function getStatusMessage(locale: Locale, status?: string | null) {
  if (!status) return null;
  return statusMessages[status]?.[locale] ?? null;
}

function AdminSection({
  id,
  title,
  description,
  defaultOpen = false,
  children,
}: {
  id: string;
  title: string;
  description: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details id={id} className="admin-panel admin-details" open={defaultOpen}>
      <summary className="admin-summary">
        <div>
          <h2 className="subsection-title">{title}</h2>
          <p className="body-copy-sm mt-2 text-[color:var(--color-muted-ink)]">{description}</p>
        </div>
      </summary>
      <div className="admin-panel-inner border-t border-[color:var(--color-border)]">{children}</div>
    </details>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="admin-field">
      <span className="admin-label">{label}</span>
      {hint ? <span className="admin-hint">{hint}</span> : null}
      {children}
    </label>
  );
}

function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="admin-checkbox">
      <input defaultChecked={defaultChecked} name={name} type="checkbox" />
      <span>{label}</span>
    </label>
  );
}

function groupPublicationsByYear(
  items: AdminDashboardProps["data"]["publications"]["editorItems"],
  fallbackLabel: string,
) {
  const groups = new Map<string, typeof items>();

  for (const item of items) {
    const key = item.year > 0 ? String(item.year) : fallbackLabel;
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }

  return [...groups.entries()]
    .sort(([left], [right]) => {
      const leftYear = Number.parseInt(left, 10);
      const rightYear = Number.parseInt(right, 10);
      if (Number.isNaN(leftYear) && Number.isNaN(rightYear)) return 0;
      if (Number.isNaN(leftYear)) return 1;
      if (Number.isNaN(rightYear)) return -1;
      return rightYear - leftYear;
    })
    .map(([yearLabel, entries]) => ({
      yearLabel,
      entries,
    }));
}

export function AdminDashboard({ locale, data, publicationFilter, status }: AdminDashboardProps) {
  const copy = adminCopy[locale];
  const statusMessage = getStatusMessage(locale, status);
  const firstAlumniGroupId = data.alumniGroups[0]?.id ?? "";
  const filteredPublicationItems =
    publicationFilter === "featured"
      ? data.publications.editorItems.filter((entry) => entry.featured)
      : data.publications.editorItems;
  const publicationGroups = groupPublicationsByYear(filteredPublicationItems, copy.publicationsUntitledYear);

  return (
    <div className="site-container section-space">
      <div className="admin-panel">
        <div className="admin-panel-inner">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <span className="eyebrow">{copy.title}</span>
              <h1 className="page-display mt-4">{copy.title}</h1>
              <p className="body-copy mt-4 max-w-3xl text-[color:var(--color-body)]">{copy.intro}</p>
              <p className="body-copy-sm mt-3 text-[color:var(--color-muted-ink)]">{copy.writeNote}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link className="button-secondary focus-ring" href={`/${locale}`} target="_blank">
                {copy.openSite}
              </Link>
              <form action={logoutAdminAction}>
                <input name="locale" type="hidden" value={locale} />
                <button className="button-primary focus-ring" type="submit">
                  {copy.signOut}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {statusMessage ? (
        <div className="admin-banner" data-tone={getStatusTone(status)}>
          <p className="body-copy-sm m-0">{statusMessage}</p>
        </div>
      ) : null}

      <div className="admin-stack">
        <AdminSection defaultOpen description={copy.siteDesc} id="site" title={copy.siteSection}>
          <form action={saveSiteSettingsAction} className="admin-stack" encType="multipart/form-data">
            <input name="locale" type="hidden" value={locale} />
            <div className="admin-grid admin-grid-2">
              <Field label="Short name">
                <input className="admin-input" defaultValue={data.siteConfig.lab.shortName} name="shortName" />
              </Field>
              <Field label="Site URL">
                <input className="admin-input" defaultValue={data.siteConfig.lab.siteUrl} name="siteUrl" />
              </Field>
              <Field label="Lab name (KO)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.name.ko} name="labNameKo" />
              </Field>
              <Field label="Lab name (EN)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.name.en} name="labNameEn" />
              </Field>
              <Field label="Tagline (KO)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.tagline.ko} name="taglineKo" />
              </Field>
              <Field label="Tagline (EN)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.tagline.en} name="taglineEn" />
              </Field>
              <Field label="Affiliation (KO)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.affiliation.ko} name="affiliationKo" />
              </Field>
              <Field label="Affiliation (EN)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.affiliation.en} name="affiliationEn" />
              </Field>
              <Field label="PI label (KO)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.pi.ko} name="piNameKo" />
              </Field>
              <Field label="PI label (EN)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.pi.en} name="piNameEn" />
              </Field>
            </div>
            <div className="admin-grid admin-grid-2">
              <Field label="Contact email">
                <input className="admin-input" defaultValue={data.siteConfig.lab.contact.email} name="contactEmail" />
              </Field>
              <Field label="Contact phone">
                <input className="admin-input" defaultValue={data.siteConfig.lab.contact.phone} name="contactPhone" />
              </Field>
              <Field label="Fax">
                <input className="admin-input" defaultValue={data.siteConfig.lab.contact.fax} name="contactFax" />
              </Field>
              <Field label="Map URL">
                <input className="admin-input" defaultValue={data.siteConfig.lab.contact.mapUrl} name="mapUrl" />
              </Field>
              <Field label="Address (KO)">
                <textarea className="admin-textarea" defaultValue={data.siteConfig.lab.contact.address.ko} name="addressKo" />
              </Field>
              <Field label="Address (EN)">
                <textarea className="admin-textarea" defaultValue={data.siteConfig.lab.contact.address.en} name="addressEn" />
              </Field>
              <Field label="Building / room (KO)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.contact.building.ko} name="buildingKo" />
              </Field>
              <Field label="Building / room (EN)">
                <input className="admin-input" defaultValue={data.siteConfig.lab.contact.building.en} name="buildingEn" />
              </Field>
            </div>

            <div className="admin-grid admin-grid-2">
              <Field label="Google Scholar">
                <input className="admin-input" defaultValue={data.siteConfig.lab.links.googleScholar} name="googleScholar" />
              </Field>
              <Field label="ORCID">
                <input className="admin-input" defaultValue={data.siteConfig.lab.links.orcid} name="orcid" />
              </Field>
              <Field label="Institutional profile">
                <input className="admin-input" defaultValue={data.siteConfig.lab.links.institutional} name="institutional" />
              </Field>
              <Field label="GitHub">
                <input className="admin-input" defaultValue={data.siteConfig.lab.links.github} name="github" />
              </Field>
              <Field label="YouTube">
                <input className="admin-input" defaultValue={data.siteConfig.lab.links.youtube} name="youtube" />
              </Field>
            </div>

            <div className="admin-actions">
              <button className="button-primary focus-ring" type="submit">
                {copy.save}
              </button>
            </div>
          </form>
        </AdminSection>

        <AdminSection defaultOpen description={copy.homeDesc} id="home" title={copy.homeSection}>
          <form action={saveHomeCopyAction} className="admin-stack">
            <input name="locale" type="hidden" value={locale} />
            <div className="admin-grid admin-grid-2">
              <Field label="Hero eyebrow (KO)">
                <input className="admin-input" defaultValue={data.homeContent.hero.ko.eyebrow} name="heroEyebrowKo" />
              </Field>
              <Field label="Hero eyebrow (EN)">
                <input className="admin-input" defaultValue={data.homeContent.hero.en.eyebrow} name="heroEyebrowEn" />
              </Field>
              <Field label="Hero mission (KO)">
                <textarea className="admin-textarea" defaultValue={data.homeContent.hero.ko.mission} name="heroMissionKo" />
              </Field>
              <Field label="Hero mission (EN)">
                <textarea className="admin-textarea" defaultValue={data.homeContent.hero.en.mission} name="heroMissionEn" />
              </Field>
              <Field label="Supporting text (KO)">
                <textarea
                  className="admin-textarea"
                  defaultValue={data.homeContent.hero.ko.supportingText}
                  name="heroSupportingTextKo"
                />
              </Field>
              <Field label="Supporting text (EN)">
                <textarea
                  className="admin-textarea"
                  defaultValue={data.homeContent.hero.en.supportingText}
                  name="heroSupportingTextEn"
                />
              </Field>
            </div>

            <div className="admin-grid admin-grid-2">
              <Field label="Research highlight title (KO)">
                <input
                  className="admin-input"
                  defaultValue={data.homeContent.home.ko.researchHighlightsTitle}
                  name="researchHighlightsTitleKo"
                />
              </Field>
              <Field label="Research highlight title (EN)">
                <input
                  className="admin-input"
                  defaultValue={data.homeContent.home.en.researchHighlightsTitle}
                  name="researchHighlightsTitleEn"
                />
              </Field>
              <Field label="Featured work title (KO)">
                <input className="admin-input" defaultValue={data.homeContent.home.ko.featuredWorkTitle} name="featuredWorkTitleKo" />
              </Field>
              <Field label="Featured work title (EN)">
                <input className="admin-input" defaultValue={data.homeContent.home.en.featuredWorkTitle} name="featuredWorkTitleEn" />
              </Field>
              <Field label="Updates title (KO)">
                <input className="admin-input" defaultValue={data.homeContent.home.ko.updatesTitle} name="updatesTitleKo" />
              </Field>
              <Field label="Updates title (EN)">
                <input className="admin-input" defaultValue={data.homeContent.home.en.updatesTitle} name="updatesTitleEn" />
              </Field>
              <Field label="Gallery title (KO)">
                <input className="admin-input" defaultValue={data.homeContent.home.ko.galleryTitle} name="galleryTitleKo" />
              </Field>
              <Field label="Gallery title (EN)">
                <input className="admin-input" defaultValue={data.homeContent.home.en.galleryTitle} name="galleryTitleEn" />
              </Field>
              <Field label="Featured note (KO)">
                <textarea className="admin-textarea" defaultValue={data.homeContent.home.ko.featuredNote} name="featuredNoteKo" />
              </Field>
              <Field label="Featured note (EN)">
                <textarea className="admin-textarea" defaultValue={data.homeContent.home.en.featuredNote} name="featuredNoteEn" />
              </Field>
            </div>

            <div className="admin-actions">
              <button className="button-primary focus-ring" type="submit">
                {copy.save}
              </button>
            </div>
          </form>
        </AdminSection>

        <AdminSection defaultOpen description={copy.piDesc} id="pi" title={copy.piSection}>
          <form action={savePiAction} className="admin-stack" encType="multipart/form-data">
            <input name="locale" type="hidden" value={locale} />
            <div className="admin-grid admin-grid-aside">
              <div className="admin-media">
                <img alt="" className="admin-thumb" src={data.pi.portrait} />
                <p className="admin-hint mt-3">
                  {copy.currentPath}: <span className="font-medium text-[color:var(--color-body)]">{data.pi.portrait}</span>
                </p>
              </div>
              <div className="admin-stack">
                <div className="admin-grid admin-grid-2">
                  <Field label="Name (KO)">
                    <input className="admin-input" defaultValue={data.pi.name.ko} name="nameKo" />
                  </Field>
                  <Field label="Name (EN)">
                    <input className="admin-input" defaultValue={data.pi.name.en} name="nameEn" />
                  </Field>
                  <Field label="Title (KO)">
                    <input className="admin-input" defaultValue={data.pi.title.ko} name="titleKo" />
                  </Field>
                  <Field label="Title (EN)">
                    <input className="admin-input" defaultValue={data.pi.title.en} name="titleEn" />
                  </Field>
                  <Field hint={copy.photoHint} label="Portrait path">
                    <input className="admin-input" defaultValue={data.pi.portrait} name="portrait" />
                  </Field>
                  <Field label={copy.upload}>
                    <input className="admin-input admin-file" name="portraitUpload" type="file" />
                  </Field>
                  <Field label="CV URL">
                    <input className="admin-input" defaultValue={data.pi.cvUrl} name="cvUrl" />
                  </Field>
                  <Field label="Google Scholar">
                    <input className="admin-input" defaultValue={data.pi.links.googleScholar} name="googleScholar" />
                  </Field>
                  <Field label="ORCID">
                    <input className="admin-input" defaultValue={data.pi.links.orcid} name="orcid" />
                  </Field>
                  <Field label="Institutional profile">
                    <input className="admin-input" defaultValue={data.pi.links.institutional} name="institutional" />
                  </Field>
                  <Field label="Summary (KO)">
                    <textarea className="admin-textarea" defaultValue={data.pi.summary.ko} name="summaryKo" />
                  </Field>
                  <Field label="Summary (EN)">
                    <textarea className="admin-textarea" defaultValue={data.pi.summary.en} name="summaryEn" />
                  </Field>
                  <Field label="Philosophy / mentorship (KO)">
                    <textarea className="admin-textarea" defaultValue={data.pi.philosophy.ko} name="philosophyKo" />
                  </Field>
                  <Field label="Philosophy / mentorship (EN)">
                    <textarea className="admin-textarea" defaultValue={data.pi.philosophy.en} name="philosophyEn" />
                  </Field>
                </div>
              </div>
            </div>
            <div className="admin-actions">
              <button className="button-primary focus-ring" type="submit">
                {copy.save}
              </button>
            </div>
          </form>
        </AdminSection>

        <AdminSection defaultOpen description={copy.membersDesc} id="members" title={copy.membersSection}>
          <div className="admin-stack">
            {data.members.map((member) => (
              <form key={member.id} action={saveMemberAction} className="admin-subpanel" encType="multipart/form-data">
                <input name="locale" type="hidden" value={locale} />
                <input name="originalId" type="hidden" value={member.id} />
                <div className="admin-grid admin-grid-aside">
                  <div className="admin-media">
                    <img alt="" className="admin-thumb" src={member.photo} />
                    <p className="admin-hint mt-3">
                      {copy.currentPath}: <span className="font-medium text-[color:var(--color-body)]">{member.photo}</span>
                    </p>
                  </div>
                  <div className="admin-stack">
                    <div className="admin-grid admin-grid-2">
                      <Field label="ID / slug">
                        <input className="admin-input" defaultValue={member.id} name="id" />
                      </Field>
                      <Field label="Email">
                        <input className="admin-input" defaultValue={member.email} name="email" />
                      </Field>
                      <Field label="Name (KO)">
                        <input className="admin-input" defaultValue={member.name.ko} name="nameKo" />
                      </Field>
                      <Field label="Name (EN)">
                        <input className="admin-input" defaultValue={member.name.en} name="nameEn" />
                      </Field>
                      <Field label="Role (KO)">
                        <input className="admin-input" defaultValue={member.role.ko} name="roleKo" />
                      </Field>
                      <Field label="Role (EN)">
                        <input className="admin-input" defaultValue={member.role.en} name="roleEn" />
                      </Field>
                      <Field hint={copy.photoHint} label="Photo path">
                        <input className="admin-input" defaultValue={member.photo} name="photo" />
                      </Field>
                      <Field label={copy.upload}>
                        <input className="admin-input admin-file" name="photoUpload" type="file" />
                      </Field>
                      <Field hint={copy.groupedActions} label="Links">
                        <textarea className="admin-textarea" defaultValue={stringifyMultilineList(member.links)} name="links" />
                      </Field>
                      <Field label="Interests (KO)">
                        <textarea className="admin-textarea" defaultValue={member.interests.ko} name="interestsKo" />
                      </Field>
                      <Field label="Interests (EN)">
                        <textarea className="admin-textarea" defaultValue={member.interests.en} name="interestsEn" />
                      </Field>
                    </div>

                    <div className="admin-inline">
                      <Checkbox defaultChecked={member.placeholder} label="Placeholder" name="placeholder" />
                    </div>

                    <div className="admin-grid admin-grid-2">
                      <Field label={copy.alumniGroup}>
                        <select className="admin-select" defaultValue={firstAlumniGroupId} name="alumniGroupId">
                          {data.alumniGroups.map((group) => (
                            <option key={group.id} value={group.id}>
                              {locale === "ko" ? group.label.ko : group.label.en}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label={copy.graduationYear}>
                        <input className="admin-input" name="alumniYear" placeholder={locale === "ko" ? "예: 2026" : "e.g. 2026"} />
                      </Field>
                    </div>

                    <div className="admin-actions">
                      <button className="button-primary focus-ring" type="submit">
                        {copy.save}
                      </button>
                      <button className="button-secondary focus-ring" formAction={graduateMemberAction} type="submit">
                        {copy.moveToAlumni}
                      </button>
                      <button className="admin-button-danger focus-ring" formAction={deleteMemberAction} type="submit">
                        {copy.delete}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            ))}

            <form action={saveMemberAction} className="admin-subpanel" encType="multipart/form-data">
              <input name="locale" type="hidden" value={locale} />
              <input name="originalId" type="hidden" value="" />
              <div className="admin-stack">
                <div>
                  <h3 className="card-title">{copy.addMember}</h3>
                </div>
                <div className="admin-grid admin-grid-2">
                  <Field label="ID / slug">
                    <input className="admin-input" name="id" />
                  </Field>
                  <Field label="Email">
                    <input className="admin-input" name="email" />
                  </Field>
                  <Field label="Name (KO)">
                    <input className="admin-input" name="nameKo" />
                  </Field>
                  <Field label="Name (EN)">
                    <input className="admin-input" name="nameEn" />
                  </Field>
                  <Field label="Role (KO)">
                    <input className="admin-input" name="roleKo" />
                  </Field>
                  <Field label="Role (EN)">
                    <input className="admin-input" name="roleEn" />
                  </Field>
                  <Field label="Photo path">
                    <input className="admin-input" defaultValue="/placeholders/member-placeholder.svg" name="photo" />
                  </Field>
                  <Field label={copy.upload}>
                    <input className="admin-input admin-file" name="photoUpload" type="file" />
                  </Field>
                  <Field hint={copy.groupedActions} label="Links">
                    <textarea className="admin-textarea" name="links" />
                  </Field>
                  <Field label="Interests (KO)">
                    <textarea className="admin-textarea" name="interestsKo" />
                  </Field>
                  <Field label="Interests (EN)">
                    <textarea className="admin-textarea" name="interestsEn" />
                  </Field>
                </div>
                <div className="admin-inline">
                  <Checkbox label="Placeholder" name="placeholder" />
                </div>
                <div className="admin-actions">
                  <button className="button-primary focus-ring" type="submit">
                    {copy.add}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </AdminSection>

        <AdminSection description={copy.alumniDesc} id="alumni" title={copy.alumniSection}>
          <div className="admin-stack">
            {data.alumniGroups.map((group) => (
              <div key={group.id} className="admin-subpanel">
                <div className="mb-4">
                  <h3 className="card-title">{locale === "ko" ? group.label.ko : group.label.en}</h3>
                </div>
                <div className="admin-stack">
                  {group.items.map((item) => (
                    <form key={`${group.id}-${item.index}`} action={saveAlumniAction} className="admin-subpanel admin-subpanel-muted">
                      <input name="locale" type="hidden" value={locale} />
                      <input name="groupId" type="hidden" value={group.id} />
                      <input name="itemIndex" type="hidden" value={String(item.index)} />
                      <div className="admin-grid admin-grid-2">
                        <Field label="Name (KO)">
                          <input className="admin-input" defaultValue={item.name.ko} name="nameKo" />
                        </Field>
                        <Field label="Name (EN)">
                          <input className="admin-input" defaultValue={item.name.en} name="nameEn" />
                        </Field>
                        <Field label="Outcome (KO)">
                          <input className="admin-input" defaultValue={item.outcome.ko} name="outcomeKo" />
                        </Field>
                        <Field label="Outcome (EN)">
                          <input className="admin-input" defaultValue={item.outcome.en} name="outcomeEn" />
                        </Field>
                        <Field label={copy.graduationYear}>
                          <input className="admin-input" defaultValue={item.year} name="year" />
                        </Field>
                      </div>
                      <div className="admin-inline">
                        <Checkbox defaultChecked={item.placeholder} label="Placeholder" name="placeholder" />
                      </div>
                      <div className="admin-actions">
                        <button className="button-primary focus-ring" type="submit">
                          {copy.save}
                        </button>
                        <button className="admin-button-danger focus-ring" formAction={deleteAlumniAction} type="submit">
                          {copy.delete}
                        </button>
                      </div>
                    </form>
                  ))}

                  <form action={saveAlumniAction} className="admin-subpanel admin-subpanel-muted">
                    <input name="locale" type="hidden" value={locale} />
                    <input name="groupId" type="hidden" value={group.id} />
                    <input name="itemIndex" type="hidden" value="" />
                    <div className="mb-4">
                      <h4 className="card-title text-[1rem]">{copy.addAlumni}</h4>
                    </div>
                    <div className="admin-grid admin-grid-2">
                      <Field label="Name (KO)">
                        <input className="admin-input" name="nameKo" />
                      </Field>
                      <Field label="Name (EN)">
                        <input className="admin-input" name="nameEn" />
                      </Field>
                      <Field label="Outcome (KO)">
                        <input className="admin-input" defaultValue={group.label.ko} name="outcomeKo" />
                      </Field>
                      <Field label="Outcome (EN)">
                        <input className="admin-input" defaultValue={group.label.en} name="outcomeEn" />
                      </Field>
                      <Field label={copy.graduationYear}>
                        <input className="admin-input" name="year" />
                      </Field>
                    </div>
                    <div className="admin-inline">
                      <Checkbox label="Placeholder" name="placeholder" />
                    </div>
                    <div className="admin-actions">
                      <button className="button-primary focus-ring" type="submit">
                        {copy.add}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </AdminSection>

        <AdminSection description={copy.publicationsDesc} id="publications" title={copy.publicationsSection}>
          <form action={savePublicationsAction} className="admin-stack" encType="multipart/form-data">
            <input name="locale" type="hidden" value={locale} />

            <div className="grid gap-4 md:grid-cols-4">
              <div className="admin-subpanel admin-subpanel-muted">
                <p className="admin-hint">{copy.publicationsCount}</p>
                <p className="section-title mt-2">{data.publications.count}</p>
              </div>
              <div className="admin-subpanel admin-subpanel-muted">
                <p className="admin-hint">{copy.publicationsFeaturedCount}</p>
                <p className="section-title mt-2">{data.publications.featuredCount}</p>
              </div>
              <div className="admin-subpanel admin-subpanel-muted">
                <p className="admin-hint">{copy.publicationsTopicCount}</p>
                <p className="section-title mt-2">{data.publications.topicCount}</p>
              </div>
              <div className="admin-subpanel admin-subpanel-muted">
                <p className="admin-hint">{copy.publicationsYearRange}</p>
                <p className="section-title mt-2">
                  {data.publications.latestYear && data.publications.earliestYear
                    ? `${data.publications.latestYear}-${data.publications.earliestYear}`
                    : "-"}
                </p>
              </div>
            </div>

            <div className="admin-subpanel admin-subpanel-muted">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="card-title">{copy.publicationsPreview}</h3>
                  <p className="admin-hint mt-2">`content/publications/publications.bib` + `content/publications/featured.json`</p>
                </div>
                <Link className="button-secondary focus-ring" href={`/${locale}/publications`} target="_blank">
                  {copy.viewSite}
                </Link>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {data.publications.summaries.map((entry) => (
                  <div key={entry.key} className="rounded-[1rem] border border-[color:var(--color-border)] bg-white px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="badge">{entry.year || "n.d."}</span>
                      {entry.featured ? <span className="badge">{locale === "ko" ? "선정" : "Featured"}</span> : null}
                    </div>
                    <p className="body-copy mt-3 font-semibold text-[color:var(--color-ink)]">{entry.title}</p>
                    <p className="body-copy-sm mt-2 break-all text-[color:var(--color-muted-ink)]">{entry.key}</p>
                  </div>
                ))}
              </div>
              <p className="admin-hint mt-4">{copy.publicationsPreviewAll}</p>
            </div>

            <div className="admin-grid">
              <Field hint={copy.publicationsHelp} label={copy.publicationsBibtexLabel}>
                <textarea
                  className="admin-textarea admin-textarea-code admin-textarea-xl"
                  defaultValue={data.publications.bibtexSource}
                  name="bibtexSource"
                />
              </Field>

              <div className="admin-subpanel admin-subpanel-muted">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="card-title">{copy.publicationsMetadataBuilder}</h3>
                    <p className="admin-hint mt-2">
                      {locale === "ko"
                        ? "각 논문마다 선정 여부와 주제 태그, figure 경로를 직접 조절할 수 있습니다."
                        : "Set featured status, topic tags, and an optional figure path for each publication."}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      className={`admin-filter-chip focus-ring ${publicationFilter === "all" ? "is-active" : ""}`}
                      href={`/${locale}/admin#publications`}
                    >
                      {copy.publicationsFilterAll}
                    </Link>
                    <Link
                      className={`admin-filter-chip focus-ring ${publicationFilter === "featured" ? "is-active" : ""}`}
                      href={`/${locale}/admin?pubFilter=featured#publications`}
                    >
                      {copy.publicationsFilterFeatured}
                    </Link>
                  </div>
                </div>

                {data.publications.topicSuggestions.length > 0 ? (
                  <div className="mb-5">
                    <p className="admin-label">{copy.publicationsSuggestions}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {data.publications.topicSuggestions.map((topic) => (
                        <span key={topic} className="badge">
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}

                {publicationGroups.length === 0 ? (
                  <p className="body-copy-sm text-[color:var(--color-muted-ink)]">{copy.publicationsNoMatches}</p>
                ) : null}

                <div className="admin-stack max-h-[42rem] overflow-y-auto pr-1">
                  {publicationGroups.map((group, groupIndex) => (
                    <details key={group.yearLabel} className="admin-year-group" open={groupIndex < 2}>
                      <summary className="admin-year-summary">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="card-title">{group.yearLabel}</span>
                          <span className="body-copy-sm text-[color:var(--color-muted-ink)]">{group.entries.length}</span>
                        </div>
                      </summary>
                      <div className="mt-4 grid gap-3">
                        {group.entries.map((entry) => (
                          <div
                            key={entry.key}
                            className="rounded-[1rem] border border-[color:var(--color-border)] bg-white px-4 py-4"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="badge">{entry.year || "n.d."}</span>
                                  <span className="body-copy-sm break-all text-[color:var(--color-muted-ink)]">
                                    {entry.key}
                                  </span>
                                </div>
                                <p className="body-copy mt-3 font-semibold text-[color:var(--color-ink)]">{entry.title}</p>
                              </div>
                              <Checkbox
                                defaultChecked={entry.featured}
                                label={copy.publicationsSelectedLabel}
                                name={`featured-${entry.key}`}
                              />
                            </div>

                            <div className="admin-grid admin-grid-2 mt-4">
                              <Field hint={copy.publicationsTopicsHint} label={copy.publicationsTopicsLabel}>
                                <input
                                  className="admin-input"
                                  defaultValue={entry.topics.join(", ")}
                                  name={`topics-${entry.key}`}
                                />
                              </Field>
                              <Field hint={copy.publicationsFigureHint} label={copy.publicationsFigureLabel}>
                                <input className="admin-input" defaultValue={entry.figure} name={`figure-${entry.key}`} />
                              </Field>
                            </div>
                          </div>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              </div>

              <Field label={copy.publicationsUploadBib}>
                <input accept=".bib,text/plain" className="admin-input admin-file" name="bibtexUpload" type="file" />
              </Field>
            </div>

            <div className="admin-actions">
              <button className="button-primary focus-ring" type="submit">
                {copy.save}
              </button>
            </div>
          </form>
        </AdminSection>

        <AdminSection description={copy.updatesDesc} id="updates" title={copy.updatesSection}>
          <div className="admin-stack">
            {data.newsEntries.map((entry) => (
              <form key={entry.slug} action={saveNewsAction} className="admin-subpanel">
                <input name="locale" type="hidden" value={locale} />
                <input name="originalSlug" type="hidden" value={entry.slug} />
                <div className="admin-grid admin-grid-2">
                  <Field label="Slug">
                    <input className="admin-input" defaultValue={entry.slug} name="slug" />
                  </Field>
                  <Field label="Date">
                    <input className="admin-input" defaultValue={entry.date} name="date" type="date" />
                  </Field>
                  <Field label="Category">
                    <select className="admin-select" defaultValue={entry.category} name="category">
                      {newsCategories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Title (KO)">
                    <input className="admin-input" defaultValue={entry.title.ko} name="titleKo" />
                  </Field>
                  <Field label="Title (EN)">
                    <input className="admin-input" defaultValue={entry.title.en} name="titleEn" />
                  </Field>
                  <Field label="Summary (KO)">
                    <textarea className="admin-textarea" defaultValue={entry.summary.ko} name="summaryKo" />
                  </Field>
                  <Field label="Summary (EN)">
                    <textarea className="admin-textarea" defaultValue={entry.summary.en} name="summaryEn" />
                  </Field>
                  <Field hint={copy.emptyNewsBody} label={`${copy.newsBody} (KO)`}>
                    <textarea className="admin-textarea admin-textarea-lg" defaultValue={entry.body.ko} name="bodyKo" />
                  </Field>
                  <Field hint={copy.emptyNewsBody} label={`${copy.newsBody} (EN)`}>
                    <textarea className="admin-textarea admin-textarea-lg" defaultValue={entry.body.en} name="bodyEn" />
                  </Field>
                </div>
                <div className="admin-inline">
                  <Checkbox defaultChecked={entry.pinned} label="Pinned" name="pinned" />
                  <Checkbox defaultChecked={entry.placeholder} label="Placeholder" name="placeholder" />
                </div>
                <div className="admin-actions">
                  <button className="button-primary focus-ring" type="submit">
                    {copy.save}
                  </button>
                  <Link className="button-secondary focus-ring" href={`/${locale}/news/${entry.slug}`} target="_blank">
                    {copy.viewSite}
                  </Link>
                  <button className="admin-button-danger focus-ring" formAction={deleteNewsAction} type="submit">
                    {copy.delete}
                  </button>
                </div>
              </form>
            ))}

            <form action={saveNewsAction} className="admin-subpanel">
              <input name="locale" type="hidden" value={locale} />
              <input name="originalSlug" type="hidden" value="" />
              <div className="mb-4">
                <h3 className="card-title">{copy.addUpdate}</h3>
              </div>
              <div className="admin-grid admin-grid-2">
                <Field label="Slug">
                  <input className="admin-input" name="slug" />
                </Field>
                <Field label="Date">
                  <input className="admin-input" name="date" type="date" />
                </Field>
                <Field label="Category">
                  <select className="admin-select" defaultValue="notice" name="category">
                    {newsCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Title (KO)">
                  <input className="admin-input" name="titleKo" />
                </Field>
                <Field label="Title (EN)">
                  <input className="admin-input" name="titleEn" />
                </Field>
                <Field label="Summary (KO)">
                  <textarea className="admin-textarea" name="summaryKo" />
                </Field>
                <Field label="Summary (EN)">
                  <textarea className="admin-textarea" name="summaryEn" />
                </Field>
                <Field hint={copy.emptyNewsBody} label={`${copy.newsBody} (KO)`}>
                  <textarea className="admin-textarea admin-textarea-lg" name="bodyKo" />
                </Field>
                <Field hint={copy.emptyNewsBody} label={`${copy.newsBody} (EN)`}>
                  <textarea className="admin-textarea admin-textarea-lg" name="bodyEn" />
                </Field>
              </div>
              <div className="admin-inline">
                <Checkbox label="Pinned" name="pinned" />
                <Checkbox label="Placeholder" name="placeholder" />
              </div>
              <div className="admin-actions">
                <button className="button-primary focus-ring" type="submit">
                  {copy.add}
                </button>
              </div>
            </form>
          </div>
        </AdminSection>

        <AdminSection description={copy.galleryDesc} id="gallery" title={copy.gallerySection}>
          <div className="admin-stack">
            {data.galleryItems.map((item) => (
              <form key={item.slug} action={saveGalleryItemAction} className="admin-subpanel" encType="multipart/form-data">
                <input name="locale" type="hidden" value={locale} />
                <input name="originalSlug" type="hidden" value={item.slug} />
                <div className="admin-grid admin-grid-aside">
                  <div className="admin-media">
                    <img alt="" className="admin-thumb" src={item.image} />
                    <p className="admin-hint mt-3">
                      {copy.currentPath}: <span className="font-medium text-[color:var(--color-body)]">{item.image}</span>
                    </p>
                  </div>
                  <div className="admin-stack">
                    <div className="admin-grid admin-grid-2">
                      <Field label="Slug">
                        <input className="admin-input" defaultValue={item.slug} name="slug" />
                      </Field>
                      <Field hint={copy.imageHint} label="Image path">
                        <input className="admin-input" defaultValue={item.image} name="image" />
                      </Field>
                      <Field label={copy.upload}>
                        <input className="admin-input admin-file" name="imageUpload" type="file" />
                      </Field>
                      <Field label="Title (KO)">
                        <input className="admin-input" defaultValue={item.title.ko} name="titleKo" />
                      </Field>
                      <Field label="Title (EN)">
                        <input className="admin-input" defaultValue={item.title.en} name="titleEn" />
                      </Field>
                      <Field label="Caption (KO)">
                        <textarea className="admin-textarea" defaultValue={item.caption.ko} name="captionKo" />
                      </Field>
                      <Field label="Caption (EN)">
                        <textarea className="admin-textarea" defaultValue={item.caption.en} name="captionEn" />
                      </Field>
                      <Field label="Alt text (KO)">
                        <textarea className="admin-textarea" defaultValue={item.alt.ko} name="altKo" />
                      </Field>
                      <Field label="Alt text (EN)">
                        <textarea className="admin-textarea" defaultValue={item.alt.en} name="altEn" />
                      </Field>
                      <Field label="Event (KO)">
                        <input className="admin-input" defaultValue={item.event.ko} name="eventKo" />
                      </Field>
                      <Field label="Event (EN)">
                        <input className="admin-input" defaultValue={item.event.en} name="eventEn" />
                      </Field>
                      <Field label="Date label (KO)">
                        <input className="admin-input" defaultValue={item.dateLabel.ko} name="dateLabelKo" />
                      </Field>
                      <Field label="Date label (EN)">
                        <input className="admin-input" defaultValue={item.dateLabel.en} name="dateLabelEn" />
                      </Field>
                    </div>
                    <div className="admin-actions">
                      <button className="button-primary focus-ring" type="submit">
                        {copy.save}
                      </button>
                      <Link className="button-secondary focus-ring" href={`/${locale}/resources/gallery/${item.slug}`} target="_blank">
                        {copy.viewSite}
                      </Link>
                      <button className="admin-button-danger focus-ring" formAction={deleteGalleryItemAction} type="submit">
                        {copy.delete}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            ))}

            <form action={saveGalleryItemAction} className="admin-subpanel" encType="multipart/form-data">
              <input name="locale" type="hidden" value={locale} />
              <input name="originalSlug" type="hidden" value="" />
              <div className="mb-4">
                <h3 className="card-title">{copy.addGallery}</h3>
              </div>
              <div className="admin-grid admin-grid-2">
                <Field label="Slug">
                  <input className="admin-input" name="slug" />
                </Field>
                <Field hint={copy.imageHint} label="Image path">
                  <input className="admin-input" defaultValue="/placeholders/gallery-bench.svg" name="image" />
                </Field>
                <Field label={copy.upload}>
                  <input className="admin-input admin-file" name="imageUpload" type="file" />
                </Field>
                <Field label="Title (KO)">
                  <input className="admin-input" name="titleKo" />
                </Field>
                <Field label="Title (EN)">
                  <input className="admin-input" name="titleEn" />
                </Field>
                <Field label="Caption (KO)">
                  <textarea className="admin-textarea" name="captionKo" />
                </Field>
                <Field label="Caption (EN)">
                  <textarea className="admin-textarea" name="captionEn" />
                </Field>
                <Field label="Alt text (KO)">
                  <textarea className="admin-textarea" name="altKo" />
                </Field>
                <Field label="Alt text (EN)">
                  <textarea className="admin-textarea" name="altEn" />
                </Field>
                <Field label="Event (KO)">
                  <input className="admin-input" name="eventKo" />
                </Field>
                <Field label="Event (EN)">
                  <input className="admin-input" name="eventEn" />
                </Field>
                <Field label="Date label (KO)">
                  <input className="admin-input" name="dateLabelKo" />
                </Field>
                <Field label="Date label (EN)">
                  <input className="admin-input" name="dateLabelEn" />
                </Field>
              </div>
              <div className="admin-actions">
                <button className="button-primary focus-ring" type="submit">
                  {copy.add}
                </button>
              </div>
            </form>
          </div>
        </AdminSection>
      </div>
    </div>
  );
}
