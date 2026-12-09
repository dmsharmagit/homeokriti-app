/**
 * Homeokriti Design System Showcase — Interactive Client View
 * Author: Mohit Sharma
 * Date: 2026-12-07
 */
"use client";

import { useCallback, useMemo, useState } from "react";
import {
  ActivityIcon,
  AlertCircleIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CalendarIcon,
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClipboardListIcon,
  ClockIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  EditIcon,
  ExternalLinkIcon,
  FilterIcon,
  GlobeIcon,
  InfoIcon,
  LayersIcon,
  LeafIcon,
  LockIcon,
  MapPinIcon,
  MenuIcon,
  MoonIcon,
  PhoneIcon,
  QrCodeIcon,
  QuoteIcon,
  RefreshCwIcon,
  SearchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  StethoscopeIcon,
  SunIcon,
  TruckIcon,
  UserIcon,
  VideoIcon,
  WhatsAppIcon,
} from "@/components/icons";
import {
  AboutDoctorSection,
  AzQuickBar,
  ConditionBookingCard,
  ConversionCTASection,
  DiseaseJourneyView,
  DiseaseTestimonialsSection,
  DoctorAuthorityBar,
  Footer,
  HealingStorySection,
  HeroSection,
  HomeokritiMethodSection,
  MobileStickyBar,
  Navbar,
  StickyConditionCta,
  SupportiveCareShowcaseSection,
} from "@/components/sections";
import {
  ALL_FILTER_VALUE,
  ALL_PILLAR_VALUE,
  Accordion,
  AlertBanner,
  AlphabetFilter,
  Badge,
  BotanicalBackdrop,
  BrandLogo,
  Breadcrumbs,
  Button,
  ButtonLink,
  Card,
  ConditionCard,
  CourierAddressForm,
  CourierEstimatorCard,
  Input,
  Modal,
  PatientStoryCard,
  PillarFilter,
  PrivacyAvatar,
  ProofNearCta,
  RatingStars,
  Reveal,
  Select,
  Skeleton,
  Stepper,
  Tabs,
  Textarea,
  ThemeToggle,
  Tooltip,
  UpiQrPaymentCard,
  type AccordionItem,
  type BotanicalBackdropIntensity,
  type CourierAddressValue,
  type SelectOption,
  type StepperStep,
  type TabItem,
} from "@/components/ui";
import { useOptionalBooking } from "@/context/BookingContext";
import { CLINIC_CONFIG } from "@/data/clinicConfig";
import {
  DISEASES,
  computePillarCounts,
  type DiseaseCondition,
} from "@/data/diseases";
import {
  CLINICAL_IMAGE_FALLBACK,
  MEDIA_ASSET_LIST,
  PATIENT_AVATARS,
} from "@/data/mediaAssets";
import {
  PATIENT_STORIES,
  computeFeaturedTestimonialForDisease,
  type PatientTestimonial,
} from "@/data/testimonials";
import { cn } from "@/lib/cn";
import { estimateCourierByPincode } from "@/lib/courierEstimator";
import {
  buildInternationalWhatsAppUrl,
  buildPaymentScreenshotWhatsAppUrl,
  getClinicUpiConfig,
  getOnlineConsultationFee,
  IN_CLINIC_MODE_DISPLAY,
} from "@/lib/slots";
import styles from "./page.module.scss";

type ShowcaseTabId = "tokens" | "atoms" | "storytelling" | "organisms";

const SAMPLE_CUSTOM_LOGO_PATH = "/images/demo-logo-mark.svg";

const COLOR_GROUPS = [
  {
    title: "Brand & Interactive Roles",
    swatches: [
      { name: "Primary Default", token: "--action-primary-default", cls: styles.swatchPrimary },
      { name: "Primary Hover", token: "--action-primary-hover", cls: styles.swatchPrimaryHover },
      { name: "Secondary Accent", token: "--action-secondary-default", cls: styles.swatchSecondary },
      { name: "Brand Subtle", token: "--bg-brand-subtle", cls: styles.swatchBrandSubtle },
      { name: "Accent Subtle", token: "--bg-accent-subtle", cls: styles.swatchAccentSubtle },
    ],
  },
  {
    title: "Surfaces & Typography",
    swatches: [
      { name: "App Canvas", token: "--bg-app", cls: styles.swatchBgApp },
      { name: "Surface Default", token: "--bg-surface-default", cls: styles.swatchBgSurface },
      { name: "Surface Subtle", token: "--bg-surface-subtle", cls: styles.swatchBgSubtle },
      { name: "Text Primary", token: "--text-primary", cls: styles.swatchTextPrimary },
      { name: "Text Secondary", token: "--text-secondary", cls: styles.swatchTextSecondary },
    ],
  },
  {
    title: "Clinical Status Semantics",
    swatches: [
      { name: "Success", token: "--status-success", cls: styles.swatchSuccess },
      { name: "Success Surface", token: "--status-success-bg", cls: styles.swatchSuccessBg },
      { name: "Warning", token: "--status-warning", cls: styles.swatchWarning },
      { name: "Error", token: "--status-error", cls: styles.swatchError },
      { name: "Info (Botanical Teal)", token: "--status-info", cls: styles.swatchInfo },
      { name: "Info Surface", token: "--status-info-bg", cls: styles.swatchInfoBg },
      { name: "Info Border", token: "--status-info-border", cls: styles.swatchInfoBorder },
    ],
  },
  {
    title: "Signature Inverse Surfaces & Gradients",
    swatches: [
      { name: "Inverse Deep", token: "--bg-inverse-deep", cls: styles.swatchInverseDeep },
      { name: "Text on Inverse", token: "--text-on-inverse", cls: styles.swatchTextOnInverse },
      { name: "Muted on Inverse", token: "--text-on-inverse-muted", cls: styles.swatchTextOnInverseMuted },
      { name: "Hero Mesh", token: "--gradient-hero-mesh", cls: styles.swatchHeroMesh },
      { name: "Inverse Rich", token: "--gradient-inverse-rich", cls: styles.swatchInverseRich },
      { name: "Gold Sheen", token: "--gradient-gold-sheen", cls: styles.swatchGoldSheen },
    ],
  },
] as const;

const BOTANICAL_BACKDROP_SHOWCASE = [
  {
    variant: "hero-aura" as const,
    title: "hero-aura",
    surfaceLabel: "Rendered on --gradient-hero-mesh",
    description:
      "Asymmetric medicinal leaf spray, concentric apothecary rings, and floating globules framing editorial hero headlines.",
    cardCls: styles.backdropHeroSurface,
    tone: "brand" as const,
  },
  {
    variant: "botanical-watermark" as const,
    title: "botanical-watermark",
    surfaceLabel: "Rendered on --bg-surface-default",
    description:
      "Archival classical mortar silhouette and staggered veined leaves anchored delicately in section corners.",
    cardCls: "",
    tone: "brand" as const,
  },
  {
    variant: "globule-orbit" as const,
    title: "globule-orbit",
    surfaceLabel: "Rendered on --bg-brand-subtle",
    description:
      "Harmonic centesimal potency dilution orbits paired with orbiting micro-globules and a central leaf crest.",
    cardCls: styles.backdropSageSurface,
    tone: "brand" as const,
  },
  {
    variant: "inverse-filigree" as const,
    title: "inverse-filigree",
    surfaceLabel: "Rendered on --gradient-inverse-rich",
    description:
      "Architectural double-hairline botanical filigree in sage-mist and heritage gold for deep forest-emerald canvases.",
    cardCls: styles.backdropInverseSurface,
    tone: "inverse" as const,
  },
] as const;

const ROBOTO_WEIGHTS = [
  { weight: "300", label: "Light", cls: styles.weight300 },
  { weight: "400", label: "Regular", cls: styles.weight400 },
  { weight: "500", label: "Medium", cls: styles.weight500 },
  { weight: "700", label: "Bold", cls: styles.weight700 },
] as const;

const TYPE_SCALE = [
  { token: "--text-4xl", spec: "36px / 1.222", sample: "Constitutional Homeopathy", cls: styles.type4xl },
  { token: "--text-3xl", spec: "30px / 1.267", sample: "Gentle Root-Cause Care", cls: styles.type3xl },
  { token: "--text-2xl", spec: "24px / 1.333", sample: "Clinical Case Evaluation", cls: styles.type2xl },
  { token: "--text-xl", spec: "20px / 1.400", sample: "Individualized Remedy Plan", cls: styles.typeXl },
  { token: "--text-lg", spec: "18px / 1.556", sample: "Book in-clinic or video consultation", cls: styles.typeLg },
  { token: "--text-base", spec: "16px / 1.500", sample: "Evidence-guided classical homeopathy tailored for families.", cls: styles.typeBase },
  { token: "--text-sm", spec: "14px / 1.429", sample: "Follow-up notes, potency schedule, and lifestyle guidance.", cls: styles.typeSm },
  { token: "--text-xs", spec: "12px / 1.333", sample: "CLINICAL METADATA · 4PX GRID ALIGNED · SELF-HOSTED ROBOTO", cls: styles.typeXs },
] as const;

const SPACING_TOKENS = [
  { token: "--space-1", px: "4px", cls: styles.spaceBar1 },
  { token: "--space-2", px: "8px", cls: styles.spaceBar2 },
  { token: "--space-3", px: "12px", cls: styles.spaceBar3 },
  { token: "--space-4", px: "16px", cls: styles.spaceBar4 },
  { token: "--space-6", px: "24px", cls: styles.spaceBar6 },
  { token: "--space-8", px: "32px", cls: styles.spaceBar8 },
  { token: "--space-12", px: "48px", cls: styles.spaceBar12 },
  { token: "--space-16", px: "64px", cls: styles.spaceBar16 },
  { token: "--space-24", px: "96px", cls: styles.spaceBar24 },
] as const;

