/**
 * Homeokriti UI — BotanicalBackdrop Bespoke Decorative Line-Art Component
 * Author: Mohit Sharma
 * Date: 2026-12-03
 *
 * Ultra-subtle inline SVG botanical sprigs, apothecary mortar contours,
 * and homeopathic globule orbits designed exclusively for Homeokriti.
 * Always non-interactive (`pointer-events: none`, `aria-hidden="true"`)
 * within calibrated 0.05–0.12 opacity so foreground legibility stays crisp.
 */
import { cn } from "@/lib/cn";
import styles from "./BotanicalBackdrop.module.scss";

export type BotanicalBackdropVariant =
  | "hero-aura"
  | "botanical-watermark"
  | "globule-orbit"
  | "inverse-filigree";

export type BotanicalBackdropTone = "brand" | "accent" | "inverse";

export type BotanicalBackdropIntensity = "default" | "subtle" | "balanced";

export interface BotanicalBackdropProps {
  /** Decorative illustration composition preset. */
  variant?: BotanicalBackdropVariant;
  /** Semantic color tone; defaults to "inverse" for inverse-filigree and "brand" otherwise. */
  tone?: BotanicalBackdropTone;
  /** Fine opacity calibration within 0.05–0.12 safe bounds. */
  intensity?: BotanicalBackdropIntensity;
  /** Optional additional class name. */
  className?: string;
}

const VARIANT_CLASS: Record<BotanicalBackdropVariant, string> = {
  "hero-aura": styles.variantHeroAura,
  "botanical-watermark": styles.variantBotanicalWatermark,
  "globule-orbit": styles.variantGlobuleOrbit,
  "inverse-filigree": styles.variantInverseFiligree,
};

const TONE_CLASS: Record<BotanicalBackdropTone, string> = {
  brand: styles.toneBrand,
  accent: styles.toneAccent,
  inverse: styles.toneInverse,
};

function HeroAuraArt() {
  return (
    <>
      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.heroRightArt}
        aria-hidden="true"
        focusable="false"
      >
        {/* Concentric apothecary aura rings */}
        <circle
          cx="256"
          cy="176"
          r="142"
          strokeWidth="1"
          strokeDasharray="5 7"
          className={styles.hairline}
        />
        <circle
          cx="256"
          cy="176"
          r="106"
          strokeWidth="1.1"
          className={styles.accentLine}
        />
        <path
          d="M 118 286 C 176 238, 232 186, 304 86"
          strokeWidth="1.5"
          className={styles.hairline}
        />

        {/* Primary medicinal leaves along graceful diagonal stem */}
        <path
          d="M 218 206 C 194 176, 198 134, 232 118 C 254 148, 250 186, 218 206 Z"
          strokeWidth="1.3"
          className={styles.softFill}
        />
        <path
          d="M 219 202 C 224 174, 228 148, 231 124"
          strokeWidth="1"
          className={styles.hairline}
        />

        <path
          d="M 254 162 C 284 148, 326 156, 338 188 C 306 206, 272 194, 254 162 Z"
          strokeWidth="1.3"
          className={styles.softFill}
        />
        <path
          d="M 258 164 C 284 172, 308 180, 331 186"
          strokeWidth="1"
          className={styles.hairline}
        />

        <path
          d="M 278 124 C 266 96, 276 62, 306 50 C 324 76, 316 108, 278 124 Z"
          strokeWidth="1.2"
          className={styles.hairline}
        />
        <path
          d="M 182 238 C 148 228, 122 200, 128 168 C 160 176, 184 204, 182 238 Z"
          strokeWidth="1.2"
          className={styles.hairline}
        />

        {/* Floating homeopathic globules */}
        <circle cx="152" cy="112" r="9" strokeWidth="1.2" className={styles.accentOrb} />
        <circle cx="348" cy="108" r="6" strokeWidth="1.1" className={styles.accentOrb} />
        <circle cx="320" cy="264" r="11" strokeWidth="1.2" className={styles.hairline} />
        <circle cx="196" cy="296" r="4.5" strokeWidth="1" className={styles.accentOrb} />
      </svg>

      <svg
        viewBox="0 0 280 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.heroBottomLeftArt}
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M 12 184 C 72 140, 134 128, 212 146"
          strokeWidth="1.25"
          className={styles.hairline}
        />
        <path
          d="M 78 144 C 72 114, 90 88, 118 86 C 122 114, 106 136, 78 144 Z"
          strokeWidth="1.15"
          className={styles.softFill}
        />
        <circle cx="156" cy="106" r="5" strokeWidth="1" className={styles.accentOrb} />
      </svg>
    </>
  );
}

