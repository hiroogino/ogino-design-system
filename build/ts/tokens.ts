// 自動生成ファイル。直接編集しない。
// 再生成: npm run build:tokens（元データは tokens/ の JSON）
//
// *Values: CSS と同じ形式の値（行間は無単位、字間は em、時間は s、色は大文字 hex）。
// *Vars:   対応する CSS 変数への参照（var(--...)）。スタイルには生の値ではなくこちらを使う。

// ---- core（全アプリ共通） ------------------------------------------------
export const coreValues = {
  space: {
    "2": "2px",
    "3": "3px",
    "4": "4px",
    "6": "6px",
    "8": "8px",
    "10": "10px",
    "12": "12px",
    "14": "14px",
    "16": "16px",
    "18": "18px",
    "20": "20px",
    "22": "22px",
    "24": "24px",
    "28": "28px",
    "32": "32px",
    "40": "40px",
    "48": "48px",
    "56": "56px",
    "64": "64px",
    "72": "72px",
    "80": "80px",
    "96": "96px",
    "112": "112px",
    "128": "128px",
    "144": "144px",
  },
  font: {
    size: {
      "9": "9px",
      "10": "10px",
      "11": "11px",
      "12": "12px",
      "13": "13px",
      "14": "14px",
      "15": "15px",
      "16": "16px",
      "17": "17px",
      "18": "18px",
      "20": "20px",
      "22": "22px",
      "24": "24px",
      "26": "26px",
      "28": "28px",
      "30": "30px",
      "32": "32px",
      "36": "36px",
      "48": "48px",
      "56": "56px",
      "80": "80px",
      "84": "84px",
      "104": "104px",
      "160": "160px",
      "200": "200px",
    },
    weight: {
      extralight: 200,
      light: 300,
      regular: 400,
      medium: 500,
      bold: 700,
    },
    lineHeight: {
      "display-tight": 0.9,
      none: 1,
      chapter: 1.1,
      tool: 1.2,
      hero: 1.22,
      skill: 1.3,
      "lead-en": 1.35,
      base: 1.4,
      faq: 1.5,
      body: 1.6,
      "body-list": 1.65,
      "body-tier": 1.7,
      "body-note": 1.75,
      "body-practice": 1.8,
      lead: 1.85,
      auto: "normal",
      "hero-mobile": 1.25,
      "vertical-note": 1.28,
      "display-tight-mobile": 0.92,
      "chapter-mobile": 1.15,
      "list-mobile": 1.45,
      "faq-mobile": 1.55,
    },
    letterSpacing: {
      "tight-display": "-0.06em",
      tight: "-0.01em",
      normal: "0em",
      case: "0.01em",
      "mono-tight": "0.02em",
      "mono-wide": "0.06em",
      "tight-numeral-mobile": "-0.04em",
      "tight-contact-mobile": "-0.05em",
      "lead-en-mobile": "-0.005em",
    },
  },
  radius: {
    "2": "2px",
    "4": "4px",
    "6": "6px",
    "8": "8px",
    "10": "10px",
    "12": "12px",
    none: "0px",
    full: "9999px",
  },
  shadow: {
    none: "none",
    "hard-xs": "0 1px 0 var(--color-shadow-hard)",
    "hard-sm": "0 2px 0 var(--color-shadow-hard)",
    "hard-md": "0 3px 0 var(--color-shadow-hard)",
  },
  border: {
    width: {
      default: "1px",
      "icon-stroke": "1.5px",
      focus: "2px",
      hairline: "1.5px",
      bold: "2px",
    },
    offset: {
      focus: "2px",
    },
  },
  motion: {
    duration: {
      hover: "0.2s",
      "hover-slow": "0.25s",
      "count-up-min": "0.6s",
      "count-up-max": "0.8s",
    },
    easing: {
      out: "cubic-bezier(0, 0, 0.58, 1)",
      emphasis: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
    distance: {
      hover: "1px",
      "hover-max": "2px",
    },
    opacity: {
      dimmed: 0.7,
    },
  },
  size: {
    canvas: {
      desktop: "1440px",
      mobile: "390px",
    },
    gutter: {
      desktop: "64px",
      mobile: "20px",
    },
    container: {
      desktop: "1312px",
    },
    icon: {
      header: "30px",
    },
  },
  pattern: {
    dot: {
      radius: "1px",
      gap: "14px",
    },
  },
} as const;

export const coreVars = {
  space: {
    "2": "var(--space-2)",
    "3": "var(--space-3)",
    "4": "var(--space-4)",
    "6": "var(--space-6)",
    "8": "var(--space-8)",
    "10": "var(--space-10)",
    "12": "var(--space-12)",
    "14": "var(--space-14)",
    "16": "var(--space-16)",
    "18": "var(--space-18)",
    "20": "var(--space-20)",
    "22": "var(--space-22)",
    "24": "var(--space-24)",
    "28": "var(--space-28)",
    "32": "var(--space-32)",
    "40": "var(--space-40)",
    "48": "var(--space-48)",
    "56": "var(--space-56)",
    "64": "var(--space-64)",
    "72": "var(--space-72)",
    "80": "var(--space-80)",
    "96": "var(--space-96)",
    "112": "var(--space-112)",
    "128": "var(--space-128)",
    "144": "var(--space-144)",
  },
  font: {
    size: {
      "9": "var(--font-size-9)",
      "10": "var(--font-size-10)",
      "11": "var(--font-size-11)",
      "12": "var(--font-size-12)",
      "13": "var(--font-size-13)",
      "14": "var(--font-size-14)",
      "15": "var(--font-size-15)",
      "16": "var(--font-size-16)",
      "17": "var(--font-size-17)",
      "18": "var(--font-size-18)",
      "20": "var(--font-size-20)",
      "22": "var(--font-size-22)",
      "24": "var(--font-size-24)",
      "26": "var(--font-size-26)",
      "28": "var(--font-size-28)",
      "30": "var(--font-size-30)",
      "32": "var(--font-size-32)",
      "36": "var(--font-size-36)",
      "48": "var(--font-size-48)",
      "56": "var(--font-size-56)",
      "80": "var(--font-size-80)",
      "84": "var(--font-size-84)",
      "104": "var(--font-size-104)",
      "160": "var(--font-size-160)",
      "200": "var(--font-size-200)",
    },
    weight: {
      extralight: "var(--font-weight-extralight)",
      light: "var(--font-weight-light)",
      regular: "var(--font-weight-regular)",
      medium: "var(--font-weight-medium)",
      bold: "var(--font-weight-bold)",
    },
    lineHeight: {
      "display-tight": "var(--font-line-height-display-tight)",
      none: "var(--font-line-height-none)",
      chapter: "var(--font-line-height-chapter)",
      tool: "var(--font-line-height-tool)",
      hero: "var(--font-line-height-hero)",
      skill: "var(--font-line-height-skill)",
      "lead-en": "var(--font-line-height-lead-en)",
      base: "var(--font-line-height-base)",
      faq: "var(--font-line-height-faq)",
      body: "var(--font-line-height-body)",
      "body-list": "var(--font-line-height-body-list)",
      "body-tier": "var(--font-line-height-body-tier)",
      "body-note": "var(--font-line-height-body-note)",
      "body-practice": "var(--font-line-height-body-practice)",
      lead: "var(--font-line-height-lead)",
      auto: "var(--font-line-height-auto)",
      "hero-mobile": "var(--font-line-height-hero-mobile)",
      "vertical-note": "var(--font-line-height-vertical-note)",
      "display-tight-mobile": "var(--font-line-height-display-tight-mobile)",
      "chapter-mobile": "var(--font-line-height-chapter-mobile)",
      "list-mobile": "var(--font-line-height-list-mobile)",
      "faq-mobile": "var(--font-line-height-faq-mobile)",
    },
    letterSpacing: {
      "tight-display": "var(--font-letter-spacing-tight-display)",
      tight: "var(--font-letter-spacing-tight)",
      normal: "var(--font-letter-spacing-normal)",
      case: "var(--font-letter-spacing-case)",
      "mono-tight": "var(--font-letter-spacing-mono-tight)",
      "mono-wide": "var(--font-letter-spacing-mono-wide)",
      "tight-numeral-mobile": "var(--font-letter-spacing-tight-numeral-mobile)",
      "tight-contact-mobile": "var(--font-letter-spacing-tight-contact-mobile)",
      "lead-en-mobile": "var(--font-letter-spacing-lead-en-mobile)",
    },
  },
  radius: {
    "2": "var(--radius-2)",
    "4": "var(--radius-4)",
    "6": "var(--radius-6)",
    "8": "var(--radius-8)",
    "10": "var(--radius-10)",
    "12": "var(--radius-12)",
    none: "var(--radius-none)",
    full: "var(--radius-full)",
  },
  shadow: {
    none: "var(--shadow-none)",
    "hard-xs": "var(--shadow-hard-xs)",
    "hard-sm": "var(--shadow-hard-sm)",
    "hard-md": "var(--shadow-hard-md)",
  },
  border: {
    width: {
      default: "var(--border-width-default)",
      "icon-stroke": "var(--border-width-icon-stroke)",
      focus: "var(--border-width-focus)",
      hairline: "var(--border-width-hairline)",
      bold: "var(--border-width-bold)",
    },
    offset: {
      focus: "var(--border-offset-focus)",
    },
  },
  motion: {
    duration: {
      hover: "var(--motion-duration-hover)",
      "hover-slow": "var(--motion-duration-hover-slow)",
      "count-up-min": "var(--motion-duration-count-up-min)",
      "count-up-max": "var(--motion-duration-count-up-max)",
    },
    easing: {
      out: "var(--motion-easing-out)",
      emphasis: "var(--motion-easing-emphasis)",
    },
    distance: {
      hover: "var(--motion-distance-hover)",
      "hover-max": "var(--motion-distance-hover-max)",
    },
    opacity: {
      dimmed: "var(--motion-opacity-dimmed)",
    },
  },
  size: {
    canvas: {
      desktop: "var(--size-canvas-desktop)",
      mobile: "var(--size-canvas-mobile)",
    },
    gutter: {
      desktop: "var(--size-gutter-desktop)",
      mobile: "var(--size-gutter-mobile)",
    },
    container: {
      desktop: "var(--size-container-desktop)",
    },
    icon: {
      header: "var(--size-icon-header)",
    },
  },
  pattern: {
    dot: {
      radius: "var(--pattern-dot-radius)",
      gap: "var(--pattern-dot-gap)",
    },
  },
} as const;

// ---- theme（アプリごと） ------------------------------------------------
export const themeValues = {
  portfolio: {
    font: {
      family: {
        jp: "'IBM Plex Sans JP'",
        latin: "Geist",
        mono: "'Geist Mono'",
        serif: "'Noto Serif JP', serif",
      },
    },
    radius: {
      tag: "9999px",
      control: "8px",
      avatar: "9999px",
    },
    color: {
      primitive: {
        white: "#FFFFFF",
        gray: {
          "50": "#F5F5F3",
          "100": "#F2F2F2",
          "200": "#EAEAEA",
          "300": "#D6D6D6",
          "400": "#B8B8B8",
          "500": "#6E6E6E",
          "800": "#3A3A3A",
          "900": "#111111",
        },
        slate: {
          "50": "#F1F5F9",
          "100": "#E8EBEE",
          "700": "#364456",
        },
        amber: {
          "100": "#FEF3C7",
          "400": "#F5B83D",
          "500": "#EDA318",
          "600": "#DC920F",
        },
        ink: "#1E293B",
        red: {
          "500": "#D9383A",
        },
        pattern: {
          bg: "#F8F9FA",
          dot: "#DCE1E7",
        },
      },
      brand: {
        primary: "#1E293B",
      },
      bg: {
        default: "#FFFFFF",
        surface: "#F5F5F3",
        inverse: "#364456",
        accent: "#EDA318",
        "accent-weak": "#E8EBEE",
        "action-hover": "#F5B83D",
        "action-active": "#DC920F",
        "card-hover": "#F8F9FA",
        "card-pressed-pane": "#F1F5F9",
        label: "#FEF3C7",
        pattern: "#F8F9FA",
        icon: "#EDA318",
        "nav-pressed": "#FEF3C7",
      },
      text: {
        primary: "#1E293B",
        secondary: "#364456",
        muted: "#6E6E6E",
        accent: "#364456",
        "on-accent": "#111111",
        inverse: "#F2F2F2",
        "inverse-muted": "#B8B8B8",
      },
      border: {
        strong: "#1E293B",
        default: "#D6D6D6",
        subtle: "#EAEAEA",
        inverse: "#B8B8B8",
        focus: "#364456",
        "focus-inverse": "#EDA318",
        frame: "#1E293B",
      },
      accent: {
        fill: "#EDA318",
        line: "#EDA318",
        icon: "#EDA318",
        symbol: "#EDA318",
      },
      icon: {
        default: "#1E293B",
        brand: "#1E293B",
      },
      bar: {
        track: "#EAEAEA",
        practice: "#3A3A3A",
        learning: "#D6D6D6",
      },
      shadow: {
        hard: "#1E293B",
      },
      pattern: {
        dot: "#DCE1E7",
      },
      mark: {
        dot: "#D9383A",
      },
    },
    typography: {
      "display-hero": {
        fontFamily: "'Noto Serif JP', serif",
        fontWeight: 700,
        fontSize: "84px",
        lineHeight: 1.22,
        letterSpacing: "-0.01em",
      },
      "display-contact": {
        fontFamily: "Geist",
        fontWeight: 200,
        fontSize: "200px",
        lineHeight: 0.9,
        letterSpacing: "-0.06em",
      },
      "display-numeral": {
        fontFamily: "Geist",
        fontWeight: 200,
        fontSize: "160px",
        lineHeight: 1,
        letterSpacing: "-0.06em",
      },
      "heading-chapter": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 700,
        fontSize: "104px",
        lineHeight: 1.1,
        letterSpacing: "-0.01em",
      },
      "heading-subsection": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 700,
        fontSize: "32px",
        lineHeight: 1.3,
      },
      "heading-list": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 500,
        fontSize: "22px",
        lineHeight: 1.4,
      },
      "heading-case": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 500,
        fontSize: "24px",
        lineHeight: 1.4,
        letterSpacing: "0.01em",
      },
      "heading-faq": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 500,
        fontSize: "20px",
        lineHeight: 1.5,
      },
      "lead-chapter": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "15px",
        lineHeight: 1.85,
      },
      "body-default": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "14px",
        lineHeight: 1.65,
      },
      "body-small": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "13px",
        lineHeight: 1.6,
      },
      "label-button": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 500,
        fontSize: "15px",
      },
      "nav-link": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "14px",
      },
      "label-mono": {
        fontFamily: "'Geist Mono'",
        fontWeight: 400,
        fontSize: "11px",
        lineHeight: 1.4,
        letterSpacing: "0.06em",
      },
      "label-mono-strong": {
        fontFamily: "'Geist Mono'",
        fontWeight: 500,
        fontSize: "11px",
        lineHeight: 1.4,
        letterSpacing: "0.06em",
      },
      "display-service": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 700,
        fontSize: "48px",
        lineHeight: 1.2,
      },
      "display-service-mobile": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 700,
        fontSize: "30px",
        lineHeight: 1.2,
      },
    },
  },
} as const;

