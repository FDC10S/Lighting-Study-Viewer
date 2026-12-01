/* @ds-bundle: {"format":4,"namespace":"FastDryCourtsDesignSystem_f0708d","components":[{"name":"Eyebrow","sourcePath":"components/brand/Eyebrow.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"}],"sourceHashes":{"components/brand/Eyebrow.jsx":"94fe7e43c98c","components/brand/Logo.jsx":"90c2dd8825c4","components/core/Badge.jsx":"992bb77523d5","components/core/Button.jsx":"2aabb65186ab","components/core/Card.jsx":"05c48ebabf08","components/core/Stat.jsx":"a7af8d909299","components/forms/Input.jsx":"d5b9e6bed89c","ui_kits/website/ContactCTA.jsx":"7cb716195190","ui_kits/website/Footer.jsx":"761b4e65fbfb","ui_kits/website/Header.jsx":"9dc4a17cd00c","ui_kits/website/Hero.jsx":"e7d0ae5d20b6","ui_kits/website/Projects.jsx":"58f4ad034a0f","ui_kits/website/Services.jsx":"381c37a19aac"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FastDryCourtsDesignSystem_f0708d = window.FastDryCourtsDesignSystem_f0708d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Small all-caps kicker/eyebrow label set in the fine-print face (Bebas Neue),
 * with an optional short cyan rule. Sits above section headings.
 */
function Eyebrow({
  children,
  accent = true,
  tone = "navy",
  style,
  ...rest
}) {
  const color = tone === "white" ? "var(--fdc-white)" : "var(--fdc-navy)";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      fontFamily: "var(--font-fine)",
      fontSize: "var(--text-fine)",
      letterSpacing: "var(--ls-fine)",
      lineHeight: 1,
      color,
      ...style
    }
  }, rest), accent && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: "28px",
      height: "var(--border-accent)",
      background: "var(--fdc-cyan)",
      display: "inline-block"
    }
  }), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Fast-Dry Courts logo lockup. Renders the packaged PNG mark.
 * Use `tone="color"` on light backgrounds and `tone="white"` on navy/photo backgrounds.
 */
