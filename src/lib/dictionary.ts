import type { Locale } from "@/lib/i18n";

type Dictionary = {
  nav: Record<"home" | "research" | "publications" | "people" | "resources" | "contact", string>;
  cta: Record<"exploreResearch" | "viewPublications" | "viewUpdates" | "readMore" | "contactLab", string>;
  common: {
    backToResources: string;
    backToResearch: string;
    viewAllUpdates: string;
    viewGallery: string;
    latestUpdates: string;
    researchThemes: string;
    labMembers: string;
    publicationArchive: string;
    updatesArchive: string;
    overview: string;
    significance: string;
    keyQuestions: string;
    methods: string;
    relatedPublications: string;
    pinned: string;
    placeholder: string;
    selectedWork: string;
    search: string;
    filterByYear: string;
    filterByTopic: string;
    allYears: string;
    allTopics: string;
    archive: string;
    featuredPublications: string;
    noResults: string;
    copyBibtex: string;
    copyCitation: string;
    copied: string;
    doi: string;
    pubmed: string;
    journal: string;
    people: string;
    currentMembers: string;
    alumni: string;
    externalLinks: string;
    gallery: string;
    viewDetails: string;
    contactDetails: string;
    map: string;
    language: string;
    fallbackNotice: string;
    figurePlaceholder: string;
    breadcrumbHome: string;
    routeNotFound: string;
    routeNotFoundBody: string;
  };
  categories: Record<"paper" | "award" | "seminar" | "conference" | "lab life" | "notice", string>;
  footer: {
    rights: string;
    affiliation: string;
    contactShortcut: string;
    scholarLinks: string;
  };
};

export const dictionary: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      research: "Research",
      publications: "Publications",
      people: "People",
      resources: "Updates",
      contact: "Contact",
    },
    cta: {
      exploreResearch: "Explore Research",
      viewPublications: "View Publications",
      viewUpdates: "View Updates",
      readMore: "Read More",
      contactLab: "Contact the Lab",
    },
    common: {
      backToResources: "Back to Updates",
      backToResearch: "Back to Research",
      viewAllUpdates: "View All Updates",
      viewGallery: "View Gallery",
      latestUpdates: "Latest Updates",
      researchThemes: "Research Themes",
      labMembers: "Lab Members",
      publicationArchive: "Publications",
      updatesArchive: "Updates",
      overview: "Overview",
      significance: "Biological Significance",
      keyQuestions: "Key Questions",
      methods: "Methods / Approaches",
      relatedPublications: "Related Publications",
      pinned: "Pinned",
      placeholder: "Placeholder",
      selectedWork: "Selected Work",
      search: "Search",
      filterByYear: "Filter by year",
      filterByTopic: "Filter by topic",
      allYears: "All years",
      allTopics: "All topics",
      archive: "Archive",
      featuredPublications: "Featured Publications",
      noResults: "No publications match the current filters yet.",
      copyBibtex: "Copy BibTeX",
      copyCitation: "Copy Citation",
      copied: "Copied",
      doi: "DOI",
      pubmed: "PubMed",
      journal: "Journal",
      people: "People",
      currentMembers: "Current Members",
      alumni: "Alumni",
      externalLinks: "External Links",
      gallery: "Gallery",
      viewDetails: "View Details",
      contactDetails: "Contact Details",
      map: "Map",
      language: "Language",
      fallbackNotice: "This page is currently displayed using fallback content while the requested locale file is being prepared.",
      figurePlaceholder: "Figure / Diagram Placeholder",
      breadcrumbHome: "Home",
      routeNotFound: "Page not found",
      routeNotFoundBody: "The requested page could not be located. Please use the main navigation to continue browsing.",
    },
    categories: {
      paper: "Paper",
      award: "Award",
      seminar: "Seminar",
      conference: "Conference",
      "lab life": "Lab Life",
      notice: "Notice",
    },
    footer: {
      rights: "All rights reserved.",
      affiliation: "Affiliation",
      contactShortcut: "Contact Shortcuts",
      scholarLinks: "Scholar / External Links",
    },
  },
  ko: {
    nav: {
      home: "홈",
      research: "연구",
      publications: "논문",
      people: "구성원",
      resources: "소식",
      contact: "연락처",
    },
    cta: {
      exploreResearch: "연구 보기",
      viewPublications: "논문 보기",
      viewUpdates: "소식 보기",
      readMore: "자세히 보기",
      contactLab: "연락하기",
    },
    common: {
      backToResources: "소식으로 돌아가기",
      backToResearch: "연구로 돌아가기",
      viewAllUpdates: "전체 소식 보기",
      viewGallery: "갤러리 보기",
      latestUpdates: "최신 소식",
      researchThemes: "연구 주제",
      labMembers: "구성원",
      publicationArchive: "논문",
      updatesArchive: "업데이트",
      overview: "개요",
      significance: "생물학적 의의",
      keyQuestions: "핵심 질문",
      methods: "방법 / 접근",
      relatedPublications: "관련 논문",
      pinned: "고정",
      placeholder: "플레이스홀더",
      selectedWork: "선정 연구",
      search: "검색",
      filterByYear: "연도별 보기",
      filterByTopic: "주제별 보기",
      allYears: "전체 연도",
      allTopics: "전체 주제",
      archive: "아카이브",
      featuredPublications: "선정 논문",
      noResults: "현재 필터에 맞는 논문이 없습니다.",
      copyBibtex: "BibTeX 복사",
      copyCitation: "인용문 복사",
      copied: "복사됨",
      doi: "DOI",
      pubmed: "PubMed",
      journal: "저널",
      people: "구성원",
      currentMembers: "현재 구성원",
      alumni: "동문",
      externalLinks: "외부 링크",
      gallery: "갤러리",
      viewDetails: "상세 보기",
      contactDetails: "연락처",
      map: "지도",
      language: "언어",
      fallbackNotice: "요청한 언어 파일이 아직 준비되지 않아 기본 언어 콘텐츠로 표시하고 있습니다.",
      figurePlaceholder: "도식 / 그림 자리",
      breadcrumbHome: "홈",
      routeNotFound: "페이지를 찾을 수 없습니다",
      routeNotFoundBody: "요청한 페이지를 찾을 수 없습니다. 상단 메뉴를 통해 다시 이동해 주세요.",
    },
    categories: {
      paper: "논문",
      award: "수상",
      seminar: "세미나",
      conference: "학회",
      "lab life": "연구실 소식",
      notice: "공지",
    },
    footer: {
      rights: "All rights reserved.",
      affiliation: "소속",
      contactShortcut: "바로가기",
      scholarLinks: "학술 / 외부 링크",
    },
  },
};

export function getDictionary(locale: Locale) {
  return dictionary[locale];
}