function BotanicalWatermarkArt() {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.watermarkArt}
      aria-hidden="true"
      focusable="false"
    >
      {/* Classical mortar contour base */}
      <path
        d="M 98 238 H 238 C 232 272, 202 294, 168 294 C 134 294, 104 272, 98 238 Z"
        strokeWidth="1.4"
        className={styles.hairline}
      />
      <path d="M 136 294 H 200" strokeWidth="1.4" className={styles.hairline} />

      {/* Pestle & botanical sprig rising from mortar */}
      <path
        d="M 164 238 C 166 184, 178 128, 212 66"
        strokeWidth="1.4"
        className={styles.hairline}
      />
      <path
        d="M 192 238 L 244 134"
        strokeWidth="1.25"
        strokeDasharray="3 5"
        className={styles.accentLine}
      />

      {/* Five staggered veined leaves */}
      <path
        d="M 168 188 C 134 176, 114 146, 126 116 C 154 128, 174 156, 168 188 Z"
        strokeWidth="1.25"
        className={styles.softFill}
      />
      <path
        d="M 165 182 C 152 162, 140 142, 130 124"
        strokeWidth="0.95"
        className={styles.hairline}
      />

      <path
        d="M 178 148 C 208 134, 240 144, 248 174 C 218 186, 188 176, 178 148 Z"
        strokeWidth="1.25"
        className={styles.softFill}
      />
      <path
        d="M 184 150 C 204 156, 224 164, 240 172"
        strokeWidth="0.95"
        className={styles.hairline}
      />

      <path
        d="M 194 106 C 176 80, 182 48, 208 36 C 228 58, 222 90, 194 106 Z"
        strokeWidth="1.2"
        className={styles.hairline}
      />

      {/* Micro-globules beside mortar */}
      <circle cx="80" cy="272" r="7.5" strokeWidth="1.2" className={styles.accentOrb} />
      <circle cx="62" cy="286" r="4.5" strokeWidth="1.1" className={styles.accentOrb} />
      <circle cx="256" cy="278" r="6" strokeWidth="1.1" className={styles.hairline} />
    </svg>
  );
}

function GlobuleOrbitArt() {
  return (
    <>
      <svg
        viewBox="0 0 380 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.orbitCenterArt}
        aria-hidden="true"
        focusable="false"
      >
        {/* Harmonic potency dilution rings */}
        <circle cx="204" cy="190" r="148" strokeWidth="1" className={styles.hairline} />
        <circle
          cx="204"
          cy="190"
          r="114"
          strokeWidth="1.1"
          strokeDasharray="6 6"
          className={styles.accentLine}
        />
        <circle cx="204" cy="190" r="78" strokeWidth="1" className={styles.hairline} />
        <ellipse
          cx="204"
          cy="190"
          rx="164"
          ry="68"
          transform="rotate(-24 204 190)"
          strokeWidth="1"
          className={styles.hairline}
        />
        <ellipse
          cx="204"
          cy="190"
          rx="154"
          ry="60"
          transform="rotate(28 204 190)"
          strokeWidth="1"
          className={styles.accentLine}
        />

        {/* Central two-leaf botanical crest */}
        <path
          d="M 204 218 C 186 202, 188 174, 206 162 C 222 178, 220 204, 204 218 Z"
          strokeWidth="1.25"
          className={styles.softFill}
        />
        <path
          d="M 204 218 C 222 210, 240 192, 238 172 C 220 176, 208 194, 204 218 Z"
          strokeWidth="1.15"
          className={styles.hairline}
        />

        {/* Orbiting homeopathic globules */}
        <circle cx="94" cy="128" r="9" strokeWidth="1.2" className={styles.accentOrb} />
        <circle cx="316" cy="110" r="7" strokeWidth="1.2" className={styles.hairline} />
        <circle cx="340" cy="236" r="10" strokeWidth="1.2" className={styles.accentOrb} />
        <circle cx="132" cy="300" r="6" strokeWidth="1.1" className={styles.hairline} />
        <circle cx="268" cy="322" r="4.5" strokeWidth="1" className={styles.accentOrb} />
      </svg>

      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.orbitEchoArt}
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="72" cy="72" r="56" strokeWidth="1" strokeDasharray="4 6" className={styles.hairline} />
        <circle cx="72" cy="72" r="32" strokeWidth="1" className={styles.accentLine} />
        <circle cx="116" cy="40" r="5" strokeWidth="1" className={styles.accentOrb} />
      </svg>
    </>
  );
}

