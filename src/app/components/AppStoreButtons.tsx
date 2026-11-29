"use client";

import { useEffect, useState } from "react";
import type React from "react";
import { PLAY_URL, APP_STORE_URL } from "./StoreBadges";

// The two store buttons on /app, large enough to tap from a link in an email.
// Both always show; the visitor's own store goes first once the page knows
// what it is running on (an iPad on iPadOS 13+ says "Macintosh", so a Mac
// with touch counts as iOS). The links themselves live in StoreBadges.tsx.

type Platform = "ios" | "android" | "other";

function detectPlatform(): Platform {
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  if (/Macintosh/i.test(ua) && "ontouchend" in document) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other";
}

function GooglePlayLogo() {
  return (
    <svg width="26" height="26" viewBox="0 0 512 512" aria-hidden="true" style={{ flex: "none" }}>
      <path fill="#00D3FF" d="M47 24 300 256 47 488c-9-5-15-15-15-27V51c0-12 6-22 15-27z" />
      <path fill="#00F076" d="M47 24c7-4 16-4 24 1l278 160-49 71z" />
      <path fill="#FFCE00" d="M373 185l60 34c20 12 20 42 0 54l-60 34-49-59z" />
      <path fill="#FF3A44" d="M47 488l253-161 49 59-278 160c-8 5-17 5-24 1z" />
    </svg>
  );
}

function AppleLogo() {
  return (
    <svg width="24" height="26" viewBox="0 0 384 512" aria-hidden="true" style={{ flex: "none" }}>
      <path
        fill="currentColor"
        d="M318 268c-1-58 47-86 49-88-27-39-68-45-83-45-35-4-69 21-87 21s-45-20-75-20c-38 1-74 22-93 57-40 69-10 171 28 227 19 27 41 58 70 57 28-1 39-18 73-18s43 18 73 17c30 0 49-28 67-55 21-31 30-61 30-63-1-1-58-22-58-90zM262 84c15-19 26-45 23-71-22 1-49 15-65 34-14 16-27 43-24 68 25 2 50-13 66-31z"
      />
    </svg>
  );
}

const button: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 12,
  minWidth: 230,
  padding: "14px 24px",
  borderRadius: 16,
  background: "var(--navy)",
  color: "var(--cream)",
  textDecoration: "none",
  boxShadow: "0 8px 22px rgba(11, 31, 58, 0.22)",
};
const small: React.CSSProperties = {
  display: "block",
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  opacity: 0.85,
};
const big: React.CSSProperties = {
  display: "block",
  fontFamily: "var(--font-display)",
  fontWeight: 800,
  fontSize: 20,
  letterSpacing: "-0.01em",
};

export default function AppStoreButtons() {
  const [platform, setPlatform] = useState<Platform>("other");
  useEffect(() => {
    try {
      setPlatform(detectPlatform());
    } catch {
      /* no navigator — keep the default order */
    }
  }, []);

  const play = (
    <a key="play" href={PLAY_URL} target="_blank" rel="noopener" style={button} aria-label="Get the Qrewzi app on Google Play" data-store="play">
      <GooglePlayLogo />
      <span style={{ textAlign: "left", lineHeight: 1.15 }}>
        <span style={small}>Get it on</span>
        <span style={big}>Google Play</span>
      </span>
    </a>
  );
  const apple = (
    <a key="apple" href={APP_STORE_URL} target="_blank" rel="noopener" style={button} aria-label="Download the Qrewzi app on the App Store" data-store="apple">
      <AppleLogo />
      <span style={{ textAlign: "left", lineHeight: 1.15 }}>
        <span style={small}>Download on the</span>
        <span style={big}>App Store</span>
      </span>
    </a>
  );

  return (
    <div style={{ marginTop: 32, display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
      {platform === "ios" ? [apple, play] : [play, apple]}
    </div>
  );
}