export const themeVars = {
  portfolio: {
    font: {
      family: {
        jp: "var(--font-family-jp)",
        latin: "var(--font-family-latin)",
        mono: "var(--font-family-mono)",
        serif: "var(--font-family-serif)",
      },
    },
    radius: {
      tag: "var(--radius-tag)",
      control: "var(--radius-control)",
      avatar: "var(--radius-avatar)",
    },
    color: {
      primitive: {
        white: "var(--color-primitive-white)",
        gray: {
          "50": "var(--color-primitive-gray-50)",
          "100": "var(--color-primitive-gray-100)",
          "200": "var(--color-primitive-gray-200)",
          "300": "var(--color-primitive-gray-300)",
          "400": "var(--color-primitive-gray-400)",
          "500": "var(--color-primitive-gray-500)",
          "800": "var(--color-primitive-gray-800)",
          "900": "var(--color-primitive-gray-900)",
        },
        slate: {
          "50": "var(--color-primitive-slate-50)",
          "100": "var(--color-primitive-slate-100)",
          "700": "var(--color-primitive-slate-700)",
        },
        amber: {
          "100": "var(--color-primitive-amber-100)",
          "400": "var(--color-primitive-amber-400)",
          "500": "var(--color-primitive-amber-500)",
          "600": "var(--color-primitive-amber-600)",
        },
        ink: "var(--color-primitive-ink)",
        red: {
          "500": "var(--color-primitive-red-500)",
        },
        pattern: {
          bg: "var(--color-primitive-pattern-bg)",
          dot: "var(--color-primitive-pattern-dot)",
        },
      },
      brand: {
        primary: "var(--color-brand-primary)",
      },
      bg: {
        default: "var(--color-bg-default)",
        surface: "var(--color-bg-surface)",
        inverse: "var(--color-bg-inverse)",
        accent: "var(--color-bg-accent)",
        "accent-weak": "var(--color-bg-accent-weak)",
        "action-hover": "var(--color-bg-action-hover)",
        "action-active": "var(--color-bg-action-active)",
        "card-hover": "var(--color-bg-card-hover)",
        "card-pressed-pane": "var(--color-bg-card-pressed-pane)",
        label: "var(--color-bg-label)",
        pattern: "var(--color-bg-pattern)",
        icon: "var(--color-bg-icon)",
        "nav-pressed": "var(--color-bg-nav-pressed)",
      },
      text: {
        primary: "var(--color-text-primary)",
        secondary: "var(--color-text-secondary)",
        muted: "var(--color-text-muted)",
        accent: "var(--color-text-accent)",
        "on-accent": "var(--color-text-on-accent)",
        inverse: "var(--color-text-inverse)",
        "inverse-muted": "var(--color-text-inverse-muted)",
      },
      border: {
        strong: "var(--color-border-strong)",
        default: "var(--color-border-default)",
        subtle: "var(--color-border-subtle)",
        inverse: "var(--color-border-inverse)",
        focus: "var(--color-border-focus)",
        "focus-inverse": "var(--color-border-focus-inverse)",
        frame: "var(--color-border-frame)",
      },
      accent: {
        fill: "var(--color-accent-fill)",
        line: "var(--color-accent-line)",
        icon: "var(--color-accent-icon)",
        symbol: "var(--color-accent-symbol)",
      },
      icon: {
        default: "var(--color-icon-default)",
        brand: "var(--color-icon-brand)",
      },
      bar: {
        track: "var(--color-bar-track)",
        practice: "var(--color-bar-practice)",
        learning: "var(--color-bar-learning)",
      },
      shadow: {
        hard: "var(--color-shadow-hard)",
      },
      pattern: {
        dot: "var(--color-pattern-dot)",
      },
      mark: {
        dot: "var(--color-mark-dot)",
      },
    },
    typography: {
      "display-hero": {
        fontFamily: "var(--typography-display-hero-font-family)",
        fontWeight: "var(--typography-display-hero-font-weight)",
        fontSize: "var(--typography-display-hero-font-size)",
        lineHeight: "var(--typography-display-hero-line-height)",
        letterSpacing: "var(--typography-display-hero-letter-spacing)",
      },
      "display-contact": {
        fontFamily: "var(--typography-display-contact-font-family)",
        fontWeight: "var(--typography-display-contact-font-weight)",
        fontSize: "var(--typography-display-contact-font-size)",
        lineHeight: "var(--typography-display-contact-line-height)",
        letterSpacing: "var(--typography-display-contact-letter-spacing)",
      },
      "display-numeral": {
        fontFamily: "var(--typography-display-numeral-font-family)",
        fontWeight: "var(--typography-display-numeral-font-weight)",
        fontSize: "var(--typography-display-numeral-font-size)",
        lineHeight: "var(--typography-display-numeral-line-height)",
        letterSpacing: "var(--typography-display-numeral-letter-spacing)",
      },
      "heading-chapter": {
        fontFamily: "var(--typography-heading-chapter-font-family)",
        fontWeight: "var(--typography-heading-chapter-font-weight)",
        fontSize: "var(--typography-heading-chapter-font-size)",
        lineHeight: "var(--typography-heading-chapter-line-height)",
        letterSpacing: "var(--typography-heading-chapter-letter-spacing)",
      },
      "heading-subsection": {
        fontFamily: "var(--typography-heading-subsection-font-family)",
        fontWeight: "var(--typography-heading-subsection-font-weight)",
        fontSize: "var(--typography-heading-subsection-font-size)",
        lineHeight: "var(--typography-heading-subsection-line-height)",
      },
      "heading-list": {
        fontFamily: "var(--typography-heading-list-font-family)",
        fontWeight: "var(--typography-heading-list-font-weight)",
        fontSize: "var(--typography-heading-list-font-size)",
        lineHeight: "var(--typography-heading-list-line-height)",
      },
      "heading-case": {
        fontFamily: "var(--typography-heading-case-font-family)",
        fontWeight: "var(--typography-heading-case-font-weight)",
        fontSize: "var(--typography-heading-case-font-size)",
        lineHeight: "var(--typography-heading-case-line-height)",
        letterSpacing: "var(--typography-heading-case-letter-spacing)",
      },
      "heading-faq": {
        fontFamily: "var(--typography-heading-faq-font-family)",
        fontWeight: "var(--typography-heading-faq-font-weight)",
        fontSize: "var(--typography-heading-faq-font-size)",
        lineHeight: "var(--typography-heading-faq-line-height)",
      },
      "lead-chapter": {
        fontFamily: "var(--typography-lead-chapter-font-family)",
        fontWeight: "var(--typography-lead-chapter-font-weight)",
        fontSize: "var(--typography-lead-chapter-font-size)",
        lineHeight: "var(--typography-lead-chapter-line-height)",
      },
      "body-default": {
        fontFamily: "var(--typography-body-default-font-family)",
        fontWeight: "var(--typography-body-default-font-weight)",
        fontSize: "var(--typography-body-default-font-size)",
        lineHeight: "var(--typography-body-default-line-height)",
      },
      "body-small": {
        fontFamily: "var(--typography-body-small-font-family)",
        fontWeight: "var(--typography-body-small-font-weight)",
        fontSize: "var(--typography-body-small-font-size)",
        lineHeight: "var(--typography-body-small-line-height)",
      },
      "label-button": {
        fontFamily: "var(--typography-label-button-font-family)",
        fontWeight: "var(--typography-label-button-font-weight)",
        fontSize: "var(--typography-label-button-font-size)",
      },
      "nav-link": {
        fontFamily: "var(--typography-nav-link-font-family)",
        fontWeight: "var(--typography-nav-link-font-weight)",
        fontSize: "var(--typography-nav-link-font-size)",
      },
      "label-mono": {
        fontFamily: "var(--typography-label-mono-font-family)",
        fontWeight: "var(--typography-label-mono-font-weight)",
        fontSize: "var(--typography-label-mono-font-size)",
        lineHeight: "var(--typography-label-mono-line-height)",
        letterSpacing: "var(--typography-label-mono-letter-spacing)",
      },
      "label-mono-strong": {
        fontFamily: "var(--typography-label-mono-strong-font-family)",
        fontWeight: "var(--typography-label-mono-strong-font-weight)",
        fontSize: "var(--typography-label-mono-strong-font-size)",
        lineHeight: "var(--typography-label-mono-strong-line-height)",
        letterSpacing: "var(--typography-label-mono-strong-letter-spacing)",
      },
      "display-service": {
        fontFamily: "var(--typography-display-service-font-family)",
        fontWeight: "var(--typography-display-service-font-weight)",
        fontSize: "var(--typography-display-service-font-size)",
        lineHeight: "var(--typography-display-service-line-height)",
      },
      "display-service-mobile": {
        fontFamily: "var(--typography-display-service-mobile-font-family)",
        fontWeight: "var(--typography-display-service-mobile-font-weight)",
        fontSize: "var(--typography-display-service-mobile-font-size)",
        lineHeight: "var(--typography-display-service-mobile-line-height)",
      },
    },
  },
} as const;