function InverseFiligreeArt() {
  return (
    <>
      <svg
        viewBox="0 0 280 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.filigreeTopLeft}
        aria-hidden="true"
        focusable="false"
      >
        {/* Architectural double corner hairline frame */}
        <path d="M 20 220 V 48 C 20 32, 32 20, 48 20 H 224" strokeWidth="1.1" className={styles.accentLine} />
        <path d="M 34 176 V 52 C 34 42, 42 34, 52 34 H 176" strokeWidth="0.9" className={styles.hairline} />

        {/* Delicate olive & sage corner spray */}
        <path d="M 34 128 C 68 92, 108 62, 168 42" strokeWidth="1.2" className={styles.hairline} />
        <path
          d="M 74 96 C 66 72, 78 52, 102 48 C 106 72, 94 90, 74 96 Z"
          strokeWidth="1.15"
          className={styles.softFill}
        />
        <path
          d="M 106 74 C 122 58, 146 60, 154 78 C 136 90, 118 88, 106 74 Z"
          strokeWidth="1.15"
          className={styles.accentOrb}
        />
        <circle cx="60" cy="148" r="5.5" strokeWidth="1" className={styles.accentOrb} />
        <circle cx="188" cy="36" r="4" strokeWidth="1" className={styles.hairline} />
      </svg>

      <svg
        viewBox="0 0 340 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.filigreeBottomRight}
        aria-hidden="true"
        focusable="false"
      >
        {/* Corner reverse architectural frame */}
        <path d="M 320 96 V 292 C 320 308, 308 320, 292 320 H 92" strokeWidth="1.1" className={styles.accentLine} />
        <circle cx="246" cy="246" r="96" strokeWidth="1" strokeDasharray="4 7" className={styles.hairline} />
        <circle cx="246" cy="246" r="64" strokeWidth="1" className={styles.accentLine} />

        {/* Sweeping botanical branch & mortar contour */}
        <path d="M 140 296 C 194 268, 240 220, 292 146" strokeWidth="1.3" className={styles.hairline} />
        <path
          d="M 212 240 C 190 216, 194 184, 222 170 C 240 194, 236 224, 212 240 Z"
          strokeWidth="1.2"
          className={styles.softFill}
        />
        <path
          d="M 244 206 C 268 196, 296 204, 304 228 C 280 242, 256 232, 244 206 Z"
          strokeWidth="1.2"
          className={styles.softFill}
        />
        <circle cx="176" cy="224" r="6.5" strokeWidth="1.1" className={styles.accentOrb} />
        <circle cx="288" cy="122" r="5" strokeWidth="1.1" className={styles.accentOrb} />
      </svg>
    </>
  );
}

export function BotanicalBackdrop({
  variant = "botanical-watermark",
  tone,
  intensity = "default",
  className,
}: BotanicalBackdropProps) {
  const resolvedTone: BotanicalBackdropTone =
    tone ?? (variant === "inverse-filigree" ? "inverse" : "brand");

  return (
    <div
      aria-hidden="true"
      className={cn(
        styles.backdrop,
        VARIANT_CLASS[variant],
        TONE_CLASS[resolvedTone],
        intensity === "subtle" && styles.intensitySubtle,
        intensity === "balanced" && styles.intensityBalanced,
        className,
      )}
    >
      {variant === "hero-aura" ? <HeroAuraArt /> : null}
      {variant === "botanical-watermark" ? <BotanicalWatermarkArt /> : null}
      {variant === "globule-orbit" ? <GlobuleOrbitArt /> : null}
      {variant === "inverse-filigree" ? <InverseFiligreeArt /> : null}
    </div>
  );
}

export default BotanicalBackdrop;
