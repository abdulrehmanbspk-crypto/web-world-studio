"use client";

import CaseStackScroll, {
  type CaseCard,
  type CaseFaceKind,
} from "@/components/ui/case-stack-scroll";
import { CASE_STUDIES } from "@/data/agency";
import { SERVICES_DATA } from "@/data/services";

const STUDY_FACES: Record<string, CaseFaceKind> = {
  "CS-01": "gallery",
  "CS-02": "gripper",
  "CS-03": "audio",
  "CS-04": "candy",
};

const SERVICE_FACES: Record<string, CaseFaceKind> = {
  "meta-ads-management": "mesh",
  "landing-page-optimization": "poster",
  "ui-ux-design": "clinic",
  "custom-coding": "terminal",
  "media-buying": "foundry",
  "email-marketing": "serif",
  "payment-gateways-seller-accounts": "sponsor",
};

const STACK_CARDS: CaseCard[] = [
  ...CASE_STUDIES.map((study) => ({
    title: `${study.id} · ${study.metricValue}`,
    category: study.category,
    face: STUDY_FACES[study.id] ?? "barn",
    href: "#case-grid",
  })),
  ...SERVICES_DATA.map((service) => ({
    title: `${service.shortTitle} (${service.priceDisplay})`,
    category: service.categoryLabel,
    face: SERVICE_FACES[service.slug] ?? "barn",
    href: `/services/${service.slug}`,
  })),
];

export function WorkCaseStack() {
  return (
    <CaseStackScroll
      cards={STACK_CARDS}
      tagline={["Filed by discipline.", "Engineered for UK & UAE."]}
      countLabel="scopes & cases"
      cursorLabel="Explore"
      ctaLabel="Jump to full grid"
      ctaHref="#case-grid"
      height="min(82svh, 700px)"
      fontHref={null}
    />
  );
}