// ---- type（プロダクトの3タイプ） --------------------------------------------
export const typeValues = {
  media: {
    typography: {
      "body-default": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "16px",
        lineHeight: 1.8,
      },
      "body-small": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "14px",
        lineHeight: 1.75,
      },
    },
    type: {
      border: {
        frame: "2px",
        control: "2px",
        pane: "2px",
      },
      shadow: {
        raised: "0 3px 0 var(--color-shadow-hard)",
        control: "0 3px 0 var(--color-shadow-hard)",
        pane: "none",
        "raised-hover": "0 2px 0 var(--color-shadow-hard)",
        "raised-active": "0 1px 0 var(--color-shadow-hard)",
        "control-hover": "0 2px 0 var(--color-shadow-hard)",
        "control-active": "0 1px 0 var(--color-shadow-hard)",
      },
      radius: {
        card: "12px",
        control: "8px",
        label: "9999px",
      },
      font: {
        heading: "'IBM Plex Sans JP'",
        hero: "'IBM Plex Sans JP'",
      },
      footer: {
        background: "#FFFFFF",
        border: "#1E293B",
      },
    },
    media: {
      body: {
        measure: "38ic",
      },
      paragraph: {
        gap: "20px",
      },
    },
  },
  portfolio: {
    typography: {
      "body-default": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "14px",
        lineHeight: 1.65,
      },
      "body-small": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "13px",
        lineHeight: 1.6,
      },
    },
    type: {
      border: {
        frame: "1.5px",
        control: "1.5px",
        pane: "1.5px",
      },
      shadow: {
        raised: "0 2px 0 var(--color-shadow-hard)",
        control: "0 2px 0 var(--color-shadow-hard)",
        pane: "none",
        "raised-hover": "0 1px 0 var(--color-shadow-hard)",
        "raised-active": "none",
        "control-hover": "0 1px 0 var(--color-shadow-hard)",
        "control-active": "none",
      },
      radius: {
        card: "10px",
        control: "8px",
        label: "9999px",
      },
      font: {
        heading: "'IBM Plex Sans JP'",
        hero: "'Noto Serif JP', serif",
      },
      footer: {
        background: "#364456",
        border: "#B8B8B8",
      },
    },
  },
  tool: {
    typography: {
      "body-default": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "14px",
        lineHeight: 1.65,
      },
      "body-small": {
        fontFamily: "'IBM Plex Sans JP'",
        fontWeight: 400,
        fontSize: "13px",
        lineHeight: 1.6,
      },
    },
    type: {
      border: {
        frame: "2px",
        control: "2px",
        pane: "1.5px",
      },
      shadow: {
        raised: "0 3px 0 var(--color-shadow-hard)",
        control: "0 3px 0 var(--color-shadow-hard)",
        pane: "none",
        "raised-hover": "none",
        "raised-active": "none",
        "control-hover": "0 2px 0 var(--color-shadow-hard)",
        "control-active": "0 1px 0 var(--color-shadow-hard)",
      },
      radius: {
        card: "12px",
        control: "8px",
        label: "9999px",
      },
      font: {
        heading: "'IBM Plex Sans JP'",
        hero: "'IBM Plex Sans JP'",
      },
      footer: {
        background: "#FFFFFF",
        border: "#1E293B",
      },
    },
  },
} as const;