const RADIUS_TOKENS = [
  { token: "--radius-none", px: "0px", cls: styles.radiusNone },
  { token: "--radius-sm", px: "4px", cls: styles.radiusSm },
  { token: "--radius-md", px: "8px", cls: styles.radiusMd },
  { token: "--radius-lg", px: "12px", cls: styles.radiusLg },
  { token: "--radius-xl", px: "16px", cls: styles.radiusXl },
  { token: "--radius-2xl", px: "24px", cls: styles.radius2xl },
  { token: "--radius-full", px: "9999px", cls: styles.radiusFull },
] as const;

const ICON_ENTRIES = [
  { name: "LeafIcon", Icon: LeafIcon },
  { name: "StethoscopeIcon", Icon: StethoscopeIcon },
  { name: "CalendarIcon", Icon: CalendarIcon },
  { name: "VideoIcon", Icon: VideoIcon },
  { name: "ShieldCheckIcon", Icon: ShieldCheckIcon },
  { name: "SearchIcon", Icon: SearchIcon },
  { name: "ClockIcon", Icon: ClockIcon },
  { name: "MapPinIcon", Icon: MapPinIcon },
  { name: "PhoneIcon", Icon: PhoneIcon },
  { name: "WhatsAppIcon", Icon: WhatsAppIcon },
  { name: "SunIcon", Icon: SunIcon },
  { name: "MoonIcon", Icon: MoonIcon },
  { name: "ArrowRightIcon", Icon: ArrowRightIcon },
  { name: "CheckCircleIcon", Icon: CheckCircleIcon },
  { name: "AlertCircleIcon", Icon: AlertCircleIcon },
  { name: "ChevronDownIcon", Icon: ChevronDownIcon },
  { name: "ChevronRightIcon", Icon: ChevronRightIcon },
  { name: "MenuIcon", Icon: MenuIcon },
  { name: "CloseIcon", Icon: CloseIcon },
  { name: "SparklesIcon", Icon: SparklesIcon },
  { name: "LockIcon", Icon: LockIcon },
  { name: "StarIcon", Icon: StarIcon },
  { name: "InfoIcon", Icon: InfoIcon },
  { name: "ActivityIcon", Icon: ActivityIcon },
  { name: "FilterIcon", Icon: FilterIcon },
  { name: "BookOpenIcon", Icon: BookOpenIcon },
  { name: "ExternalLinkIcon", Icon: ExternalLinkIcon },
  { name: "UserIcon", Icon: UserIcon },
  { name: "DownloadIcon", Icon: DownloadIcon },
  { name: "RefreshCwIcon", Icon: RefreshCwIcon },
  { name: "ClipboardListIcon", Icon: ClipboardListIcon },
  { name: "CheckIcon", Icon: CheckIcon },
  { name: "CopyIcon", Icon: CopyIcon },
  { name: "GlobeIcon", Icon: GlobeIcon },
  { name: "QrCodeIcon", Icon: QrCodeIcon },
  { name: "TruckIcon", Icon: TruckIcon },
  { name: "EditIcon", Icon: EditIcon },
  { name: "QuoteIcon", Icon: QuoteIcon },
  { name: "LayersIcon", Icon: LayersIcon },
] as const;

const DESIGN_SYSTEM_UPI_CONFIG = getClinicUpiConfig();
const DESIGN_SYSTEM_VIDEO_FEE = getOnlineConsultationFee();
const DESIGN_SYSTEM_SCREENSHOT_WHATSAPP_URL = buildPaymentScreenshotWhatsAppUrl({
  patientName: "Priya Nair",
  patientPhone: "9876543210",
  concernName: "Psoriasis & Eczema Care",
  appointmentDate: "2026-12-10",
  timeSlot: "11:00 AM",
  feeInr: DESIGN_SYSTEM_VIDEO_FEE,
  upiId: DESIGN_SYSTEM_UPI_CONFIG.upiId,
  referenceNote: "HK-DEMO-98765",
  deliveryAddress: "Flat 402, Lotus Residency, Sector 21C, Faridabad, Haryana - 121005",
});

const SAMPLE_COURIER_ZONES = [
  {
    pincode: "121005",
    city: "Faridabad",
    state: "Haryana",
    shortLabel: "121005 · Zone 1 NCR",
  },
  {
    pincode: "141001",
    city: "Ludhiana",
    state: "Punjab",
    shortLabel: "141001 · Zone 2 North",
  },
  {
    pincode: "400001",
    city: "Mumbai",
    state: "Maharashtra",
    shortLabel: "400001 · Zone 3 Metro/West",
  },
  {
    pincode: "781001",
    city: "Guwahati",
    state: "Assam",
    shortLabel: "781001 · Zone 4 Rest/NE",
  },
] as const;
const DESIGN_SYSTEM_INTL_WHATSAPP_URL = buildInternationalWhatsAppUrl({
  patientName: "Priya Nair",
  patientPhone: "9876543210",
  concernName: "Psoriasis & Eczema Care",
  appointmentDate: "2026-12-10",
  timeSlot: "11:00 AM",
  feeInr: DESIGN_SYSTEM_VIDEO_FEE,
  referenceNote: "HK-DEMO-98765",
});

const CONSULTATION_OPTIONS: readonly SelectOption[] = [
  {
    value: "constitutional-first",
    label: "Constitutional First Consultation (45 min)",
    description: "Complete case history, triggers, and personalized remedy plan",
  },
  {
    value: "video-followup",
    label: "Online Video Follow-Up (20 min)",
    description: "Potency review and progress evaluation from home",
  },
  {
    value: "acute-care",
    label: "Acute Care & Seasonal Support (15 min)",
    description: "Prompt relief guidance for fever, cough, or allergy flares",
  },
  {
    value: "unavailable",
    label: "Home Visit (Currently Waitlisted)",
    disabled: true,
  },
];

const LOCATION_OPTIONS: readonly SelectOption[] = [
  { value: "in-clinic", label: "Homeokriti Clinic — Main Center" },
  { value: "telehealth", label: "Secure Video Teleconsultation" },
];

const ACCORDION_ITEMS: readonly AccordionItem[] = [
  {
    id: "case-taking",
    title: "What happens during a classical constitutional consultation?",
    subtitle: "Initial intake · 45 minutes",
    badge: (
      <Badge variant="brand" size="sm">
        Core Process
      </Badge>
    ),
    content:
      "Your physician evaluates physical symptoms alongside sleep patterns, thermal preferences, emotional stressors, and family history to match a singular individualized remedy rather than suppressing isolated complaints.",
  },
  {
    id: "globule-protocol",
    title: "Clinical guidelines for storing and taking homeopathic globules",
    subtitle: "Dosage & storage notes",
    badge: (
      <Badge variant="info" size="sm">
        Patient Guide
      </Badge>
    ),
    content:
      "Allow globules to dissolve cleanly under the tongue at least 20 minutes away from coffee, mint, or strong spices. Store vials upright away from direct sunlight and strong aromatic oils.",
  },
  {
    id: "video-consult",
    title: "Are online video consultations as effective as in-clinic visits?",
    subtitle: "Telehealth standard",
    badge: (
      <Badge variant="success" size="sm">
        Telehealth Ready
      </Badge>
    ),
    content:
      "Yes. Homeopathic prescribing relies primarily on detailed symptom narrative, modalities, and historical records, which are captured thoroughly over encrypted video visits with sealed remedies couriered to your door.",
  },
];

const CLINICAL_CONDITIONS = [
  { name: "Allergic Rhinitis", category: "Respiratory" },
  { name: "Alopecia Areata", category: "Hair & Scalp" },
  { name: "Asthma (Bronchial)", category: "Respiratory" },
  { name: "Bronchitis (Chronic)", category: "Respiratory" },
  { name: "Cervical Spondylosis", category: "Musculoskeletal" },
  { name: "Dermatitis & Eczema", category: "Dermatology" },
  { name: "Endometriosis Support", category: "Women's Health" },
  { name: "Fibromyalgia", category: "Pain Care" },
  { name: "Gastritis & Acid Reflux", category: "Digestive" },
  { name: "Hypothyroidism Support", category: "Endocrine" },
  { name: "Irritable Bowel Syndrome", category: "Digestive" },
  { name: "Joint Pain & Gout", category: "Musculoskeletal" },
  { name: "Kidney Stones (Recurrent)", category: "Urology" },
  { name: "Lichen Planus", category: "Dermatology" },
  { name: "Migraine & Cluster Headaches", category: "Neurology" },
  { name: "Nasal Polyps", category: "ENT Care" },
  { name: "Osteoarthritis", category: "Musculoskeletal" },
  { name: "PCOS & Hormonal Balance", category: "Women's Health" },
  { name: "Psoriasis", category: "Dermatology" },
  { name: "Rheumatoid Arthritis", category: "Autoimmune" },
  { name: "Sinusitis", category: "ENT Care" },
  { name: "Tonsillitis (Recurrent)", category: "Pediatric & ENT" },
  { name: "Urticaria (Hives)", category: "Dermatology" },
  { name: "Vertigo", category: "Neurology" },
  { name: "Warts & Molluscum", category: "Dermatology" },
  { name: "Youth Acne Care", category: "Dermatology" },
] as const;

const TREATMENT_STEPS: readonly StepperStep[] = [
  { id: "intake", title: "Case Intake", description: "45-min evaluation" },
  { id: "remedy", title: "Remedy Match", description: "Steroid-free globules" },
  { id: "review", title: "Follow-Up", description: "Every 3–4 weeks" },
  { id: "taper", title: "Taper & Sustain", description: "Long-term balance" },
];

const DEMO_UNDERLINE_TABS: readonly TabItem[] = [
  {
    id: "symptoms",
    label: "Symptoms & Triggers",
    icon: <StethoscopeIcon size={16} />,
    content: (
      <div className={styles.tabPreviewBox}>
        Maps thermal modalities, sleep patterns, stress triggers, and flare timing
        to establish your constitutional portrait.
      </div>
    ),
  },
  {
    id: "dosage",
    label: "Dosage Protocol",
    icon: <LeafIcon size={16} />,
    content: (
      <div className={styles.tabPreviewBox}>
        4 sweet globules dissolved under the tongue morning and evening, 20
        minutes away from meals or coffee.
      </div>
    ),
  },
  {
    id: "care-notes",
    label: "Diet Guidelines",
    icon: <InfoIcon size={16} />,
    content: (
      <div className={styles.tabPreviewBox}>
        Avoid raw onion, strong camphor balms, and peppermint toothpaste right
        before sublingual dosing for optimal absorption.
      </div>
    ),
  },
];