function Logo({
  tone = "color",
  height = 44,
  src,
  alt = "Fast-Dry Courts",
  style,
  ...rest
}) {
  const resolved = src || (tone === "white" ? "assets/logo-fdc-white.png" : "assets/logo-fdc-color.png");
  return /*#__PURE__*/React.createElement("img", _extends({
    src: resolved,
    alt: alt,
    style: {
      height,
      width: "auto",
      display: "block",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Compact status/category label. Bebas-set, uppercase.
 * Tones: navy, cyan, solid-navy, solid-cyan, outline.
 */
function Badge({
  children,
  tone = "navy",
  style,
  ...rest
}) {
  const tones = {
    navy: {
      background: "var(--navy-100)",
      color: "var(--navy-800)",
      border: "1px solid transparent"
    },
    cyan: {
      background: "var(--cyan-100)",
      color: "var(--cyan-900)",
      border: "1px solid transparent"
    },
    "solid-navy": {
      background: "var(--fdc-navy)",
      color: "var(--fdc-white)",
      border: "1px solid transparent"
    },
    "solid-cyan": {
      background: "var(--fdc-cyan)",
      color: "var(--fdc-white)",
      border: "1px solid transparent"
    },
    outline: {
      background: "transparent",
      color: "var(--fdc-navy)",
      border: "1px solid var(--navy-300)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      fontFamily: "var(--font-fine)",
      fontSize: "13px",
      letterSpacing: "0.1em",
      lineHeight: 1,
      padding: "6px 11px 5px",
      borderRadius: "var(--radius-xs)",
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Primary action control. Condensed, confident, engineered feel.
 * Variants: navy (primary), cyan (secondary), outline, ghost, white (for navy backgrounds).
 */
function Button({
  children,
  variant = "navy",
  size = "md",
  block = false,
  disabled = false,
  type = "button",
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "9px 16px",
      fontSize: "13px",
      gap: "7px"
    },
    md: {
      padding: "13px 24px",
      fontSize: "15px",
      gap: "9px"
    },
    lg: {
      padding: "17px 34px",
      fontSize: "17px",
      gap: "10px"
    }
  };
  const variants = {
    navy: {
      background: "var(--fdc-navy)",
      color: "var(--fdc-white)",
      border: "1px solid var(--fdc-navy)"
    },
    cyan: {
      background: "var(--fdc-cyan)",
      color: "var(--fdc-white)",
      border: "1px solid var(--fdc-cyan)"
    },
    outline: {
      background: "transparent",
      color: "var(--fdc-navy)",
      border: "2px solid var(--fdc-navy)"
    },
    ghost: {
      background: "transparent",
      color: "var(--fdc-navy)",
      border: "1px solid transparent"
    },
    white: {
      background: "var(--fdc-white)",
      color: "var(--fdc-navy)",
      border: "1px solid var(--fdc-white)"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    className: `fdc-btn fdc-btn--${variant}`,
    style: {
      display: block ? "flex" : "inline-flex",
      width: block ? "100%" : undefined,
      alignItems: "center",
      justifyContent: "center",
      gap: sizes[size].gap,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      letterSpacing: "0.03em",
      textTransform: "uppercase",
      lineHeight: 1,
      borderRadius: "var(--radius-sm)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.45 : 1,
      transition: "background var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)",
      ...sizes[size],
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Surface container. `accent` adds a cyan top rule; `interactive` lifts on hover.
 */
function Card({
  children,
  accent = false,
  interactive = false,
  padding = "var(--space-6)",
  as: Tag = "div",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: interactive ? "fdc-card fdc-card--link" : "fdc-card",
    style: {
      position: "relative",
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-sm)",
      padding,
      overflow: "hidden",
      ...(accent ? {
        borderTop: "var(--border-accent) solid var(--fdc-cyan)"
      } : null),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Big display metric — a headline number with a fine-print label.
 * Ideal for track-record proof points (courts built, years, states served).
 */
function Stat({
  value,
  label,
  tone = "navy",
  align = "left",
  style,
  ...rest
}) {
  const valueColor = tone === "white" ? "var(--fdc-white)" : "var(--fdc-navy)";
  const labelColor = tone === "white" ? "var(--navy-200)" : "var(--text-muted)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "clamp(40px, 5vw, 64px)",
      lineHeight: 0.95,
      letterSpacing: "-0.01em",
      color: valueColor
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-fine)",
      fontSize: "15px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: labelColor
    }
  }, label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Labeled text input. Cyan focus ring, steel border, condensed label.
 */
function Input({
  label,
  hint,
  id,
  type = "text",
  style,
  ...rest
}) {
  const inputId = id || (label ? `fdc-${String(label).toLowerCase().replace(/\s+/g, "-")}` : undefined);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "7px",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "13px",
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    className: "fdc-input",
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "15px",
      color: "var(--text-body)",
      background: "var(--fdc-white)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-sm)",
      padding: "11px 13px",
      width: "100%",
      transition: "border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)"
    }
  }, rest)), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-fine)",
      fontSize: "13px",
      letterSpacing: "0.08em",
      color: "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactCTA.jsx
try { (() => {
// Contact CTA — split band with a working (fake) inquiry form.
function ContactCTA() {
  const {
    Input,
    Button,
    Eyebrow
  } = window.FastDryCourtsDesignSystem_f0708d;
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--fdc-white)",
      padding: "88px 32px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-lg)",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 48,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Get Started"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 46,
      color: "var(--fdc-navy)",
      margin: "14px 0 16px",
      lineHeight: 1.02
    }
  }, "Let's Build Your Court"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: 18,
      lineHeight: 1.55,
      color: "var(--text-body)",
      maxWidth: 440,
      margin: 0
    }
  }, "Tell us about your project and a construction specialist will follow up within one business day with next steps and a ballpark estimate.")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--steel-50)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-xl)",
      padding: 32
    }
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "40px 8px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 26,
      color: "var(--fdc-navy)",
      textTransform: "uppercase"
    }
  }, "Thanks \u2014 request received"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      color: "var(--text-body)",
      marginTop: 8
    }
  }, "We'll be in touch within one business day.")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: "grid",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Name",
    placeholder: "Jane Doe",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Phone",
    placeholder: "(555) 123\u20114567"
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Email",
    type: "email",
    placeholder: "you@club.com",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Project Type",
    placeholder: "New clay court, resurface, lighting\u2026"
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    variant: "navy",
    size: "lg",
    block: true
  }, "Send Inquiry")))));
}
window.ContactCTA = ContactCTA;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactCTA.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
// Footer — navy, logo, columns, fine print.
function Footer() {
  const {
    Logo
  } = window.FastDryCourtsDesignSystem_f0708d;
  const cols = [{
    h: "Courts",
    items: ["Har‑Tru Clay", "Hard Courts", "Pickleball", "Resurfacing"]
  }, {
    h: "Company",
    items: ["About Us", "Projects", "Careers", "Contact"]
  }, {
    h: "Resources",
    items: ["Court Care Guide", "Financing", "Warranty", "FAQ"]
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--fdc-black)",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-xl)",
      margin: "0 auto",
      padding: "56px 32px 28px",
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Logo, {
    tone: "white",
    src: "../../assets/logo-fdc-white.png",
    height: 40
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: 15,
      lineHeight: 1.55,
      color: "var(--steel-300)",
      maxWidth: 260,
      marginTop: 18
    }
  }, "Building and resurfacing championship courts across the country since 1955.")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: "var(--font-fine)",
      letterSpacing: "0.14em",
      fontSize: 15,
      color: "var(--cyan-400)",
      margin: "0 0 14px"
    }
  }, c.h.toUpperCase()), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "grid",
      gap: 9
    }
  }, c.items.map(i => /*#__PURE__*/React.createElement("li", {
    key: i
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: 15,
      color: "var(--steel-200)",
      textDecoration: "none"
    }
  }, i))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid rgba(255,255,255,0.10)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-xl)",
      margin: "0 auto",
      padding: "18px 32px",
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-fine)",
      letterSpacing: "0.12em",
      fontSize: 14,
      color: "var(--steel-400)"
    }
  }, "\xA9 1955\u20132026 FAST\u2011DRY COURTS \xB7 POMPANO BEACH, FL"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-fine)",
      letterSpacing: "0.12em",
      fontSize: 14,
      color: "var(--steel-400)"
    }
  }, "PRIVACY \xB7 TERMS"))));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