export const typeVars = {
  media: {
    typography: {
      "body-default": {
        fontFamily: "var(--typography-body-default-font-family)",
        fontWeight: "var(--typography-body-default-font-weight)",
        fontSize: "var(--typography-body-default-font-size)",
        lineHeight: "var(--typography-body-default-line-height)",
      },
      "body-small": {
        fontFamily: "var(--typography-body-small-font-family)",
        fontWeight: "var(--typography-body-small-font-weight)",
        fontSize: "var(--typography-body-small-font-size)",
        lineHeight: "var(--typography-body-small-line-height)",
      },
    },
    type: {
      border: {
        frame: "var(--type-border-frame)",
        control: "var(--type-border-control)",
        pane: "var(--type-border-pane)",
      },
      shadow: {
        raised: "var(--type-shadow-raised)",
        control: "var(--type-shadow-control)",
        pane: "var(--type-shadow-pane)",
        "raised-hover": "var(--type-shadow-raised-hover)",
        "raised-active": "var(--type-shadow-raised-active)",
        "control-hover": "var(--type-shadow-control-hover)",
        "control-active": "var(--type-shadow-control-active)",
      },
      radius: {
        card: "var(--type-radius-card)",
        control: "var(--type-radius-control)",
        label: "var(--type-radius-label)",
      },
      font: {
        heading: "var(--type-font-heading)",
        hero: "var(--type-font-hero)",
      },
      footer: {
        background: "var(--type-footer-background)",
        border: "var(--type-footer-border)",
      },
    },
    media: {
      body: {
        measure: "var(--media-body-measure)",
      },
      paragraph: {
        gap: "var(--media-paragraph-gap)",
      },
    },
  },
  portfolio: {
    typography: {
      "body-default": {
        fontFamily: "var(--typography-body-default-font-family)",
        fontWeight: "var(--typography-body-default-font-weight)",
        fontSize: "var(--typography-body-default-font-size)",
        lineHeight: "var(--typography-body-default-line-height)",
      },
      "body-small": {
        fontFamily: "var(--typography-body-small-font-family)",
        fontWeight: "var(--typography-body-small-font-weight)",
        fontSize: "var(--typography-body-small-font-size)",
        lineHeight: "var(--typography-body-small-line-height)",
      },
    },
    type: {
      border: {
        frame: "var(--type-border-frame)",
        control: "var(--type-border-control)",
        pane: "var(--type-border-pane)",
      },
      shadow: {
        raised: "var(--type-shadow-raised)",
        control: "var(--type-shadow-control)",
        pane: "var(--type-shadow-pane)",
        "raised-hover": "var(--type-shadow-raised-hover)",
        "raised-active": "var(--type-shadow-raised-active)",
        "control-hover": "var(--type-shadow-control-hover)",
        "control-active": "var(--type-shadow-control-active)",
      },
      radius: {
        card: "var(--type-radius-card)",
        control: "var(--type-radius-control)",
        label: "var(--type-radius-label)",
      },
      font: {
        heading: "var(--type-font-heading)",
        hero: "var(--type-font-hero)",
      },
      footer: {
        background: "var(--type-footer-background)",
        border: "var(--type-footer-border)",
      },
    },
  },
  tool: {
    typography: {
      "body-default": {
        fontFamily: "var(--typography-body-default-font-family)",
        fontWeight: "var(--typography-body-default-font-weight)",
        fontSize: "var(--typography-body-default-font-size)",
        lineHeight: "var(--typography-body-default-line-height)",
      },
      "body-small": {
        fontFamily: "var(--typography-body-small-font-family)",
        fontWeight: "var(--typography-body-small-font-weight)",
        fontSize: "var(--typography-body-small-font-size)",
        lineHeight: "var(--typography-body-small-line-height)",
      },
    },
    type: {
      border: {
        frame: "var(--type-border-frame)",
        control: "var(--type-border-control)",
        pane: "var(--type-border-pane)",
      },
      shadow: {
        raised: "var(--type-shadow-raised)",
        control: "var(--type-shadow-control)",
        pane: "var(--type-shadow-pane)",
        "raised-hover": "var(--type-shadow-raised-hover)",
        "raised-active": "var(--type-shadow-raised-active)",
        "control-hover": "var(--type-shadow-control-hover)",
        "control-active": "var(--type-shadow-control-active)",
      },
      radius: {
        card: "var(--type-radius-card)",
        control: "var(--type-radius-control)",
        label: "var(--type-radius-label)",
      },
      font: {
        heading: "var(--type-font-heading)",
        hero: "var(--type-font-hero)",
      },
      footer: {
        background: "var(--type-footer-background)",
        border: "var(--type-footer-border)",
      },
    },
  },
} as const;

// ---- 型 -----------------------------------------------------------
export type ThemeName = keyof typeof themeValues;
export type CoreValues = typeof coreValues;
export type CoreVars = typeof coreVars;
export type ThemeValues<T extends ThemeName = ThemeName> = (typeof themeValues)[T];
export type ThemeVars<T extends ThemeName = ThemeName> = (typeof themeVars)[T];
export const themeNames = ["portfolio"] as const satisfies readonly ThemeName[];
export type ProductTypeName = keyof typeof typeValues;
export type TypeValues<T extends ProductTypeName = ProductTypeName> = (typeof typeValues)[T];
export type TypeVars<T extends ProductTypeName = ProductTypeName> = (typeof typeVars)[T];
export const typeNames = ["media","portfolio","tool"] as const satisfies readonly ProductTypeName[];