interface TokensAndMotionSectionProps {
  useCustomLogo: boolean;
  resolvedLogoSrc?: string;
  onToggleCustomLogo: () => void;
}

function TokensAndMotionSection({
  useCustomLogo,
  resolvedLogoSrc,
  onToggleCustomLogo,
}: TokensAndMotionSectionProps) {
  const activeLogoSrc = useCustomLogo
    ? SAMPLE_CUSTOM_LOGO_PATH
    : resolvedLogoSrc;

  return (
    <div className={styles.tabContentStack}>
      {/* Swappable BrandLogo */}
      <Reveal>
        <section id="brand" className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>01 · Brand Identity</p>
              <h2 className={styles.sectionTitle}>Swappable BrandLogo</h2>
              <p className={styles.sectionDescription}>
                Built-in leaf + globule/mortar SVG lockup that automatically
                activates{" "}
                <code className={styles.codePill}>
                  /images/homeokriti-logo.png
                </code>{" "}
                (or <code className={styles.codePill}>.jpg</code>) across
                Navbar, Footer, and MedicalClinic JSON-LD schema with zero
                cumulative layout shift.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onToggleCustomLogo}
            >
              {useCustomLogo
                ? "Restore Default SVG Mark"
                : "Simulate Custom logoSrc Swap"}
            </Button>
          </div>

          <div className={styles.logoShowcaseGrid}>
            <div className={styles.logoStage}>
              <div className={styles.logoRow}>
                <BrandLogo
                  size="sm"
                  logoSrc={activeLogoSrc}
                />
                <BrandLogo
                  size="md"
                  tagline="Holistic Homeopathy"
                  logoSrc={activeLogoSrc}
                />
                <BrandLogo
                  size="lg"
                  logoSrc={activeLogoSrc}
                />
              </div>
              <div className={styles.logoMeta}>
                <BrandLogo
                  size="md"
                  showWordmark={false}
                  logoSrc={activeLogoSrc}
                />
                <code className={styles.codePill}>
                  {activeLogoSrc
                    ? `<BrandLogo logoSrc="${activeLogoSrc}" />`
                    : "<BrandLogo /> (default SVG — drop /images/homeokriti-logo.png)"}
                </code>
              </div>
            </div>

            <div className={cn(styles.logoStage, styles.logoStageInverse)}>
              <div className={styles.logoRow}>
                <BrandLogo
                  size="md"
                  variant="inverse"
                  tagline="Clinic & Telehealth"
                  logoSrc={activeLogoSrc}
                />
                <BrandLogo
                  size="lg"
                  variant="inverse"
                  showWordmark={false}
                  logoSrc={activeLogoSrc}
                />
              </div>
              <div className={styles.logoMeta}>
                <span>Inverse Footer / Brand Header Variant</span>
                <code className={styles.inverseCodePill}>
                  variant=&quot;inverse&quot;
                </code>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Semantic Color Palette */}
      <Reveal>
        <section id="tokens" className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>02 · Theme Semantics</p>
              <h2 className={styles.sectionTitle}>
                Semantic Color Palette (Light &amp; Dark)
              </h2>
              <p className={styles.sectionDescription}>
                Every token resolves dynamically from{" "}
                <code className={styles.codePill}>_semantic.scss</code> onto{" "}
                <code className={styles.codePill}>:root</code> and{" "}
                <code className={styles.codePill}>
                  [data-theme=&quot;dark&quot;]
                </code>
                .
              </p>
            </div>
            <ThemeToggle />
          </div>

          <div className={styles.surfacePanel}>
            <div className={styles.swatchGroupGrid}>
              {COLOR_GROUPS.map((group) => (
                <div key={group.title}>
                  <p className={styles.groupLabel}>{group.title}</p>
                  <div className={styles.swatchGrid}>
                    {group.swatches.map((swatch) => (
                      <div key={swatch.token} className={styles.swatchCard}>
                        <div
                          className={cn(styles.swatchPreview, swatch.cls)}
                          aria-hidden="true"
                        />
                        <p className={styles.swatchName}>{swatch.name}</p>
                        <p className={styles.swatchToken}>{swatch.token}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.gradientCanvasGrid}>
              <div
                className={cn(
                  styles.gradientCanvasCard,
                  styles.gradientHeroMeshCard,
                )}
              >
                <div className={styles.gradientCardMeta}>
                  <Badge variant="brand" size="sm">
                    --gradient-hero-mesh
                  </Badge>
                  <p className={styles.swatchName}>
                    Hero Ambient Sage-Cream-Gold Mesh
                  </p>
                  <p className={styles.gradientCardDarkMuted}>
                    Multi-stop radial mesh combining $primary-50, $neutral-50,
                    and $secondary-50 in Light mode (deep forest-slate in Dark
                    mode).
                  </p>
                </div>
                <code className={styles.codePill}>
                  background: var(--gradient-hero-mesh)
                </code>
              </div>

              <div
                className={cn(
                  styles.gradientCanvasCard,
                  styles.gradientInverseRichCard,
                )}
              >
                <div className={styles.gradientCardMeta}>
                  <span className={styles.inverseCodePill}>
                    --gradient-inverse-rich
                  </span>
                  <p className={styles.backdropDemoTitle}>
                    Signature Inverse Rich Luxury (135deg)
                  </p>
                  <p className={styles.gradientCardMuted}>
                    Diagonal forest-emerald luxury gradient ($primary-900 via
                    $primary-800 to $secondary-900) paired with --text-on-inverse
                    and --text-on-inverse-muted.
                  </p>
                </div>
                <span className={styles.inverseCodePill}>
                  --text-on-inverse / --text-on-inverse-muted
                </span>
              </div>

              <div
                className={cn(
                  styles.gradientCanvasCard,
                  styles.bgInverseDeepCard,
                )}
              >
                <div className={styles.gradientCardMeta}>
                  <span className={styles.inverseCodePill}>
                    --bg-inverse-deep
                  </span>
                  <p className={styles.backdropDemoTitle}>
                    Deep Forest-Emerald Surface (Light &amp; Dark Inverse)
                  </p>
                  <p className={styles.gradientCardMuted}>
                    Grounded architectural inverse canvas anchoring patient
                    stories and high-contrast trust callouts in Light and Dark
                    modes.
                  </p>
                </div>
                <span className={styles.inverseCodePill}>
                  background-color: var(--bg-inverse-deep)
                </span>
              </div>

              <div
                className={cn(
                  styles.gradientCanvasCard,
                  styles.gradientGoldSheenCard,
                )}
              >
                <div className={styles.gradientCardMeta}>
                  <span className={styles.inverseCodePill}>
                    --gradient-gold-sheen
                  </span>
                  <p className={styles.backdropDemoTitle}>
                    Heritage Olive-Gold Accent Sheen
                  </p>
                  <p className={styles.gradientCardMuted}>
                    Luminous olive-gold accent strip ($secondary-500 via
                    $secondary-300) used for editorial hairlines, gold borders,
                    and pillar highlights.
                  </p>
                </div>
                <div className={styles.gradientSheenBar} aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Self-hosted Roboto Typography Scale */}
      <Reveal>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>03 · Self-Hosted Typography</p>
              <h2 className={styles.sectionTitle}>
                Roboto Type Scale &amp; Weights
              </h2>
              <p className={styles.sectionDescription}>
                Bundled at build time via{" "}
                <code className={styles.codePill}>next/font/google</code> bound
                to <code className={styles.codePill}>--font-roboto</code>{" "}
                (weights 300, 400, 500, 700).
              </p>
            </div>
          </div>

          <div className={styles.surfacePanel}>
            <div className={styles.weightGrid}>
              {ROBOTO_WEIGHTS.map((item) => (
                <div key={item.weight} className={styles.weightCard}>
                  <span className={cn(styles.weightSample, item.cls)}>Aa</span>
                  <p className={styles.swatchName}>
                    Roboto {item.label} ({item.weight})
                  </p>
                  <p className={styles.swatchToken}>weight: {item.weight}</p>
                </div>
              ))}
            </div>

            <div className={styles.typeScaleList}>
              {TYPE_SCALE.map((entry) => (
                <div key={entry.token} className={styles.typeScaleRow}>
                  <p className={entry.cls}>{entry.sample}</p>
                  <div className={styles.typeScaleMeta}>
                    <span>{entry.token}</span>
                    <span>{entry.spec}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 4px Spacing, Radii & Motion Engine */}
      <Reveal>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>
                04 · Baseline Geometry &amp; Motion Engine
              </p>
              <h2 className={styles.sectionTitle}>
                4px Spacing, Border-Radius &amp; Micro-Animations
              </h2>
            </div>
          </div>

          <div className={styles.tokensSplit}>
            <div className={styles.surfacePanel}>
              <p className={styles.groupLabel}>4px Spacing Scale</p>
              <div className={styles.spacingList}>
                {SPACING_TOKENS.map((item) => (
                  <div key={item.token} className={styles.spacingRow}>
                    <span className={styles.spacingToken}>{item.token}</span>
                    <span className={styles.spacingPx}>{item.px}</span>
                    <div
                      className={cn(styles.spacingBar, item.cls)}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.surfacePanel}>
              <p className={styles.groupLabel}>4px-Multiple Radii</p>
              <div className={styles.radiusGrid}>
                {RADIUS_TOKENS.map((item) => (
                  <div key={item.token} className={styles.radiusCard}>
                    <div
                      className={cn(styles.radiusBox, item.cls)}
                      aria-hidden="true"
                    />
                    <span className={styles.swatchName}>{item.px}</span>
                    <span className={styles.swatchToken}>{item.token}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.motionGrid}>
            <div className={styles.motionDemoCard}>
              <Badge variant="brand" size="sm">
                @include card-hover-lift
              </Badge>
              <p className={styles.swatchName}>Smooth Elevation &amp; Lift</p>
              <p className={styles.sectionDescription}>
                Hover this surface to test{" "}
                <code className={styles.codePill}>--easing-smooth</code>{" "}
                (250ms) and reduced-motion safety.
              </p>
            </div>

            <div className={styles.motionDemoCard}>
              <Badge variant="success" size="sm">
                @include healing-pulse-ring
              </Badge>
              <div className={styles.pulseNodeWrap}>
                <span className={styles.pulseNode}>01</span>
                <div>
                  <p className={styles.swatchName}>Healing Pulse Ring</p>
                  <p className={styles.sectionDescription}>
                    Active stage &amp; booking step beacon.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.motionDemoCard}>
              <Badge variant="accent" size="sm">
                &lt;Reveal /&gt; + Shimmer
              </Badge>
              <p className={styles.swatchName}>
                Duration Tokens (150–600ms)
              </p>
              <Skeleton variant="text" lines={2} />
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

interface CoreUIAtomsSectionProps {
  backdropIntensity: BotanicalBackdropIntensity;
  onBackdropIntensityChange: (level: BotanicalBackdropIntensity) => void;
  isButtonLoading: boolean;
  onLoadingDemo: () => void;
  patientName: string;
  onPatientNameChange: (value: string) => void;
  floatingPhone: string;
  onFloatingPhoneChange: (value: string) => void;
  utrPreview: string;
  onUtrPreviewChange: (value: string) => void;
  screenshotPreviewConfirmed: boolean;
  onScreenshotPreviewConfirmedChange: (checked: boolean) => void;
  courierPreview: CourierAddressValue;
  onCourierPreviewChange: (next: CourierAddressValue) => void;
  consultationType: string;
  onConsultationTypeChange: (value: string) => void;
  locationType: string;
  onLocationTypeChange: (value: string) => void;
  onOpenDialog: () => void;
  onOpenDrawer: () => void;
  currentStep: number;
  onCurrentStepChange: (step: number | ((prev: number) => number)) => void;
  showDismissibleAlert: boolean;
  onShowDismissibleAlertChange: (show: boolean) => void;
  selectedPillar: string;
  onSelectedPillarChange: (pillar: string) => void;
  pillarCounts: Partial<Record<string, number>>;
  selectedLetter: string;
  onSelectedLetterChange: (letter: string) => void;
  availableLetters: string[];
  letterCounts: Record<string, number>;
  filteredConditions: readonly { name: string; category: string }[];
}

function CoreUIAtomsSection({
  backdropIntensity,
  onBackdropIntensityChange,
  isButtonLoading,
  onLoadingDemo,
  patientName,
  onPatientNameChange,
  floatingPhone,
  onFloatingPhoneChange,
  utrPreview,
  onUtrPreviewChange,
  screenshotPreviewConfirmed,
  onScreenshotPreviewConfirmedChange,
  courierPreview,
  onCourierPreviewChange,
  consultationType,
  onConsultationTypeChange,
  locationType,
  onLocationTypeChange,
  onOpenDialog,
  onOpenDrawer,
  currentStep,
  onCurrentStepChange,
  showDismissibleAlert,
  onShowDismissibleAlertChange,
  selectedPillar,
  onSelectedPillarChange,
  pillarCounts,
  selectedLetter,
  onSelectedLetterChange,
  availableLetters,
  letterCounts,
  filteredConditions,
}: CoreUIAtomsSectionProps) {
  const [selectedZonePin, setSelectedZonePin] = useState<string>("121005");
  const activeZoneSample =
    SAMPLE_COURIER_ZONES.find((item) => item.pincode === selectedZonePin) ??
    SAMPLE_COURIER_ZONES[0];
  const activeZoneEstimate = estimateCourierByPincode(
    activeZoneSample.pincode,
  );

  return (
    <div className={styles.tabContentStack}>
      {/* Icon Grid */}
      <Reveal>
        <section id="icons" className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>05 · Iconography</p>
              <h2 className={styles.sectionTitle}>
                Unified SVG Icon Library ({ICON_ENTRIES.length} Icons)
              </h2>
              <p className={styles.sectionDescription}>
                24&times;24 viewBox,{" "}
                <code className={styles.codePill}>
                  strokeWidth=&quot;1.75&quot;
                </code>
                , round caps &amp; joins, inheriting{" "}
                <code className={styles.codePill}>currentColor</code>.
              </p>
            </div>
          </div>

          <div className={styles.iconGrid}>
            {ICON_ENTRIES.map(({ name, Icon }) => (
              <div key={name} className={styles.iconTile}>
                <Icon size={24} />
                <span className={styles.iconName}>{name}</span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Curated Photography Cards */}
      <Reveal>
        <section id="media" className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>06 · Media Assets &amp; Fallback</p>
              <h2 className={styles.sectionTitle}>
                Curated Clinical Photography ({MEDIA_ASSET_LIST.length} Assets + SVG Fallback)
              </h2>
              <p className={styles.sectionDescription}>
                Royalty-free Unsplash &amp; Pexels clinical assets rendered via{" "}
                <code className={styles.codePill}>ClinicalImage</code> with automatic
                fallback to{" "}
                <code className={styles.codePill}>{CLINICAL_IMAGE_FALLBACK}</code>.
              </p>
            </div>
          </div>

          <div className={styles.mediaGrid}>
            <Card
              hoverable
              elevation="md"
              image={{
                src: CLINICAL_IMAGE_FALLBACK,
                alt: "Homeokriti Clinical Care botanical SVG fallback frame",
                aspectRatio: "16/9",
                overlayBadge: (
                  <Badge variant="gold" size="sm">
                    Local SVG Fallback
                  </Badge>
                ),
              }}
              eyebrow="Resilient Fallback"
              title="ClinicalImage Fallback Guard"
              footer={
                <span className={styles.mediaFooterLabel}>
                  <span>Zero Broken Image States</span>
                  <ShieldCheckIcon size={16} />
                </span>
              }
            >
              <p>
                Automatically swaps to the local Homeokriti botanical SVG frame
                if an external image request fails or renders offline.
              </p>
            </Card>
            {MEDIA_ASSET_LIST.slice(0, 8).map((asset) => (
              <Card
                key={asset.id}
                hoverable
                elevation="md"
                image={{
                  src: asset.src,
                  alt: asset.alt,
                  aspectRatio: asset.aspectRatio,
                  objectPosition: asset.objectPosition,
                  overlayBadge: (
                    <Badge variant="brand" size="sm">
                      {asset.category}
                    </Badge>
                  ),
                }}
                eyebrow={asset.category}
                title={asset.title}
                footer={
                  <span className={styles.mediaFooterLabel}>
                    <span>
                      {asset.width}&times;{asset.height}px
                    </span>
                    <ArrowRightIcon size={16} />
                  </span>
                }
              >
                <p>{asset.caption}</p>
              </Card>
            ))}
          </div>
        </section>
      </Reveal>

      {/* BotanicalBackdrop — 4 Custom Line-Art Variants */}
      <Reveal>
        <section id="botanical-backdrops" className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>
                06B · Bespoke Botanical &amp; Globule Art
              </p>
              <h2 className={styles.sectionTitle}>
                BotanicalBackdrop Component (4 Variants)
              </h2>
              <p className={styles.sectionDescription}>
                Ultra-subtle inline SVG medicinal leaves, mortar contours, and
                globule orbits rendered with{" "}
                <code className={styles.codePill}>pointer-events: none</code>{" "}
                within calibrated{" "}
                <code className={styles.codePill}>0.05–0.12</code> opacity.
              </p>
            </div>

            <div
              role="group"
              aria-label="BotanicalBackdrop opacity intensity"
              className={styles.intensitySwitch}
            >
              {(["subtle", "default", "balanced"] as const).map((level) => (
                <Button
                  key={level}
                  variant={backdropIntensity === level ? "primary" : "outline"}
                  size="sm"
                  onClick={() => onBackdropIntensityChange(level)}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>

          <div className={styles.backdropGrid}>
            {BOTANICAL_BACKDROP_SHOWCASE.map((item) => (
              <div
                key={item.variant}
                className={cn(styles.backdropDemoCard, item.cardCls)}
              >
                <BotanicalBackdrop
                  variant={item.variant}
                  tone={item.tone}
                  intensity={backdropIntensity}
                />
                <div className={styles.backdropDemoContent}>
                  <code
                    className={
                      item.tone === "inverse"
                        ? styles.inverseCodePill
                        : styles.codePill
                    }
                  >
                    variant=&quot;{item.variant}&quot;
                  </code>
                  <h3 className={styles.backdropDemoTitle}>{item.title}</h3>
                  <p className={styles.backdropDemoNote}>{item.description}</p>
                </div>
                <div className={styles.backdropDemoContent}>
                  <span className={styles.backdropDemoNote}>
                    {item.surfaceLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Buttons, Badges & Form Controls */}
      <Reveal>
        <section id="controls" className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>07 · Form &amp; Action Atoms</p>
              <h2 className={styles.sectionTitle}>
                Buttons, Badges &amp; Form Controls
              </h2>
            </div>
          </div>

          <div className={styles.controlStack}>
            <div className={styles.surfacePanel}>
              <p className={styles.groupLabel}>
                Button Variants, Sizes, Icons &amp; States
              </p>
              <div className={styles.controlStack}>
                <div className={styles.controlRow}>
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="primary" disabled>
                    Disabled
                  </Button>
                  <Button
                    variant="primary"
                    isLoading={isButtonLoading}
                    leadingIcon={<CalendarIcon size={16} />}
                    onClick={onLoadingDemo}
                  >
                    {isButtonLoading ? "Booking..." : "Test Loading State"}
                  </Button>
                </div>

                <div className={styles.controlRow}>
                  <Button
                    variant="primary"
                    size="sm"
                    leadingIcon={<PhoneIcon size={14} />}
                  >
                    Small Action
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    leadingIcon={<VideoIcon size={16} />}
                  >
                    Medium Video Visit
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    leadingIcon={<WhatsAppIcon size={18} />}
                    trailingIcon={<ArrowRightIcon size={18} />}
                  >
                    Large Clinic CTA
                  </Button>
                  <ButtonLink
                    href="/treatments"
                    variant="outline"
                    size="md"
                    leadingIcon={<BookOpenIcon size={16} />}
                    trailingIcon={<ArrowRightIcon size={16} />}
                  >
                    ButtonLink Route CTA
                  </ButtonLink>
                  <ButtonLink
                    href={CLINIC_CONFIG.whatsAppHref}
                    external
                    variant="ghost"
                    size="sm"
                    leadingIcon={<WhatsAppIcon size={14} />}
                    trailingIcon={<ExternalLinkIcon size={14} />}
                  >
                    External ButtonLink
                  </ButtonLink>
                </div>
              </div>
            </div>

            <div className={styles.surfacePanel}>
              <p className={styles.groupLabel}>Clinical Badges</p>
              <div className={styles.controlRow}>
                <Badge variant="brand" icon={<LeafIcon size={14} />}>
                  Brand · Constitutional
                </Badge>
                <Badge variant="accent" icon={<SparklesIcon size={14} />}>
                  Accent · Holistic Plan
                </Badge>
                <Badge variant="gold" icon={<ShieldCheckIcon size={14} />}>
                  Gold · Integrative Supportive Care
                </Badge>
                <Badge variant="success" dot>
                  Success · Active Protocol
                </Badge>
                <Badge variant="warning" icon={<ClockIcon size={14} />}>
                  Warning · Follow-Up Due
                </Badge>
                <Badge variant="error" icon={<AlertCircleIcon size={14} />}>
                  Error · Contraindication
                </Badge>
                <Badge variant="info" icon={<ShieldCheckIcon size={14} />}>
                  Info · Verified Clinic
                </Badge>
                <Badge variant="brand" size="sm" dot>
                  Compact Small
                </Badge>
              </div>
            </div>

            <div className={styles.surfacePanel}>
              <p className={styles.groupLabel}>
                Input, Textarea &amp; Custom Select (All States)
              </p>
              <div className={styles.formGrid}>
                <Input
                  label="Default & Focusable Input"
                  placeholder="Search chronic conditions or remedies..."
                  leadingIcon={<SearchIcon size={18} />}
                  helperText="Hover or focus to inspect border and focus-ring tokens."
                />

                <Input
                  label="Filled & Verified State"
                  value={patientName}
                  onChange={(event) => onPatientNameChange(event.target.value)}
                  filled
                  leadingIcon={<StethoscopeIcon size={18} />}
                  trailingIcon={<CheckCircleIcon size={18} />}
                  helperText="Live controlled input showing filled surface treatment."
                />

                <Input
                  label="Error Validation State"
                  required
                  defaultValue="patient@invalid"
                  leadingIcon={<AlertCircleIcon size={18} />}
                  error="Please enter a valid patient email address."
                />

                <Input
                  label="Floating Label (Phone Number)"
                  labelVariant="floating"
                  type="tel"
                  value={floatingPhone}
                  onChange={(event) => onFloatingPhoneChange(event.target.value)}
                  placeholder={CLINIC_CONFIG.phoneDisplay}
                  leadingIcon={<PhoneIcon size={18} />}
                  helperText="Click or type to animate the floating label."
                />

                <Input
                  label="Disabled Input State"
                  disabled
                  defaultValue="Clinic Code · HK-FBD-NIT"
                  leadingIcon={<MapPinIcon size={18} />}
                />

                <Select
                  label="Accessible Custom Select"
                  required
                  options={CONSULTATION_OPTIONS}
                  value={consultationType}
                  onChange={onConsultationTypeChange}
                  leadingIcon={<StethoscopeIcon size={18} />}
                  helperText="Supports keyboard arrows, Home/End, Escape, and typeahead."
                />

                <Select
                  label="Select Error State"
                  options={LOCATION_OPTIONS}
                  value=""
                  onChange={() => {}}
                  placeholder="Choose clinic or video mode"
                  error="Please select a consultation mode to continue."
                />

                <Select
                  label="Select Disabled State"
                  options={LOCATION_OPTIONS}
                  value={locationType}
                  onChange={onLocationTypeChange}
                  disabled
                  leadingIcon={<MapPinIcon size={18} />}
                />

                <Textarea
                  label="Patient Chief Complaint (Top Label + Count)"
                  placeholder="Describe primary symptoms, thermal modalities, and duration..."
                  showCount
                  maxLength={240}
                  helperText="Used in digital case-taking intake forms."
                />

                <Textarea
                  label="Clinical Notes (Floating Label + Error)"
                  labelVariant="floating"
                  defaultValue="Sensitivity to cold drafts since 2 weeks"
                  error="Please attach potency history before saving chart notes."
                />
              </div>
            </div>

            <div id="upi-payment" className={styles.surfacePanel}>
              <p className={styles.groupLabel}>
                UpiQrPaymentCard, CourierAddressForm &amp; Clinic Desk Payment Badges
              </p>
              <div className={styles.controlStack}>
                <div className={styles.controlRow}>
                  <Badge
                    variant="accent"
                    size="sm"
                    icon={<MapPinIcon size={12} />}
                  >
                    {IN_CLINIC_MODE_DISPLAY}
                  </Badge>
                  <Badge
                    variant="info"
                    size="sm"
                    icon={<VideoIcon size={12} />}
                  >
                    Video Call
                  </Badge>
                  <Badge variant="gold" size="sm">
                    Online Fee: ₹{DESIGN_SYSTEM_VIDEO_FEE}
                  </Badge>
                  <Badge
                    variant="warning"
                    size="sm"
                    icon={<ShieldCheckIcon size={12} />}
                  >
                    UPI Pending
                  </Badge>
                  <Badge
                    variant="warning"
                    size="sm"
                    icon={<ShieldCheckIcon size={12} />}
                  >
                    UTR Submitted
                  </Badge>
                  <Badge
                    variant="success"
                    size="sm"
                    icon={<ShieldCheckIcon size={12} />}
                  >
                    Verified
                  </Badge>
                  <Badge
                    variant="info"
                    size="sm"
                    icon={<TruckIcon size={12} />}
                  >
                    Doorstep Courier
                  </Badge>
                </div>

                <UpiQrPaymentCard
                  upiId={DESIGN_SYSTEM_UPI_CONFIG.upiId}
                  upiName={DESIGN_SYSTEM_UPI_CONFIG.upiName}
                  feeInr={DESIGN_SYSTEM_VIDEO_FEE}
                  referenceNote="HK-DEMO-98765"
                  utrValue={utrPreview}
                  onUtrChange={onUtrPreviewChange}
                  paymentScreenshotWhatsAppUrl={
                    DESIGN_SYSTEM_SCREENSHOT_WHATSAPP_URL
                  }
                  onScreenshotWhatsAppClick={() =>
                    onScreenshotPreviewConfirmedChange(true)
                  }
                  screenshotConfirmed={screenshotPreviewConfirmed}
                  onScreenshotConfirmedChange={
                    onScreenshotPreviewConfirmedChange
                  }
                  internationalWhatsAppUrl={DESIGN_SYSTEM_INTL_WHATSAPP_URL}
                />

                <CourierAddressForm
                  value={courierPreview}
                  onChange={onCourierPreviewChange}
                />
              </div>
            </div>

            <div id="courier-estimator" className={styles.surfacePanel}>
              <p className={styles.groupLabel}>
                CourierEstimatorCard — Instant PIN-Code Zone Preview (Origin: NIT Faridabad 121005)
              </p>
              <div className={styles.controlStack}>
                <div
                  role="group"
                  aria-label="Sample Indian PIN codes by courier zone"
                  className={styles.controlRow}
                >
                  {SAMPLE_COURIER_ZONES.map((zone) => (
                    <Button
                      key={zone.pincode}
                      variant={
                        selectedZonePin === zone.pincode
                          ? "primary"
                          : "outline"
                      }
                      size="sm"
                      onClick={() => setSelectedZonePin(zone.pincode)}
                    >
                      {zone.shortLabel}
                    </Button>
                  ))}
                </div>

                <CourierEstimatorCard
                  estimate={activeZoneEstimate}
                  city={activeZoneSample.city}
                  state={activeZoneSample.state}
                />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Remaining Core Molecules */}
      <Reveal>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>
                08 · Clinical Feedback &amp; Navigation Molecules
              </p>
              <h2 className={styles.sectionTitle}>
                Modal, Drawer, Tabs, PrivacyAvatar, Stepper, Tooltips &amp;
                Skeletons
              </h2>
            </div>
          </div>

          <div className={styles.moleculesGrid}>
            <div className={styles.surfacePanel}>
              <p className={styles.groupLabel}>
                Modal Dialog &amp; Slide-Over Drawer
              </p>
              <div className={styles.controlRow}>
                <Button
                  variant="primary"
                  leadingIcon={<CalendarIcon size={16} />}
                  onClick={onOpenDialog}
                >
                  Open Booking Dialog
                </Button>
                <Button
                  variant="outline"
                  leadingIcon={<MenuIcon size={16} />}
                  onClick={onOpenDrawer}
                >
                  Open Slide-Over Drawer
                </Button>
              </div>
            </div>

            <div className={styles.surfacePanel}>
              <p className={styles.groupLabel}>
                SEO Breadcrumbs &amp; Verified RatingStars
              </p>
              <div className={styles.controlStack}>
                <Breadcrumbs
                  items={[
                    { label: "Home", href: "/" },
                    { label: "A–Z Treatments", href: "/treatments" },
                    { label: "Skin & Psoriasis Care" },
                  ]}
                />
                <div className={styles.controlRow}>
                  <RatingStars rating={5} size="md" showValue verified />
                  <RatingStars
                    rating={4}
                    size="sm"
                    showValue
                    verified
                    verifiedLabel="Verified Outcome"
                  />
                </div>
              </div>
            </div>

            <div className={styles.surfacePanel}>
              <p className={styles.groupLabel}>
                PrivacyAvatar (Blurred Frosted Protection vs. Unblurred &amp;
                Initials)
              </p>
              <div className={styles.avatarRow}>
                <div className={styles.avatarCaption}>
                  <PrivacyAvatar
                    src={PATIENT_AVATARS.femaleYoung.src}
                    alt={PATIENT_AVATARS.femaleYoung.alt}
                    blurred
                    size="xl"
                  />
                  <span className={styles.swatchToken}>blurred (xl)</span>
                </div>
                <div className={styles.avatarCaption}>
                  <PrivacyAvatar
                    src={PATIENT_AVATARS.maleAdult.src}
                    alt={PATIENT_AVATARS.maleAdult.alt}
                    blurred
                    size="lg"
                  />
                  <span className={styles.swatchToken}>blurred (lg)</span>
                </div>
                <div className={styles.avatarCaption}>
                  <PrivacyAvatar
                    src={PATIENT_AVATARS.femaleProfessional.src}
                    alt="Unblurred practitioner preview"
                    blurred={false}
                    size="lg"
                  />
                  <span className={styles.swatchToken}>unblurred</span>
                </div>
                <div className={styles.avatarCaption}>
                  <PrivacyAvatar
                    alt="Initials fallback avatar"
                    initials="SK"
                    blurred={false}
                    size="md"
                  />
                  <span className={styles.swatchToken}>initials</span>
                </div>
              </div>
            </div>

            <div className={styles.surfacePanel}>
              <p className={styles.groupLabel}>
                Accessible Hover &amp; Focus Tooltips
              </p>
              <div className={styles.controlRow}>
                <Tooltip
                  placement="top"
                  content="100% steroid-free constitutional prescribing"
                >
                  <Button variant="outline" size="sm">
                    Hover / Focus Top
                  </Button>
                </Tooltip>
                <Tooltip
                  placement="bottom"
                  content="Available for clinic & video follow-ups"
                >
                  <Button variant="ghost" size="sm">
                    Hover Bottom
                  </Button>
                </Tooltip>
                <Tooltip
                  placement="right"
                  content="Confidential encrypted case notes"
                >
                  <Badge variant="info" icon={<LockIcon size={12} />}>
                    Privacy Tip
                  </Badge>
                </Tooltip>
              </div>
            </div>
          </div>

          <div className={styles.surfacePanel}>
            <p className={styles.groupLabel}>
              ProofNearCta Molecule (Blurred Avatar, 4.9★ Verified Pill &amp;
              Condition-Matched Quote)
            </p>
            <div className={styles.moleculesGrid}>
              <ProofNearCta />
              <ProofNearCta
                disease={DISEASES.find((item) => item.slug === "psoriasis") ?? DISEASES[0]}
                compact
              />
            </div>
          </div>

          <div className={styles.surfacePanel}>
            <p className={styles.groupLabel}>
              Animated Underline Tabs (with Keyboard Arrows)
            </p>
            <Tabs
              items={DEMO_UNDERLINE_TABS}
              variant="underline"
              ariaLabel="Clinical protocol tabs"
            />
          </div>

          <div className={styles.surfacePanel}>
            <div className={styles.sectionHeader}>
              <div>
                <p className={styles.groupLabel}>
                  Multi-Step Progress Stepper (Interactive)
                </p>
              </div>
              <div className={styles.controlRow}>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentStep === 0}
                  onClick={() => onCurrentStepChange((prev) => Math.max(0, prev - 1))}
                >
                  Prev Step
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  disabled={currentStep === TREATMENT_STEPS.length - 1}
                  onClick={() =>
                    onCurrentStepChange((prev) =>
                      Math.min(TREATMENT_STEPS.length - 1, prev + 1),
                    )
                  }
                >
                  Next Step
                </Button>
              </div>
            </div>

            <Stepper
              steps={TREATMENT_STEPS}
              currentStep={currentStep}
              onStepClick={onCurrentStepChange}
            />
          </div>

          <div className={styles.surfacePanel}>
            <p className={styles.groupLabel}>Clinical AlertBanners</p>
            <div className={styles.controlStack}>
              <AlertBanner variant="brand" title="Constitutional Intake Note">
                Bring prior lab reports or dermatology prescriptions so your
                remedy tapering schedule is calibrated accurately.
              </AlertBanner>
              <AlertBanner variant="info" title="Diet & Remedy Storage">
                Keep vials away from direct sunlight, camphor, and menthol
                aromatics to maintain full bio-energetic potency.
              </AlertBanner>
              <AlertBanner variant="success" title="Remedy Kit Dispatched">
                Your 30-day constitutional protocol has cleared quality review
                and is scheduled for courier delivery tomorrow.
              </AlertBanner>
              {showDismissibleAlert ? (
                <AlertBanner
                  variant="warning"
                  title="Avoid Antidoting Substances"
                  dismissible
                  onDismiss={() => onShowDismissibleAlertChange(false)}
                >
                  Maintain a 20-minute gap before and after taking sweet globules
                  from coffee, mint, or spiced meals.
                </AlertBanner>
              ) : (
                <div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onShowDismissibleAlertChange(true)}
                  >
                    Restore Dismissible Warning Banner
                  </Button>
                </div>
              )}
            </div>
          </div>

          <div className={styles.surfacePanel}>
            <p className={styles.groupLabel}>
              Loading Shimmer Skeletons (Semantic Surface Tokens)
            </p>
            <div className={styles.skeletonGrid}>
              <Skeleton variant="card" />
              <div className={styles.controlStack}>
                <Skeleton variant="text" lines={4} />
                <Skeleton variant="rectangular" />
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Accordions & A-Z Alphabet Filter */}
      <Reveal>
        <section id="patterns" className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>09 · FAQ &amp; Filtering</p>
              <h2 className={styles.sectionTitle}>
                Semantic Accordions &amp; A&ndash;Z Disease Filter
              </h2>
            </div>
          </div>

          <div className={styles.controlStack}>
            <Accordion
              items={ACCORDION_ITEMS}
              defaultOpenIds={["case-taking"]}
            />

            <div className={styles.surfacePanel}>
              <div className={styles.sectionHeader}>
                <div>
                  <p className={styles.groupLabel}>
                    PillarFilter Chips &amp; Interactive A&ndash;Z Condition Browser
                  </p>
                  <p className={styles.sectionDescription}>
                    Active Care Pillar:{" "}
                    <strong>{selectedPillar}</strong>. Letters without matching
                    clinical guides in this mini preview render disabled. Showing{" "}
                    <strong>{filteredConditions.length}</strong>{" "}
                    {filteredConditions.length === 1
                      ? "condition"
                      : "conditions"}
                    {selectedLetter !== ALL_FILTER_VALUE
                      ? ` starting with "${selectedLetter}"`
                      : ""}
                    .
                  </p>
                </div>
              </div>

              <PillarFilter
                selected={selectedPillar}
                onSelect={onSelectedPillarChange}
                counts={pillarCounts}
              />

              <AlphabetFilter
                selected={selectedLetter}
                onSelect={onSelectedLetterChange}
                availableLetters={availableLetters}
                counts={letterCounts}
              />

              <div className={styles.conditionList}>
                {filteredConditions.map((condition) => (
                  <div key={condition.name} className={styles.conditionCard}>
                    <div>
                      <p className={styles.conditionTitle}>{condition.name}</p>
                      <p className={styles.conditionCategory}>
                        {condition.category}
                      </p>
                    </div>
                    <Badge variant="brand" size="sm">
                      Guide
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}

const JOURNEY_PREVIEW_SLUGS = [
  "psoriasis",
  "pcod-pcos",
  "cancer-supportive-care",
] as const;

function AnimatedStorytellingSection({
  diseases,
  stories,
  onOpenBookingModal,
}: {
  diseases: readonly DiseaseCondition[];
  stories: readonly PatientTestimonial[];
  onOpenBookingModal: (slug?: string) => void;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string>(
    JOURNEY_PREVIEW_SLUGS[0],
  );
  const previewDisease =
    diseases.find((item) => item.slug === selectedSlug) ??
    diseases.find((item) => item.slug === "psoriasis") ??
    diseases[0] ??
    DISEASES[0];
  const previewStory = computeFeaturedTestimonialForDisease(
    stories,
    previewDisease,
  );

  return (
    <div className={styles.tabContentStack}>
      <HealingStorySection />

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>
              08B · Interactive Disease Page Storytelling
            </p>
            <h2 className={styles.sectionTitle}>
              DiseaseJourneyView &amp; 3-Phase Roadmap Stepper
            </h2>
            <p className={styles.sectionDescription}>
              Interactive condition narrative powering every{" "}
              <code className={styles.codePill}>/treatments/[slug]</code>{" "}
              page: Sticky Chapter Jump Bar, Interactive Symptom Cards,
              Suppression vs. Constitutional Comparison, Clickable 3-Phase
              Roadmap, Botanical Teal{" "}
              <code className={styles.codePill}>AlertBanner</code>, Diet Grid,
              and Blurred Patient Story.
            </p>
          </div>

          <div
            role="group"
            aria-label="Select condition preview"
            className={styles.intensitySwitch}
          >
            {JOURNEY_PREVIEW_SLUGS.map((slug) => {
              const item = diseases.find((d) => d.slug === slug);
              if (!item) return null;
              return (
                <Button
                  key={slug}
                  variant={selectedSlug === slug ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setSelectedSlug(slug)}
                >
                  {item.name}
                </Button>
              );
            })}
          </div>
        </div>

        <DiseaseJourneyView
          key={previewDisease.slug}
          disease={previewDisease}
          relatedStory={previewStory}
          onBookCondition={onOpenBookingModal}
          preview
        />
      </section>
    </div>
  );
}

interface SectionOrganismsSectionProps {
  useCustomLogo: boolean;
  resolvedLogoSrc?: string;
  diseases: readonly DiseaseCondition[];
  stories: readonly PatientTestimonial[];
  testimonialsInversePreview: boolean;
  onToggleTestimonialsSurface: () => void;
  sampleShowcaseDiseases: readonly DiseaseCondition[];
  onOpenBookingModal: (slug?: string) => void;
}

function SectionOrganismsSection({
  useCustomLogo,
  resolvedLogoSrc,
  diseases,
  stories,
  testimonialsInversePreview,
  onToggleTestimonialsSurface,
  sampleShowcaseDiseases,
  onOpenBookingModal,
}: SectionOrganismsSectionProps) {
  const activeLogoSrc = useCustomLogo
    ? SAMPLE_CUSTOM_LOGO_PATH
    : resolvedLogoSrc;

  return (
    <div className={styles.tabContentStack}>
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>09B · Global Navigation &amp; Booking</p>
            <h2 className={styles.sectionTitle}>Navbar &amp; ConsultationModal</h2>
            <p className={styles.sectionDescription}>
              Responsive sticky header organism with swappable BrandLogo,
              A&ndash;Z navigation links, ThemeToggle, and mobile menu drawer,
              paired with the live API-backed ConsultationModal (BookingModal)
              flow: In-Clinic Visit ({IN_CLINIC_MODE_DISPLAY}, no public fee),
              ₹{DESIGN_SYSTEM_VIDEO_FEE} Online Video Consultation (India) with
              consultation-only disclaimer, Unified Slot Pool, Conditional
              Medicine Courier Address, Zero-Fee UPI QR + WhatsApp screenshot,
              Google Calendar / .ics export, and WhatsApp address correction.
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            leadingIcon={<CalendarIcon size={16} />}
            onClick={() => onOpenBookingModal("psoriasis")}
          >
            Open Booking Drawer
          </Button>
        </div>
        <Navbar
          preview
          logoSrc={activeLogoSrc}
          onBookConsultation={() => onOpenBookingModal()}
        />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>09C · Signature Hero</p>
            <h2 className={styles.sectionTitle}>
              HeroSection (Mesh, BotanicalAura &amp; Editorial Trust Card)
            </h2>
            <p className={styles.sectionDescription}>
              Asymmetric editorial hero framed on{" "}
              <code className={styles.codePill}>--gradient-hero-mesh</code> with{" "}
              <code className={styles.codePill}>BotanicalBackdrop</code> and the
              floating clinical trust card.
            </p>
          </div>
        </div>
        <HeroSection
          diseaseCount={diseases.length}
          onBookConsultation={() => onOpenBookingModal()}
        />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>
              09D · Signature Inverse Showcase
            </p>
            <h2 className={styles.sectionTitle}>
              HomeokritiMethodSection (4-Pillar Editorial Canvas)
            </h2>
            <p className={styles.sectionDescription}>
              Rich inverse forest-emerald organism styled on{" "}
              <code className={styles.codePill}>--gradient-inverse-rich</code>{" "}
              with{" "}
              <code className={styles.codePill}>
                BotanicalBackdrop variant=&quot;inverse-filigree&quot;
              </code>{" "}
              and heritage gold sheen accents.
            </p>
          </div>
        </div>
        <HomeokritiMethodSection />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>
              09E · Privacy-First Testimonials Surface Modes
            </p>
            <h2 className={styles.sectionTitle}>
              DiseaseTestimonialsSection (Default vs. --bg-inverse-deep)
            </h2>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleTestimonialsSurface}
          >
            {testimonialsInversePreview
              ? "Preview Default Cream Surface"
              : "Preview Inverse Forest Surface"}
          </Button>
        </div>
        <DiseaseTestimonialsSection
          stories={stories}
          surface={testimonialsInversePreview ? "inverse" : "default"}
        />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>
              09F · Critical &amp; Growth Showcase
            </p>
            <h2 className={styles.sectionTitle}>
              SupportiveCareShowcaseSection (Inverse Forest &amp; Gold Badges)
            </h2>
            <p className={styles.sectionDescription}>
              Inverse deep-forest organism highlighting Oncology Supportive Care,
              Diabetes, Hypertension, Weight Management, Height Growth, and Dope-Free
              Sports Recovery.
            </p>
          </div>
        </div>
        <SupportiveCareShowcaseSection diseases={diseases} />
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>
              09G · Physician Authority &amp; Differentiators
            </p>
            <h2 className={styles.sectionTitle}>
              AboutDoctorSection &amp; &ldquo;Why Homeokriti&rdquo; (5 Pillars)
            </h2>
            <p className={styles.sectionDescription}>
              Combines Dr. Kritika Sharma&apos;s (BHMS, Panjab University,
              Chandigarh) clinical authority with 5 genuine differentiators and
              unified In-Clinic / ₹100 Video booking actions.
            </p>
          </div>
        </div>
        <AboutDoctorSection
          diseaseCount={diseases.length}
          onBookConsultation={() => onOpenBookingModal()}
        />
      </section>

      <ConversionCTASection onBookConsultation={() => onOpenBookingModal()} />

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>
              09G · Reusable Route Organisms
            </p>
            <h2 className={styles.sectionTitle}>
              ConditionCard, ConditionBookingCard, PatientStoryCard &amp; AzQuickBar
            </h2>
            <p className={styles.sectionDescription}>
              Shared organisms styled via single-source{" "}
              <code className={styles.codePill}>_layouts.scss</code> tokens and
              wired directly to global{" "}
              <code className={styles.codePill}>BookingContext</code> pre-selection.
            </p>
          </div>
        </div>

        <div className="hk-conditions-grid">
          {sampleShowcaseDiseases.map((disease) => (
            <ConditionCard key={disease.slug} disease={disease} />
          ))}
        </div>

        <AzQuickBar diseaseCount={diseases.length} />

        <div className="hk-detail-layout">
          <div className="hk-detail-article">
            <PatientStoryCard story={stories[0] ?? PATIENT_STORIES[0]} />
          </div>
          <ConditionBookingCard
            conditionSlug={sampleShowcaseDiseases[1]?.slug ?? "cancer-supportive-care"}
            conditionName={
              sampleShowcaseDiseases[1]?.name ?? "Cancer Supportive & Palliative Care"
            }
            category={
              sampleShowcaseDiseases[1]?.pillar ?? "Critical & Supportive Care"
            }
            careType={
              sampleShowcaseDiseases[1]?.careType ?? "Integrative Supportive Care"
            }
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>
              09H · Above-the-Fold Doctor Authority &amp; Proof Near CTA
            </p>
            <h2 className={styles.sectionTitle}>
              DoctorAuthorityBar (3-Step Consultation Strip) &amp; ProofNearCta
            </h2>
            <p className={styles.sectionDescription}>
              Above-the-fold physician authority banner featuring Dr. Kritika
              Sharma&apos;s portrait,{" "}
              <code className={styles.codePill}>
                BHMS — Panjab University, Chandigarh
              </code>{" "}
              credential badge, and the 3-step consultation strip paired with{" "}
              <code className={styles.codePill}>ProofNearCta</code>.
            </p>
          </div>
        </div>

        <DoctorAuthorityBar
          conditionName={sampleShowcaseDiseases[0]?.name ?? "Psoriasis"}
        />

        <div className={styles.moleculesGrid}>
          <ProofNearCta
            story={stories.find((item) => item.featuredSpotlight) ?? stories[0]}
          />
          <ProofNearCta
            disease={sampleShowcaseDiseases[0] ?? DISEASES[0]}
            compact
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>10 · Mobile Conversion</p>
            <h2 className={styles.sectionTitle}>
              MobileStickyBar &amp; StickyConditionCta Previews
            </h2>
            <p className={styles.sectionDescription}>
              Automatically pins to the bottom of mobile viewports without
              overlapping, switching seamlessly to condition-specific Hinglish
              WhatsApp outreach on{" "}
              <code className={styles.codePill}>/treatments/[slug]</code>.
            </p>
          </div>
        </div>
        <div className={styles.moleculesGrid}>
          <MobileStickyBar
            preview
            onBookClick={() => onOpenBookingModal()}
          />
          <StickyConditionCta
            preview
            conditionSlug={sampleShowcaseDiseases[0]?.slug ?? "psoriasis"}
            conditionName={sampleShowcaseDiseases[0]?.name ?? "Psoriasis"}
            onBookCondition={onOpenBookingModal}
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.sectionEyebrow}>11 · Enterprise Footer</p>
            <h2 className={styles.sectionTitle}>Footer Organism Preview</h2>
            <p className={styles.sectionDescription}>
              Four-column clinic footer with A&ndash;Z quick links, clinic
              hours, directions modal, and medical disclaimer.
            </p>
          </div>
        </div>
        <div className={styles.organismPreviewBox}>
          <Footer
            logoSrc={activeLogoSrc}
          />
        </div>
      </section>
    </div>
  );
}

export interface DesignSystemShowcaseProps {
  diseases?: readonly DiseaseCondition[];
  stories?: readonly PatientTestimonial[];
  sanityConfigured?: boolean;
  diseasesSource?: "sanity" | "fallback";
  testimonialsSource?: "sanity" | "fallback";
  resolvedLogoSrc?: string;
}

export function DesignSystemShowcase({
  diseases = DISEASES,
  stories = PATIENT_STORIES,
  sanityConfigured = false,
  diseasesSource = "fallback",
  testimonialsSource = "fallback",
  resolvedLogoSrc,
}: DesignSystemShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>("tokens");
  const [showAllSections, setShowAllSections] = useState(false);

  const booking = useOptionalBooking();
  const [useCustomLogo, setUseCustomLogo] = useState(false);
  const [isButtonLoading, setIsButtonLoading] = useState(false);
  const [patientName, setPatientName] = useState("Priya Nair");
  const [floatingPhone, setFloatingPhone] = useState("");
  const [utrPreview, setUtrPreview] = useState("412398765432");
  const [screenshotPreviewConfirmed, setScreenshotPreviewConfirmed] =
    useState(false);
  const [courierPreview, setCourierPreview] = useState<CourierAddressValue>({
    houseBuilding: "Flat 402, Lotus Residency",
    streetColony: "Sector 21C, Main Market Road",
    landmark: "Near Metro Gate 2",
    city: "Faridabad",
    state: "Haryana",
    pincode: "121005",
    courierChargeAcknowledged: true,
  });
  const [modalPatientName, setModalPatientName] = useState("");
  const [consultationType, setConsultationType] = useState(
    "constitutional-first",
  );
  const [locationType, setLocationType] = useState("in-clinic");
  const [selectedLetter, setSelectedLetter] = useState<string>(ALL_FILTER_VALUE);
  const [selectedPillar, setSelectedPillar] = useState<string>(ALL_PILLAR_VALUE);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showDismissibleAlert, setShowDismissibleAlert] = useState(true);
  const [backdropIntensity, setBackdropIntensity] =
    useState<BotanicalBackdropIntensity>("default");
  const [testimonialsInversePreview, setTestimonialsInversePreview] =
    useState(true);

  const pillarCounts = useMemo(
    () => ({
      [ALL_PILLAR_VALUE]: diseases.length,
      ...computePillarCounts(diseases),
    }),
    [diseases],
  );

  const sampleShowcaseDiseases = useMemo(
    () =>
      ["psoriasis", "cancer-supportive-care", "sports-athletes-recovery"]
        .map((slug) => diseases.find((item) => item.slug === slug))
        .filter((item): item is DiseaseCondition => Boolean(item)),
    [diseases],
  );

  const availableLetters = useMemo(() => {
    const letters = new Set<string>();
    for (const item of CLINICAL_CONDITIONS) {
      letters.add(item.name.charAt(0).toUpperCase());
    }
    return Array.from(letters);
  }, []);

  const letterCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of CLINICAL_CONDITIONS) {
      const initial = item.name.charAt(0).toUpperCase();
      counts[initial] = (counts[initial] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredConditions = useMemo(() => {
    if (selectedLetter === ALL_FILTER_VALUE) return CLINICAL_CONDITIONS;
    return CLINICAL_CONDITIONS.filter(
      (item) => item.name.charAt(0).toUpperCase() === selectedLetter,
    );
  }, [selectedLetter]);

  const handleLoadingDemo = useCallback(() => {
    setIsButtonLoading(true);
    window.setTimeout(() => {
      setIsButtonLoading(false);
    }, 1500);
  }, []);

  const handleToggleCustomLogo = useCallback(
    () => setUseCustomLogo((prev) => !prev),
    [],
  );
  const handleOpenDialog = useCallback(() => setIsDialogOpen(true), []);
  const handleCloseDialog = useCallback(() => setIsDialogOpen(false), []);
  const handleOpenDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const handleCloseDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const handleToggleTestimonialsSurface = useCallback(
    () => setTestimonialsInversePreview((prev) => !prev),
    [],
  );
  const handleOpenBookingModal = useCallback(
    (slug?: string) => booking?.openBookingModal(slug),
    [booking],
  );

  const tokensSectionElement = (
    <TokensAndMotionSection
      useCustomLogo={useCustomLogo}
      resolvedLogoSrc={resolvedLogoSrc}
      onToggleCustomLogo={handleToggleCustomLogo}
    />
  );

  const atomsSectionElement = (
    <CoreUIAtomsSection
      backdropIntensity={backdropIntensity}
      onBackdropIntensityChange={setBackdropIntensity}
      isButtonLoading={isButtonLoading}
      onLoadingDemo={handleLoadingDemo}
      patientName={patientName}
      onPatientNameChange={setPatientName}
      floatingPhone={floatingPhone}
      onFloatingPhoneChange={setFloatingPhone}
      utrPreview={utrPreview}
      onUtrPreviewChange={setUtrPreview}
      screenshotPreviewConfirmed={screenshotPreviewConfirmed}
      onScreenshotPreviewConfirmedChange={setScreenshotPreviewConfirmed}
      courierPreview={courierPreview}
      onCourierPreviewChange={setCourierPreview}
      consultationType={consultationType}
      onConsultationTypeChange={setConsultationType}
      locationType={locationType}
      onLocationTypeChange={setLocationType}
      onOpenDialog={handleOpenDialog}
      onOpenDrawer={handleOpenDrawer}
      currentStep={currentStep}
      onCurrentStepChange={setCurrentStep}
      showDismissibleAlert={showDismissibleAlert}
      onShowDismissibleAlertChange={setShowDismissibleAlert}
      selectedPillar={selectedPillar}
      onSelectedPillarChange={setSelectedPillar}
      pillarCounts={pillarCounts}
      selectedLetter={selectedLetter}
      onSelectedLetterChange={setSelectedLetter}
      availableLetters={availableLetters}
      letterCounts={letterCounts}
      filteredConditions={filteredConditions}
    />
  );

  const storytellingSectionElement = (
    <AnimatedStorytellingSection
      diseases={diseases}
      stories={stories}
      onOpenBookingModal={handleOpenBookingModal}
    />
  );

  const organismsSectionElement = (
    <SectionOrganismsSection
      useCustomLogo={useCustomLogo}
      resolvedLogoSrc={resolvedLogoSrc}
      diseases={diseases}
      stories={stories}
      testimonialsInversePreview={testimonialsInversePreview}
      onToggleTestimonialsSurface={handleToggleTestimonialsSurface}
      sampleShowcaseDiseases={sampleShowcaseDiseases}
      onOpenBookingModal={handleOpenBookingModal}
    />
  );

  const showcaseTabs: readonly TabItem[] = [
    {
      id: "tokens",
      label: "1. Tokens & Motion",
      content: tokensSectionElement,
    },
    {
      id: "atoms",
      label: "2. Core UI Atoms",
      content: atomsSectionElement,
    },
    {
      id: "storytelling",
      label: "3. Animated Storytelling",
      content: storytellingSectionElement,
    },
    {
      id: "organisms",
      label: "4. Section Organisms",
      content: organismsSectionElement,
    },
  ];

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        {/* Hero */}
        <section className={styles.hero}>
          <div className={styles.heroTopRow}>
            <Badge variant="brand" icon={<LeafIcon size={14} />}>
              Enterprise Design System v2.8
            </Badge>
            <Badge variant="info" icon={<SparklesIcon size={14} />}>
              Botanical Teal &bull; Spotlight Stories &bull; Interactive Disease Roadmap
            </Badge>
            <Badge
              variant={sanityConfigured ? "success" : "accent"}
              size="sm"
              dot
            >
              {sanityConfigured
                ? `Sanity CMS Live (${diseasesSource}/${testimonialsSource})`
                : `Fallback Ready (${diseases.length} Guides • ${stories.length} Stories)`}
            </Badge>
            <Badge variant="brand" size="sm">
              {resolvedLogoSrc
                ? `Custom Logo Active (${resolvedLogoSrc})`
                : "BrandLogo SVG Default (Swap Ready)"}
            </Badge>
          </div>
          <h1 className={styles.heroTitle}>
            Homeokriti Design System &amp; Component Library
          </h1>
          <p className={styles.heroLead}>
            Explore every design token, micro-animation primitive, clinical UI
            atom, animated root-cause storytelling module, blurred patient
            testimonial card, Sanity CMS content status, and conversion organism
            in Light and Dark themes.
          </p>
        </section>

        {/* Tab Switcher + Expand All */}
        <div className={styles.tabToolbar}>
          <div className={styles.tabToolbarMain}>
            <div className={styles.controlRow}>
              <Button
                variant={showAllSections ? "primary" : "outline"}
                size="sm"
                onClick={() => setShowAllSections((prev) => !prev)}
              >
                {showAllSections
                  ? "Switch to Tabbed View"
                  : "Expand All 4 Sections"}
              </Button>
            </div>
          </div>
          <ThemeToggle size="sm" />
        </div>

        {!showAllSections ? (
          <Tabs
            items={showcaseTabs}
            variant="pill"
            activeId={activeTab}
            onChange={(id) => setActiveTab(id as ShowcaseTabId)}
            ariaLabel="Design system categories"
          />
        ) : (
          <div className={styles.tabContentStack}>
            {tokensSectionElement}
            {atomsSectionElement}
            {storytellingSectionElement}
            {organismsSectionElement}
          </div>
        )}
      </main>

      {/* Preview Modals for Tab 2 & MobileStickyBar */}
      <Modal
        isOpen={isDialogOpen}
        onClose={handleCloseDialog}
        title="Homeokriti Modal Dialog"
        subtitle="Backdrop blur, Escape close, focus restoration & smooth scale entrance."
        mode="dialog"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={handleCloseDialog}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleCloseDialog}>
              Confirm Preview
            </Button>
          </>
        }
      >
        <AlertBanner variant="brand" title="Booking Wizard Ready">
          This reusable Modal shell powers appointment scheduling, directions,
          and remedy detail previews across the site.
        </AlertBanner>
        <Input
          label="Patient Name"
          placeholder="Enter full name"
          value={modalPatientName}
          onChange={(event) => setModalPatientName(event.target.value)}
          leadingIcon={<StethoscopeIcon size={18} />}
        />
      </Modal>

      <Modal
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        title="Clinical Case Summary Drawer"
        subtitle="Slide-over drawer variant for mobile filters and patient checklists."
        mode="drawer"
        size="sm"
        footer={
          <Button
            variant="primary"
            fullWidth
            onClick={handleCloseDrawer}
          >
            Apply &amp; Close Drawer
          </Button>
        }
      >
        <p>
          Drawers inherit identical semantic surface tokens, blurred backdrop,
          and keyboard Escape handling while sliding smoothly from the edge.
        </p>
        <Select
          label="Filter Specialty"
          options={CONSULTATION_OPTIONS}
          value={consultationType}
          onChange={setConsultationType}
        />
      </Modal>
    </div>
  );
}

export default DesignSystemShowcase;