// Site header with logo, primary nav, and CTA. Navy bar.
function Header() {
  const {
    Logo,
    Button
  } = window.FastDryCourtsDesignSystem_f0708d;
  const links = ["Courts", "Services", "Projects", "About", "Contact"];
  const [open, setOpen] = React.useState("Courts");
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 20,
      background: "var(--fdc-navy)",
      borderBottom: "1px solid rgba(255,255,255,0.10)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-xl)",
      margin: "0 auto",
      padding: "16px 32px",
      display: "flex",
      alignItems: "center",
      gap: 32
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    tone: "white",
    src: "../../assets/logo-fdc-white.png",
    height: 40
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 6,
      marginLeft: 8
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => {
      e.preventDefault();
      setOpen(l);
    },
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 14,
      textTransform: "uppercase",
      letterSpacing: "0.05em",
      color: open === l ? "var(--fdc-white)" : "var(--navy-200)",
      textDecoration: "none",
      padding: "8px 12px",
      borderRadius: 4,
      borderBottom: open === l ? "3px solid var(--fdc-cyan)" : "3px solid transparent"
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto",
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-fine)",
      letterSpacing: "0.1em",
      color: "var(--navy-200)",
      fontSize: 15
    }
  }, "(800) 432\u20112994"), /*#__PURE__*/React.createElement(Button, {
    variant: "cyan",
    size: "sm"
  }, "Request a Quote"))));
}
window.Header = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
// Hero — navy stage, court-line motif, headline, CTAs.
function CourtLines({
  opacity = 0.16
}) {
  // Decorative tennis-court line geometry (not a logo). Pure CSS/SVG lines.
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 600 400",
    preserveAspectRatio: "xMidYMid slice",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      opacity
    }
  }, /*#__PURE__*/React.createElement("g", {
    fill: "none",
    stroke: "var(--fdc-white)",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "60",
    y: "40",
    width: "480",
    height: "320"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "60",
    y: "100",
    width: "480",
    height: "200"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "60",
    y1: "200",
    x2: "540",
    y2: "200"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "300",
    y1: "100",
    x2: "300",
    y2: "300"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "150",
    y1: "40",
    x2: "150",
    y2: "360"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "450",
    y1: "40",
    x2: "450",
    y2: "360"
  })));
}
function Hero() {
  const {
    Button,
    Eyebrow,
    Stat
  } = window.FastDryCourtsDesignSystem_f0708d;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      background: "var(--fdc-navy)",
      color: "#fff",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      transform: "skewX(-8deg) translateX(22%)",
      transformOrigin: "top right"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: 0,
      top: 0,
      bottom: 0,
      width: "48%",
      background: "var(--navy-800)"
    }
  }, /*#__PURE__*/React.createElement(CourtLines, {
    opacity: 0.22
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: "var(--container-xl)",
      margin: "0 auto",
      padding: "96px 32px 72px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 660
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "white"
  }, "Sports Construction \xB7 Since 1955"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      textTransform: "uppercase",
      fontSize: "clamp(46px, 6vw, 82px)",
      lineHeight: 0.96,
      letterSpacing: "-0.01em",
      margin: "18px 0 20px"
    }
  }, "Courts Built", /*#__PURE__*/React.createElement("br", null), "To Play True"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: 20,
      lineHeight: 1.5,
      color: "var(--navy-100)",
      maxWidth: 540,
      margin: "0 0 32px"
    }
  }, "From Har\u2011Tru clay to championship hard courts, we design, build, and resurface playing surfaces trusted by clubs, schools, and homeowners nationwide."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "cyan",
    size: "lg"
  }, "Start Your Project"), /*#__PURE__*/React.createElement(Button, {
    variant: "white",
    size: "lg"
  }, "View Our Work"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 56,
      marginTop: 72,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "4,000+",
    label: "Courts Completed",
    tone: "white"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "70 Yrs",
    label: "In Business",
    tone: "white"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "50",
    label: "States Served",
    tone: "white"
  }))));
}
window.Hero = Hero;
window.CourtLines = CourtLines;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Projects.jsx
try { (() => {
// Projects — featured work band with court-line placeholder imagery + a testimonial.
function Projects() {
  const {
    Eyebrow,
    Badge,
    Button,
    Card
  } = window.FastDryCourtsDesignSystem_f0708d;
  const CourtLines = window.CourtLines;
  const projects = [{
    t: "Boca West Country Club",
    loc: "Boca Raton, FL",
    tag: "Har‑Tru · 14 Courts",
    bg: "var(--navy-700)"
  }, {
    t: "Riverside Prep Academy",
    loc: "Austin, TX",
    tag: "Hard Court · 6 Courts",
    bg: "var(--cyan-700)"
  }, {
    t: "Lakeside Racquet Club",
    loc: "Naples, FL",
    tag: "Resurface · 8 Courts",
    bg: "var(--navy-800)"
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--steel-50)",
      padding: "88px 32px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-xl)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Selected Work"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 44,
      color: "var(--fdc-navy)",
      margin: "14px 0 36px",
      lineHeight: 1.04
    }
  }, "Courts We're Proud Of"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 20
    }
  }, projects.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.t,
    style: {
      borderRadius: "var(--radius-lg)",
      overflow: "hidden",
      background: "#fff",
      border: "1px solid var(--border-subtle)",
      boxShadow: "var(--shadow-sm)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 190,
      background: p.bg
    }
  }, /*#__PURE__*/React.createElement(CourtLines, {
    opacity: 0.28
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 14,
      top: 14
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "solid-cyan"
  }, p.tag))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 20px 22px"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 21,
      color: "var(--fdc-navy)",
      margin: "0 0 4px"
    }
  }, p.t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-fine)",
      letterSpacing: "0.1em",
      color: "var(--text-muted)",
      fontSize: 14
    }
  }, p.loc.toUpperCase()))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Card, {
    style: {
      background: "var(--fdc-navy)",
      border: "none",
      padding: "40px 44px"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 28,
      lineHeight: 1.25,
      color: "#fff",
      margin: "0 0 18px",
      maxWidth: 900
    }
  }, "\"Fast\u2011Dry rebuilt all fourteen of our clay courts ahead of schedule. Seven seasons later they still play like the day they opened.\""), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-fine)",
      letterSpacing: "0.12em",
      color: "var(--cyan-300)",
      fontSize: 15
    }
  }, "DIRECTOR OF TENNIS \xB7 BOCA WEST COUNTRY CLUB")))));
}
window.Projects = Projects;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Projects.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Services.jsx
try { (() => {
// Services — filterable grid of court services using Card + Badge.
function Services() {
  const {
    Card,
    Badge,
    Eyebrow,
    Button
  } = window.FastDryCourtsDesignSystem_f0708d;
  const cats = ["All", "Build", "Resurface", "Accessories"];
  const [cat, setCat] = React.useState("All");
  const services = [{
    t: "Har‑Tru Clay Courts",
    c: "Build",
    d: "The gold‑standard green clay surface — cooler, softer, and forgiving on the body."
  }, {
    t: "Hard Court Systems",
    c: "Build",
    d: "Post‑tensioned concrete and acrylic color systems engineered for fast, true play."
  }, {
    t: "Court Resurfacing",
    c: "Resurface",
    d: "Crack repair, re‑coat, and re‑line to bring tired courts back to championship shape."
  }, {
    t: "Nets, Posts & Windscreen",
    c: "Accessories",
    d: "Tournament‑grade nets, posts, and windscreens shipped from our own warehouse."
  }, {
    t: "Fencing & Lighting",
    c: "Build",
    d: "Enclosures and LED lighting packages designed for safety and night play."
  }, {
    t: "Pickleball Conversions",
    c: "Resurface",
    d: "Convert or overlay existing courts for the fastest‑growing sport in the country."
  }];
  const shown = cat === "All" ? services : services.filter(s => s.c === cat);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--fdc-white)",
      padding: "88px 32px"
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        .svc-head{display:flex;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;gap:24px;margin-bottom:36px;}
        .svc-filters{display:flex;gap:8px;flex-wrap:wrap;}
        @media(max-width:1080px){.svc-head{flex-direction:column;align-items:flex-start;}}
      `), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-xl)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "svc-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "What We Do"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 44,
      color: "var(--fdc-navy)",
      margin: "14px 0 0",
      lineHeight: 1.04
    }
  }, "Full\u2011Service Court Construction")), /*#__PURE__*/React.createElement("div", {
    className: "svc-filters"
  }, cats.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    onClick: () => setCat(c),
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 13,
      textTransform: "uppercase",
      letterSpacing: "0.04em",
      padding: "9px 16px",
      borderRadius: "var(--radius-pill)",
      cursor: "pointer",
      border: "2px solid " + (cat === c ? "var(--fdc-navy)" : "var(--border-default)"),
      background: cat === c ? "var(--fdc-navy)" : "transparent",
      color: cat === c ? "#fff" : "var(--steel-600)"
    }
  }, c)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 20
    }
  }, shown.map(s => /*#__PURE__*/React.createElement(Card, {
    key: s.t,
    accent: true,
    interactive: true,
    as: "a",
    href: "#",
    style: {
      textDecoration: "none",
      display: "block"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "cyan"
  }, s.c), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 23,
      color: "var(--fdc-navy)",
      margin: "14px 0 8px",
      lineHeight: 1.08
    }
  }, s.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: 16,
      lineHeight: 1.5,
      color: "var(--text-body)",
      margin: 0
    }
  }, s.d))))));
}
window.Services = Services;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Services.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Input = __ds_scope.Input;

})();
