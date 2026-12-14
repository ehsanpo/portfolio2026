---
title: "0perator"
title2: "Local Delivery Operations Hub"
description: "A local-first delivery operations hub with zero telemetry, SQLCipher AES-256 encryption, Wails v3 + Go 1.26 core, and a local Ollama or OpenAI-compatible AI Chat & Order Assistant."
date: "2026-11-25"
status: "publish"
permalink: "0perator"
author: "Ehsan"
type: "product"
id: 319
agency: "Personal Project"
category:
  - Desktop Apps
  - Logistics
  - Go
tag:
  - Go
  - Wails v3
  - SQLCipher
  - SQLite
  - Air-Gapped
  - Logistics
  - Route Optimization
  - Ollama
  - Local LLM
  - OpenAI-Compatible
  - Prophet AI
client: "Self"
tagline: "Local-First Delivery Operations Hub with Zero Telemetry & Local/Cloud LLM Copilot"
background_image: "warehouse.png"
logo: "logo.png"
cover: "ticket.png"
images:
  - "ticket.png"
  - "routeplaner.png"
  - "warehouse.png"
  - "meny.png"
  - "reports.png"
  - "brain.png"
  - "contacts.png"
  - "add.png"
  - "banned-streets.png"
  - "notifications.png"
  - "pin-lock.png"
  - "startup-diagnostics.png"
port_date: "2026"
onHome: true
---

<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin=""/>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Rajdhani:wght@400;500;600;700&display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>

<style>
  .operator-page {
    --op-canvas: #F3F6FA;
    --op-surface: #FFFFFF;
    --op-surface-dim: #E2E8F0;
    --op-surface-elevated: #F8FAFC;
    --op-surface-elevated-50: rgba(226, 232, 240, 0.72);
    --op-surface-elevated-30: rgba(241, 245, 249, 0.78);
    --op-surface-lowest: #E8EEF5;
    --op-surface-lowest-95: rgba(248, 250, 252, 0.96);
    --op-surface-lowest-80: #EDF2F7;
    --op-surface-lowest-60: #EDF2F7;
    --op-surface-low: #EEF2F7;
    --op-surface-container: #F1F5F9;
    --op-surface-high: #E2E8F0;
    --op-primary-container: #047857;
    --op-info-soft: #DCFCE7;
    --op-warning-soft: #FEF3C7;
    --op-danger-soft: #FEE2E2;

    --op-text-primary: #0F172A;
    --op-text-secondary: #1E293B;
    --op-text-tertiary: #334155;
    --op-text-muted: #475569;
    --op-text-on-primary: #FFFFFF;
    --op-accent: #065F46;
    --op-warning: #92400E;
    --op-danger: #B91C1C;

    --op-border: #CBD5E1;
    --op-border-strong: #94A3B8;
    --op-border-accent: #059669;
    --op-border-accent-soft: rgba(5, 150, 105, 0.45);
    --op-border-warning: #B45309;
    --op-border-warning-soft: rgba(180, 83, 9, 0.45);
    --op-border-danger: #DC2626;
    --op-dot-accent: #059669;
    --op-dot-warning: #D97706;
    --op-dot-danger: #DC2626;
    --op-hero-shadow: 0 24px 48px -12px rgba(15, 23, 42, 0.16);
    --op-nav-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.08);
    --op-pulse-glow: 0 0 8px rgba(5, 150, 105, 0.35);

    background-color: var(--op-canvas);
    color: var(--op-text-primary);
    font-family: 'JetBrains Mono', monospace;
  }

  :is(html.dark, [data-theme="dark"]) .operator-page {
    --op-canvas: #080B10;
    --op-surface: #111722;
    --op-surface-dim: #0D1118;
    --op-surface-elevated: #151C28;
    --op-surface-elevated-50: rgba(21, 28, 40, 0.5);
    --op-surface-elevated-30: rgba(21, 28, 40, 0.3);
    --op-surface-lowest: #080B10;
    --op-surface-lowest-95: rgba(8, 11, 16, 0.95);
    --op-surface-lowest-80: rgba(8, 11, 16, 0.8);
    --op-surface-lowest-60: rgba(8, 11, 16, 0.6);
    --op-surface-low: #0D1118;
    --op-surface-container: #111722;
    --op-surface-high: #151C28;
    --op-primary-container: #34D399;
    --op-info-soft: #0D2C24;
    --op-warning-soft: #451A03;
    --op-danger-soft: #450A0A;

    --op-text-primary: #EDEDED;
    --op-text-secondary: #CED5DE;
    --op-text-tertiary: #AEB8C5;
    --op-text-muted: #8B95A5;
    --op-text-on-primary: #080B10;
    --op-accent: #34D399;
    --op-warning: #FBBF24;
    --op-danger: #F87171;

    --op-border: #202936;
    --op-border-strong: #2B3544;
    --op-border-accent: #34D399;
    --op-border-accent-soft: rgba(52, 211, 153, 0.5);
    --op-border-warning: #FBBF24;
    --op-border-warning-soft: rgba(251, 191, 36, 0.45);
    --op-border-danger: #F87171;
    --op-dot-accent: #34D399;
    --op-dot-warning: #FBBF24;
    --op-dot-danger: #F87171;
    --op-hero-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
    --op-nav-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.35);
    --op-pulse-glow: 0 0 8px rgba(52, 211, 153, 0.35);
  }

  .operator-page .material-symbols-outlined {
    font-family: 'Material Symbols Outlined';
    font-weight: normal;
    font-style: normal;
    font-size: 20px;
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    display: inline-block;
    white-space: nowrap;
    word-wrap: normal;
    direction: ltr;
    -webkit-font-smoothing: antialiased;
  }

  .operator-page .bg-surface { background-color: var(--op-surface) !important; }
  .operator-page .bg-surface-dim { background-color: var(--op-surface-dim) !important; }
  .operator-page .bg-surface-elevated { background-color: var(--op-surface-elevated) !important; }
  .operator-page .bg-surface-elevated\/50 { background-color: var(--op-surface-elevated-50) !important; }
  .operator-page .bg-surface-elevated\/30 { background-color: var(--op-surface-elevated-30) !important; }
  .operator-page .bg-surface-container-lowest { background-color: var(--op-surface-lowest) !important; }
  .operator-page .bg-surface-container-lowest\/95 { background-color: var(--op-surface-lowest-95) !important; }
  .operator-page .bg-surface-container-lowest\/80 { background-color: var(--op-surface-lowest-80) !important; }
  .operator-page .bg-surface-container-lowest\/60 { background-color: var(--op-surface-lowest-60) !important; }
  .operator-page .bg-surface-container-low { background-color: var(--op-surface-low) !important; }
  .operator-page .bg-surface-container { background-color: var(--op-surface-container) !important; }
  .operator-page .bg-surface-container-high,
  .operator-page .bg-surface-container-highest { background-color: var(--op-surface-high) !important; }
  .operator-page .bg-primary-container,
  .operator-page .bg-secondary-container { background-color: var(--op-dot-accent) !important; }
  .operator-page .bg-info,
  .operator-page .bg-success { background-color: var(--op-dot-accent) !important; }
  .operator-page .bg-warning { background-color: var(--op-dot-warning) !important; }
  .operator-page .bg-danger { background-color: var(--op-dot-danger) !important; }
  .operator-page .bg-info-soft,
  .operator-page .bg-success-soft { background-color: var(--op-info-soft) !important; }
  .operator-page .bg-warning-soft { background-color: var(--op-warning-soft) !important; }
  .operator-page .bg-danger-soft { background-color: var(--op-danger-soft) !important; }

  .operator-page .hover\:bg-surface-elevated:hover { background-color: var(--op-surface-elevated) !important; }

  .operator-page .text-text-primary { color: var(--op-text-primary) !important; }
  .operator-page .text-text-secondary { color: var(--op-text-secondary) !important; }
  .operator-page .text-text-tertiary { color: var(--op-text-tertiary) !important; }
  .operator-page .text-text-muted { color: var(--op-text-muted) !important; }
  .operator-page .text-primary-foreground { color: var(--op-text-on-primary) !important; }
  .operator-page .text-primary,
  .operator-page .text-primary-container,
  .operator-page .text-secondary-container,
  .operator-page .text-info,
  .operator-page .text-success { color: var(--op-accent) !important; }
  .operator-page .text-warning { color: var(--op-warning) !important; }
  .operator-page .text-danger { color: var(--op-danger) !important; }
  .operator-page .text-border { color: var(--op-border-strong) !important; }
  .operator-page .hover\:text-text-primary:hover { color: var(--op-text-primary) !important; }

  .operator-page .border-border { border-color: var(--op-border) !important; }
  .operator-page .border-border-strong { border-color: var(--op-border-strong) !important; }
  .operator-page .border-info,
  .operator-page .border-secondary-container,
  .operator-page .border-success { border-color: var(--op-border-accent) !important; }
  .operator-page .border-info\/60,
  .operator-page .border-info\/50,
  .operator-page .border-info\/40 { border-color: var(--op-border-accent-soft) !important; }
  .operator-page .border-warning { border-color: var(--op-border-warning) !important; }
  .operator-page .border-warning\/60,
  .operator-page .border-warning\/40 { border-color: var(--op-border-warning-soft) !important; }
  .operator-page .border-danger,
  .operator-page .border-danger\/60 { border-color: var(--op-border-danger) !important; }
  .operator-page .border-success\/60 { border-color: var(--op-border-accent-soft) !important; }
  .operator-page .hover\:border-info:hover,
  .operator-page .hover\:border-info\/60:hover { border-color: var(--op-border-accent) !important; }
  .operator-page .hover\:border-border-strong:hover { border-color: var(--op-border-strong) !important; }
  .operator-page .divide-border > :not(:first-child) { border-color: var(--op-border) !important; }

  .operator-page .op-hero-frame { box-shadow: var(--op-hero-shadow); }
  .operator-page .op-nav-bar { box-shadow: var(--op-nav-shadow); }
  .operator-page .op-pulse-dot { box-shadow: var(--op-pulse-glow); }

  .operator-page .font-mono { font-family: 'JetBrains Mono', monospace !important; }
  .operator-page .font-headline-xl { font-family: 'Rajdhani', sans-serif !important; font-size: 32px; line-height: 40px; letter-spacing: -0.02em; font-weight: 700; }
  .operator-page .font-headline-lg { font-family: 'Rajdhani', sans-serif !important; font-size: 24px; line-height: 32px; letter-spacing: -0.01em; font-weight: 700; }
  .operator-page .font-headline-md { font-family: 'Rajdhani', sans-serif !important; font-size: 18px; line-height: 26px; letter-spacing: -0.005em; font-weight: 600; }
  .operator-page .font-headline-sm { font-family: 'Rajdhani', sans-serif !important; font-size: 14px; line-height: 20px; letter-spacing: 0em; font-weight: 600; }
  .operator-page .font-body-lg { font-family: 'JetBrains Mono', monospace !important; font-size: 16px; line-height: 24px; font-weight: 400; }
  .operator-page .font-body-md { font-family: 'JetBrains Mono', monospace !important; font-size: 14px; line-height: 20px; font-weight: 400; }
  .operator-page .font-body-sm { font-family: 'JetBrains Mono', monospace !important; font-size: 12px; line-height: 18px; font-weight: 400; }
  .operator-page .font-label-lg { font-family: 'JetBrains Mono', monospace !important; font-size: 13px; line-height: 18px; letter-spacing: 0.02em; font-weight: 500; }
  .operator-page .font-label-md { font-family: 'JetBrains Mono', monospace !important; font-size: 12px; line-height: 16px; letter-spacing: 0.04em; font-weight: 500; }
  .operator-page .font-label-sm { font-family: 'JetBrains Mono', monospace !important; font-size: 11px; line-height: 14px; letter-spacing: 0.05em; font-weight: 600; }

  .operator-page .op-editorial-body {
    font-family: var(--font-geist-sans, ui-sans-serif, system-ui, -apple-system, sans-serif) !important;
    font-size: 1.03125rem;
    line-height: 1.65;
    font-weight: 400;
    letter-spacing: -0.005em;
    color: var(--op-text-secondary);
  }
  .operator-page .op-editorial-body-sm {
    font-family: var(--font-geist-sans, ui-sans-serif, system-ui, -apple-system, sans-serif) !important;
    font-size: 0.96875rem;
    line-height: 1.62;
    font-weight: 400;
    color: var(--op-text-tertiary);
  }
  .operator-page .op-editorial-list-item {
    font-family: var(--font-geist-sans, ui-sans-serif, system-ui, -apple-system, sans-serif) !important;
    font-size: 0.9375rem;
    line-height: 1.5;
    font-weight: 500;
    color: var(--op-text-secondary);
  }
  .operator-page .op-editorial-code {
    font-family: 'JetBrains Mono', var(--font-geist-mono, monospace);
    font-size: 0.85em;
    padding: 0.1rem 0.375rem;
    border-radius: 0.25rem;
    background-color: var(--op-surface-container);
    border: 1px solid var(--op-border);
    color: var(--op-text-primary);
  }

  .operator-page .op-shot-btn {
    position: relative;
    display: block;
    width: 100%;
    padding: 0;
    border: 1px solid var(--op-border);
    border-radius: 0.5rem;
    overflow: hidden;
    background-color: var(--op-surface-lowest);
    cursor: zoom-in;
    text-align: left;
    transition: border-color 180ms ease, box-shadow 180ms ease;
  }
  .operator-page .op-shot-btn:hover,
  .operator-page .op-shot-btn:focus-visible {
    border-color: var(--op-border-accent);
  }
  .operator-page .op-shot-btn:focus-visible {
    outline: 2px solid var(--op-border-accent);
    outline-offset: 3px;
  }
  .operator-page .op-shot-btn img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: transform 280ms ease;
  }
  .operator-page .op-shot-btn:hover img,
  .operator-page .op-shot-btn:focus-visible img {
    transform: scale(1.025);
  }
  .operator-page .op-shot-badge {
    position: absolute;
    right: 0.75rem;
    bottom: 0.75rem;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.35rem 0.65rem;
    border-radius: 0.375rem;
    background-color: rgba(8, 11, 16, 0.86);
    color: #F8FAFC;
    border: 1px solid rgba(255, 255, 255, 0.2);
    font-family: var(--font-geist-sans, ui-sans-serif, system-ui, sans-serif);
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1;
    letter-spacing: 0.01em;
    pointer-events: none;
    backdrop-filter: blur(6px);
    transition: background-color 180ms ease, border-color 180ms ease, transform 180ms ease;
  }
  .operator-page .op-shot-btn:hover .op-shot-badge,
  .operator-page .op-shot-btn:focus-visible .op-shot-badge {
    background-color: rgba(6, 95, 70, 0.95);
    border-color: rgba(52, 211, 153, 0.7);
    transform: translateY(-1px);
  }

  .op-lightbox {
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    background-color: rgba(5, 8, 14, 0.9);
    backdrop-filter: blur(8px);
    color: #F8FAFC;
    font-family: var(--font-geist-sans, ui-sans-serif, system-ui, sans-serif);
  }
  .op-lightbox[hidden] {
    display: none !important;
  }
  .op-lightbox-toolbar {
    width: 100%;
    max-width: 80rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 0.75rem;
  }
  .op-lightbox-counter {
    font-family: 'JetBrains Mono', var(--font-geist-mono, monospace);
    font-size: 0.8125rem;
    color: #CBD5E1;
    letter-spacing: 0.04em;
  }
  .op-lightbox-stage {
    position: relative;
    width: 100%;
    max-width: 80rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
  }
  .op-lightbox-figure {
    margin: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
    max-width: 100%;
  }
  .op-lightbox-img {
    display: block;
    max-width: min(88vw, 72rem);
    max-height: 76dvh;
    width: auto;
    height: auto;
    object-fit: contain;
    border-radius: 0.5rem;
    border: 1px solid rgba(255, 255, 255, 0.18);
    background-color: #0B0F17;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.6);
  }
  .op-lightbox-caption {
    max-width: 46rem;
    text-align: center;
    font-size: 0.9375rem;
    line-height: 1.5;
    color: #E2E8F0;
    padding: 0 0.5rem;
  }
  .op-lightbox-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    min-height: 44px;
    padding: 0 0.75rem;
    border-radius: 0.5rem;
    border: 1px solid rgba(255, 255, 255, 0.24);
    background-color: rgba(17, 23, 34, 0.92);
    color: #F8FAFC;
    cursor: pointer;
    transition: background-color 150ms ease, border-color 150ms ease;
    flex-shrink: 0;
  }
  .op-lightbox-btn:hover {
    background-color: #1E293B;
    border-color: #34D399;
  }
  .op-lightbox-btn:focus-visible {
    outline: 2px solid #34D399;
    outline-offset: 2px;
  }
  @media (max-width: 640px) {
    .op-lightbox-stage {
      flex-direction: column;
    }
    .op-lightbox-nav-mobile {
      display: flex;
      gap: 0.75rem;
      margin-top: 0.25rem;
    }
    .op-lightbox-nav-desktop {
      display: none;
    }
    .op-lightbox-img {
      max-width: 94vw;
      max-height: 64dvh;
    }
  }
  @media (min-width: 641px) {
    .op-lightbox-nav-mobile {
      display: none;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .operator-page .op-shot-btn,
    .operator-page .op-shot-btn img,
    .operator-page .op-shot-badge,
    .op-lightbox-btn {
      transition: none !important;
      transform: none !important;
    }
  }
</style>

<div class="operator-page w-full overflow-x-clip px-4 sm:px-6 lg:px-10 py-10 text-text-primary">
<div class="mx-auto w-full max-w-7xl space-y-12">

  <!-- Operational Air-Gap Banner Strip -->
  <aside aria-label="System status" class="w-full bg-surface-container-lowest border border-border rounded-lg py-2 px-4 md:px-6 flex flex-wrap items-center justify-between text-label-sm font-label-sm gap-2">
    <div class="flex items-center gap-2 text-secondary-container">
      <span class="inline-block w-2 h-2 rounded-full bg-secondary-container animate-pulse op-pulse-dot"></span>
      <span class="tracking-widest uppercase">LOCAL AIR-GAP READY / ZERO CLOUD DEPENDENCY</span>
    </div>
    <div class="hidden sm:flex items-center gap-4 text-text-muted">
      <span>SQLCipher AES-256 WAL: <strong class="text-success font-normal">ENCRYPTED</strong></span>
      <span class="text-border">|</span>
      <span>DAEMON: <strong class="text-text-primary font-normal">BACKGROUND TRAY ACTIVE</strong></span>
    </div>
  </aside>

  <!-- In-Page Sticky Tactical Navigation Bar -->
  <div class="sticky top-20 z-40 w-full border border-border bg-surface-container-lowest/95 backdrop-blur-md px-4 md:px-6 py-3 rounded-xl op-nav-bar">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <!-- Brand Logo / Product Name -->
      <div class="flex items-center gap-3">
        <div class="relative w-8 h-8 rounded bg-surface border border-border flex items-center justify-center overflow-hidden">
          <img alt="0perator System Emblem" class="w-6 h-6 object-contain" src="/img/products/0perator/logo.png">
        </div>
        <div class="flex flex-col">
          <span class="text-headline-md font-headline-md tracking-tight font-bold text-text-primary">0perator</span>
          <span class="text-[10px] font-label-sm text-text-muted tracking-wider leading-none">DISPATCH ENGINE v3.2 · RELEASE 1.0.1</span>
        </div>
      </div>
      <!-- Desktop Navigation Links -->
      <nav class="hidden lg:flex items-center space-x-6 text-label-md font-label-md">
        <a class="text-secondary-container font-medium border-b-2 border-secondary-container pb-1 transition-all duration-150" href="#core-engine">Operations Core</a>
        <a class="text-text-muted hover:text-text-primary transition-colors py-1" href="#ai-copilot">AI Copilot</a>
        <a class="text-text-muted hover:text-text-primary transition-colors py-1" href="#route-planner">Architecture</a>
        <a class="text-text-muted hover:text-text-primary transition-colors py-1" href="#security-specs">Security Specs</a>
        <a class="text-text-muted hover:text-text-primary transition-colors py-1" href="#comparison">Comparison</a>
      </nav>
    </div>
  </div>

  <!-- Hero Section: Tactical Mission Control -->
  <section class="relative pt-4 pb-8 overflow-hidden">
    <div class="max-w-6xl mx-auto">
      <!-- Hero Header Cluster -->
      <div class="text-center max-w-4xl mx-auto mb-10">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded bg-info-soft border border-info text-info text-label-sm font-label-sm mb-6">
          <span class="inline-block w-2 h-2 rounded-full bg-info animate-ping"></span>
          <span>BUILT FOR HIGH-TEMPO DISPATCH OPERATIONS • 100% LOCAL-FIRST</span>
        </div>
        <h1 class="text-headline-xl font-headline-xl text-text-primary mb-6 leading-tight text-3xl sm:text-4xl md:text-5xl">
          Local-First Delivery Operations Hub with <span class="text-secondary-container">Zero Telemetry</span>
        </h1>
        <p class="text-body-lg font-body-lg text-text-muted max-w-3xl mx-auto mb-8">
          Engineered for dispatchers, couriers, and warehouse managers who demand absolute privacy, zero cloud subscription fees, and microsecond desktop responsiveness. Encrypted at rest with SQLCipher AES-256, with an optional local Ollama or OpenAI-compatible AI Chat &amp; Order Assistant.
        </p>
        <!-- CTAs & Platforms -->
        <div class="flex flex-wrap items-center justify-center gap-4 mb-8">
          <a class="inline-flex items-center gap-2 px-5 py-3.5 bg-surface border border-info/60 text-secondary-container font-headline-sm rounded hover:bg-surface-elevated hover:border-info transition-all active:scale-95" href="#ai-copilot">
            <span class="material-symbols-outlined text-secondary-container" data-icon="smart_toy">smart_toy</span>
            <span>Local &amp; Cloud LLM Copilot</span>
          </a>
          <a class="inline-flex items-center gap-2 px-5 py-3.5 bg-surface border border-border text-text-secondary font-headline-sm rounded hover:bg-surface-elevated hover:border-border-strong transition-all active:scale-95" href="#security-specs">
            <span class="material-symbols-outlined text-info" data-icon="data_object">data_object</span>
            <span>Explore Architecture Docs</span>
          </a>
        </div>
        <!-- Specs Ticker Bar -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-2 bg-surface-container-low border border-border rounded text-label-sm font-label-sm text-text-secondary">
          <div class="flex items-center justify-center gap-1.5 px-3 py-1 bg-surface rounded">
            <span class="text-success material-symbols-outlined text-sm" data-icon="smart_toy">smart_toy</span>
            <span>Ollama / 9router LLM</span>
          </div>
          <div class="flex items-center justify-center gap-1.5 px-3 py-1 bg-surface rounded">
            <span class="text-info material-symbols-outlined text-sm" data-icon="shield">shield</span>
            <span>Zero Telemetry</span>
          </div>
          <div class="flex items-center justify-center gap-1.5 px-3 py-1 bg-surface rounded">
            <span class="text-warning material-symbols-outlined text-sm" data-icon="key">key</span>
            <span>SQLCipher AES-256</span>
          </div>
          <div class="flex items-center justify-center gap-1.5 px-3 py-1 bg-surface rounded">
            <span class="text-secondary-container material-symbols-outlined text-sm" data-icon="password">password</span>
            <span>Argon2id Master PIN</span>
          </div>
          <div class="flex items-center justify-center gap-1.5 px-3 py-1 bg-surface rounded col-span-2 sm:col-span-1">
            <span class="text-primary-container material-symbols-outlined text-sm" data-icon="memory">memory</span>
            <span>Wails v3 + Go 1.26</span>
          </div>
        </div>
      </div>
      <!-- High-Fidelity Hero Workstation Mockup (Dispatch Console) -->
      <div class="relative rounded-xl border border-border-strong bg-surface op-hero-frame overflow-hidden" data-op-unveil="up" data-unveil-variant="zoom" data-unveil-duration="0.65">
        <!-- Mockup Title Bar -->
        <div class="h-10 bg-surface-container-lowest border-b border-border flex items-center justify-between px-4 text-label-sm font-label-sm select-none">
          <div class="flex items-center gap-2">
            <div class="flex items-center gap-1.5 mr-2">
              <span class="w-3 h-3 rounded-full bg-danger border border-danger/60 inline-block"></span>
              <span class="w-3 h-3 rounded-full bg-warning border border-warning/60 inline-block"></span>
              <span class="w-3 h-3 rounded-full bg-success border border-success/60 inline-block"></span>
            </div>
            <div class="flex items-center gap-1 text-text-muted">
              <img alt="0perator" class="w-3.5 h-3.5 inline-block opacity-80" src="/img/products/0perator/logo.png">
              <span class="text-text-secondary">0perator Client Workstation</span>
              <span class="text-border">/</span>
              <span class="text-text-muted">Central Hub Stockholm South</span>
            </div>
          </div>
          <div class="flex items-center gap-3 text-text-muted">
            <span class="flex items-center gap-1 text-success">
              <span class="w-1.5 h-1.5 rounded-full bg-success"></span>
              <span>DAEMON SYNC 100%</span>
            </span>
            <span class="bg-surface-elevated px-2 py-0.5 rounded text-[10px] text-text-secondary border border-border">PID: 40924</span>
          </div>
        </div>
        <!-- Real Screenshot Display -->
        <div class="bg-surface-container-lowest p-2">
          <button
            type="button"
            class="op-shot-btn"
            data-op-lightbox-src="/img/products/0perator/routeplaner.png"
            data-op-lightbox-alt="0perator Dispatch Console Workstation Interface"
            data-op-lightbox-caption="0perator Client Workstation — Multi-driver Dispatch Console & Route Planner"
            aria-label="Expand screenshot: 0perator Dispatch Console Workstation Interface"
          >
            <img src="/img/products/0perator/routeplaner.png" alt="0perator Dispatch Console Workstation Interface" class="w-full h-auto object-cover shadow-inner" />
            <span class="op-shot-badge" aria-hidden="true">
              <span class="material-symbols-outlined" style="font-size:15px;">open_in_full</span>
              <span>Expand</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- Core Capabilities Matrix (2-Up Spacious Grid) -->
  <section class="py-12 lg:py-14 border-t border-border bg-surface-container-lowest/60 rounded-2xl p-6 sm:p-8 lg:p-10" id="core-engine">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-duration="0.55">
      <div>
        <div class="text-label-sm font-label-sm text-secondary-container uppercase tracking-wider mb-2">Instrument-Grade Control</div>
        <h2 class="text-headline-lg font-headline-lg text-text-primary text-2xl md:text-3xl">Complete Operational Dispatch Subsystems</h2>
      </div>
      <p class="text-text-muted max-w-md mt-2 md:mt-0 text-body-md font-body-md">
        Purpose-built for zero-friction distribution centers. No cloud sync hangs, no web browser bloat, no subscription locks.
      </p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Card 01: Inbox -->
      <article class="bg-surface p-6 sm:p-7 rounded-xl border border-border hover:border-info transition-all duration-200 flex flex-col justify-between gap-5 overflow-hidden" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0" data-unveil-duration="0.6">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <div class="w-10 h-10 rounded bg-info-soft border border-info flex items-center justify-center text-info">
              <span class="material-symbols-outlined" data-icon="mark_chat_unread">mark_chat_unread</span>
            </div>
            <span class="px-2.5 py-1 rounded bg-surface-container border border-border font-mono text-xs font-semibold tracking-widest text-text-muted">01 / INBOX</span>
          </div>
          <h3 class="text-headline-md font-headline-md text-text-primary mb-2.5">Signal &amp; WhatsApp Ticket Inbox</h3>
          <p class="text-body-md font-body-md text-text-muted leading-relaxed">
            Unified multi-account messaging console with cross-platform message deletion, drag-and-drop file/audio/document staging, synced contact avatars, disappearing timer support, and 1-click order creation.
          </p>
        </div>
        <div class="space-y-4">
          <button
            type="button"
            class="op-shot-btn aspect-[16/10]"
            data-op-lightbox-src="/img/products/0perator/ticket.png"
            data-op-lightbox-alt="Ticket Inbox Subsystem"
            data-op-lightbox-caption="01 / Inbox — Signal & WhatsApp Ticket Inbox with multi-account chat and 1-click order creation"
            aria-label="Expand screenshot: Signal & WhatsApp Ticket Inbox"
          >
            <img src="/img/products/0perator/ticket.png" alt="Ticket Inbox Subsystem" loading="lazy" />
            <span class="op-shot-badge" aria-hidden="true">
              <span class="material-symbols-outlined" style="font-size:15px;">open_in_full</span>
              <span>Expand</span>
            </span>
          </button>
          <div class="px-3 py-2.5 bg-surface-container rounded border border-border font-label-sm text-label-sm text-secondary-container">
            • Cross-Platform Delete • Drag &amp; Drop Attachments
          </div>
        </div>
      </article>
      <!-- Card 02: Driver -->
      <article class="bg-surface p-6 sm:p-7 rounded-xl border border-border hover:border-info transition-all duration-200 flex flex-col justify-between gap-5 overflow-hidden" id="route-planner" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0.09" data-unveil-duration="0.6">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <div class="w-10 h-10 rounded bg-info-soft border border-info flex items-center justify-center text-info">
              <span class="material-symbols-outlined" data-icon="alt_route">alt_route</span>
            </div>
            <span class="px-2.5 py-1 rounded bg-surface-container border border-border font-mono text-xs font-semibold tracking-widest text-text-muted">02 / DRIVER</span>
          </div>
          <h3 class="text-headline-md font-headline-md text-text-primary mb-2.5">Multi-Driver Route Planner &amp; Banned Streets</h3>
          <p class="text-body-md font-body-md text-text-muted leading-relaxed">
            Simultaneous multi-driver Leaflet map with independent per-driver 2-Opt TSP optimization, Swedish address autocomplete, rest breaks, and a Haversine Banned Streets engine with 1-click safe perimeter alternatives.
          </p>
        </div>
        <div class="space-y-4">
          <button
            type="button"
            class="op-shot-btn aspect-[16/10]"
            data-op-lightbox-src="/img/products/0perator/routeplaner.png"
            data-op-lightbox-alt="Route Planner Subsystem"
            data-op-lightbox-caption="02 / Driver — Multi-Driver Route Planner with per-driver 2-Opt TSP and Banned Streets perimeter guard"
            aria-label="Expand screenshot: Multi-Driver Route Planner & Banned Streets"
          >
            <img src="/img/products/0perator/routeplaner.png" alt="Route Planner Subsystem" loading="lazy" />
            <span class="op-shot-badge" aria-hidden="true">
              <span class="material-symbols-outlined" style="font-size:15px;">open_in_full</span>
              <span>Expand</span>
            </span>
          </button>
          <div class="px-3 py-2.5 bg-surface-container rounded border border-border font-label-sm text-label-sm text-secondary-container">
            • Per-Driver 2-Opt TSP • Haversine Hazard Guard
          </div>
        </div>
      </article>
      <!-- Card 03: Warehouse -->
      <article class="bg-surface p-6 sm:p-7 rounded-xl border border-border hover:border-info transition-all duration-200 flex flex-col justify-between gap-5 overflow-hidden" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0" data-unveil-duration="0.6">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <div class="w-10 h-10 rounded bg-info-soft border border-info flex items-center justify-center text-info">
              <span class="material-symbols-outlined" data-icon="scale">scale</span>
            </div>
            <span class="px-2.5 py-1 rounded bg-surface-container border border-border font-mono text-xs font-semibold tracking-widest text-text-muted">03 / WAREHOUSE</span>
          </div>
          <h3 class="text-headline-md font-headline-md text-text-primary mb-2.5">Warehouse &amp; Packing Conversion</h3>
          <p class="text-body-md font-body-md text-text-muted leading-relaxed">
            Dual stock tracking bridges the gap between bulk storage and field dispatch. Real-time yield calculators (1 kg → 143 bags) automatically update driver stashes and prevent phantom inventory drift.
          </p>
        </div>
        <div class="space-y-4">
          <button
            type="button"
            class="op-shot-btn aspect-[16/10]"
            data-op-lightbox-src="/img/products/0perator/warehouse.png"
            data-op-lightbox-alt="Warehouse Subsystem"
            data-op-lightbox-caption="03 / Warehouse — Dual bulk-to-bag yield tracking and immutable driver stashes"
            aria-label="Expand screenshot: Warehouse & Packing Conversion"
          >
            <img src="/img/products/0perator/warehouse.png" alt="Warehouse Subsystem" loading="lazy" />
            <span class="op-shot-badge" aria-hidden="true">
              <span class="material-symbols-outlined" style="font-size:15px;">open_in_full</span>
              <span>Expand</span>
            </span>
          </button>
          <div class="px-3 py-2.5 bg-surface-container rounded border border-border font-label-sm text-label-sm text-secondary-container">
            • Auto Yield Reconciliation • Immutable Driver Stashes
          </div>
        </div>
      </article>
      <!-- Card 04: Menu Builder & Catch Words -->
      <article class="bg-surface p-6 sm:p-7 rounded-xl border border-info/50 hover:border-info transition-all duration-200 flex flex-col justify-between gap-5 overflow-hidden" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0.09" data-unveil-duration="0.6">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <div class="w-10 h-10 rounded bg-info-soft border border-info flex items-center justify-center text-info">
              <span class="material-symbols-outlined" data-icon="bolt">bolt</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-2 py-1 rounded bg-info-soft border border-info/50 font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary-container">Auto-Send</span>
              <span class="px-2.5 py-1 rounded bg-surface-container border border-border font-mono text-xs font-semibold tracking-widest text-text-muted">04 / MENU</span>
            </div>
          </div>
          <h3 class="text-headline-md font-headline-md text-text-primary mb-2.5">Menu Builder &amp; Catch Words</h3>
          <p class="text-body-md font-body-md text-text-muted leading-relaxed">
            Generate live price lists straight from warehouse stock—toggle items, emojis, bulk tiers, headers, and footers, then wire them to <strong class="text-text-primary">catch words</strong> like <code class="op-editorial-code">menu</code>, <code class="op-editorial-code">/menu</code>, or <code class="op-editorial-code">dropin</code> per Signal or WhatsApp account. The moment a customer texts a trigger, 0perator <strong class="text-text-primary">auto-sends</strong> the reply—zero copy-pasting, zero manual babysitting.
          </p>
        </div>
        <div class="space-y-4">
          <button
            type="button"
            class="op-shot-btn aspect-[16/10]"
            data-op-lightbox-src="/img/products/0perator/meny.png"
            data-op-lightbox-alt="Menu Builder and Catch Words"
            data-op-lightbox-caption="04 / Menu Builder & Catch Words — Live price-list generator with per-account keyword triggers and automatic reply sending"
            aria-label="Expand screenshot: Menu Builder & Catch Words"
          >
            <img src="/img/products/0perator/meny.png" alt="Menu Builder and Catch Words" loading="lazy" />
            <span class="op-shot-badge" aria-hidden="true">
              <span class="material-symbols-outlined" style="font-size:15px;">open_in_full</span>
              <span>Expand</span>
            </span>
          </button>
          <div class="px-3 py-2.5 bg-info-soft rounded border border-info/40 font-label-sm text-label-sm text-secondary-container">
            • Catch Words Auto-Send • 1-Click Paste Live Menu • Per-Account Rules
          </div>
        </div>
      </article>
      <!-- Card 05: Financials -->
      <article class="bg-surface p-6 sm:p-7 rounded-xl border border-border hover:border-info transition-all duration-200 flex flex-col justify-between gap-5 overflow-hidden" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0" data-unveil-duration="0.6">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <div class="w-10 h-10 rounded bg-info-soft border border-info flex items-center justify-center text-info">
              <span class="material-symbols-outlined" data-icon="payments">payments</span>
            </div>
            <span class="px-2.5 py-1 rounded bg-surface-container border border-border font-mono text-xs font-semibold tracking-widest text-text-muted">05 / FINANCIALS</span>
          </div>
          <h3 class="text-headline-md font-headline-md text-text-primary mb-2.5">Cash Drops, Live Til &amp; Org Reports</h3>
          <p class="text-body-md font-body-md text-text-muted leading-relaxed">
            End-of-shift physical cash accounting with live til reconciliation, Organization and Driver report views, immutable double-entry audit trails in SEK, and RFC 4180 CSV / Excel exports for offline safes.
          </p>
        </div>
        <div class="space-y-4">
          <button
            type="button"
            class="op-shot-btn aspect-[16/10]"
            data-op-lightbox-src="/img/products/0perator/reports.png"
            data-op-lightbox-alt="Cash Drops and Reports"
            data-op-lightbox-caption="05 / Financials — Cash Drops, Live Til & Org Reports with double-entry SEK accounting and CSV/Excel exports"
            aria-label="Expand screenshot: Cash Drops, Live Til & Org Reports"
          >
            <img src="/img/products/0perator/reports.png" alt="Cash Drops and Reports" loading="lazy" />
            <span class="op-shot-badge" aria-hidden="true">
              <span class="material-symbols-outlined" style="font-size:15px;">open_in_full</span>
              <span>Expand</span>
            </span>
          </button>
          <div class="px-3 py-2.5 bg-surface-container rounded border border-border font-label-sm text-label-sm text-secondary-container">
            • Live Til &amp; Org Reports • RFC 4180 CSV / Excel
          </div>
        </div>
      </article>
      <!-- Card 06: Brain -->
      <article class="bg-surface p-6 sm:p-7 rounded-xl border border-border hover:border-info transition-all duration-200 flex flex-col justify-between gap-5 overflow-hidden" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0.09" data-unveil-duration="0.6">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <div class="w-10 h-10 rounded bg-info-soft border border-info flex items-center justify-center text-info">
              <span class="material-symbols-outlined" data-icon="psychology">psychology</span>
            </div>
            <span class="px-2.5 py-1 rounded bg-surface-container border border-border font-mono text-xs font-semibold tracking-widest text-text-muted">06 / BRAIN</span>
          </div>
          <h3 class="text-headline-md font-headline-md text-text-primary mb-2.5">Brain 2.0 AI Forecasting</h3>
          <p class="text-body-md font-body-md text-text-muted leading-relaxed">
            Embedded local Facebook Prophet time-series engine. Predicts stockout depletion velocity, tomorrow's automated pack list, and courier load using a 7-day blended moving average on bare-metal local hardware without external API calls.
          </p>
        </div>
        <div class="space-y-4">
          <button
            type="button"
            class="op-shot-btn aspect-[16/10]"
            data-op-lightbox-src="/img/products/0perator/brain.png"
            data-op-lightbox-alt="Brain AI Forecasting"
            data-op-lightbox-caption="06 / Brain — Local Prophet time-series stockout and pack-list predictions"
            aria-label="Expand screenshot: Brain 2.0 AI Forecasting"
          >
            <img src="/img/products/0perator/brain.png" alt="Brain AI Forecasting" loading="lazy" />
            <span class="op-shot-badge" aria-hidden="true">
              <span class="material-symbols-outlined" style="font-size:15px;">open_in_full</span>
              <span>Expand</span>
            </span>
          </button>
          <div class="px-3 py-2.5 bg-surface-container rounded border border-border font-label-sm text-label-sm text-secondary-container">
            • Embedded Prophet Model • Zero External API Latency
          </div>
        </div>
      </article>
    </div>
  </section>

  <!-- Local & Cloud LLM Copilot: Auto-Answer & Draft Replies -->
  <section class="py-12 lg:py-14 border-t border-border bg-surface-container-lowest/80 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8" id="ai-copilot">
    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-duration="0.55">
      <div class="max-w-2xl space-y-3">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded bg-info-soft border border-info/50 text-secondary-container text-label-sm font-label-sm uppercase tracking-wider">
          <span class="material-symbols-outlined text-sm" data-icon="smart_toy">smart_toy</span>
          <span>Inbox AI</span>
        </div>
        <h2 class="text-headline-lg font-headline-lg text-text-primary text-2xl md:text-3xl">Auto-Answer &amp; Draft Replies</h2>
        <p class="op-editorial-body">
          Hook your Signal and WhatsApp inbox up to local Ollama or any OpenAI-compatible API. It answers regulars, quotes your real menu, and queues orders without leaving Go.
        </p>
      </div>
      <div class="flex flex-wrap gap-2.5 text-label-sm font-label-sm">
        <span class="px-3 py-1.5 rounded bg-surface border border-border text-secondary-container">LOCAL OLLAMA</span>
        <span class="px-3 py-1.5 rounded bg-surface border border-border text-info">OPENAI-COMPATIBLE / 9ROUTER</span>
        <span class="px-3 py-1.5 rounded bg-surface border border-border text-warning">RUNS OFFLINE</span>
      </div>
    </div>
    <!-- Dual Operating Modes -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-7">
      <article class="bg-surface p-6 sm:p-7 rounded-xl border border-info/50 flex flex-col justify-between gap-6" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0" data-unveil-duration="0.6">
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded bg-info-soft border border-info flex items-center justify-center text-secondary-container shrink-0">
                <span class="material-symbols-outlined text-lg" data-icon="auto_mode">auto_mode</span>
              </div>
              <h3 class="text-headline-md font-headline-md text-text-primary">Auto-Reply</h3>
            </div>
            <span class="px-2.5 py-1 rounded bg-info-soft border border-info/50 text-secondary-container text-[11px] font-label-sm uppercase shrink-0">Per chat</span>
          </div>
          <p class="op-editorial-body">
            Turn it on per customer from the chat sidebar. It quotes your exact Menu Builder prices, confirms items, address, and drop window, then logs a pending cash order.
          </p>
        </div>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-border list-none m-0 p-0">
          <li class="op-editorial-list-item bg-surface-container-low px-3.5 py-2.5 rounded-lg border border-border">Pulls live Menu Builder prices</li>
          <li class="op-editorial-list-item bg-surface-container-low px-3.5 py-2.5 rounded-lg border border-border">Blocks duplicate active orders</li>
          <li class="op-editorial-list-item bg-surface-container-low px-3.5 py-2.5 rounded-lg border border-border">Handles bulk tier pricing</li>
          <li class="op-editorial-list-item bg-surface-container-low px-3.5 py-2.5 rounded-lg border border-border">Cash orders only</li>
        </ul>
      </article>
      <article class="bg-surface p-6 sm:p-7 rounded-xl border border-border hover:border-info/60 transition-colors flex flex-col justify-between gap-6" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0.09" data-unveil-duration="0.6">
        <div class="space-y-4">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded bg-warning-soft border border-warning/60 flex items-center justify-center text-warning shrink-0">
                <span class="material-symbols-outlined text-lg" data-icon="edit_note">edit_note</span>
              </div>
              <h3 class="text-headline-md font-headline-md text-text-primary">Draft Mode</h3>
            </div>
            <span class="px-2.5 py-1 rounded bg-warning-soft border border-warning/40 text-warning text-[11px] font-label-sm uppercase shrink-0">Manual send</span>
          </div>
          <p class="op-editorial-body">
            Prefer to hit send yourself? Draft Mode writes a reply and pre-fills the order card above your composer. One click to edit, send, or add the order.
          </p>
        </div>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-border list-none m-0 p-0">
          <li class="op-editorial-list-item bg-surface-container-low px-3.5 py-2.5 rounded-lg border border-border">Never auto-sends</li>
          <li class="op-editorial-list-item bg-surface-container-low px-3.5 py-2.5 rounded-lg border border-border">Skips Auto-Reply chats</li>
          <li class="op-editorial-list-item bg-surface-container-low px-3.5 py-2.5 rounded-lg border border-border">One-click order card</li>
          <li class="op-editorial-list-item bg-surface-container-low px-3.5 py-2.5 rounded-lg border border-border">Cancelable mid-reply</li>
        </ul>
      </article>
    </div>
    <!-- Providers, Guardrails & Operator Controls -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-surface-elevated p-6 rounded-xl border border-border space-y-3" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0" data-unveil-duration="0.55">
        <div class="flex items-center gap-2.5 text-secondary-container">
          <span class="material-symbols-outlined text-lg" data-icon="hub">hub</span>
          <h4 class="font-headline-md text-headline-md text-text-primary">Local or Cloud Models</h4>
        </div>
        <p class="op-editorial-body-sm">
          Run local Ollama models kept warm in RAM, or plug in 9router. API keys stay encrypted in SQLCipher.
        </p>
      </div>
      <div class="bg-surface-elevated p-6 rounded-xl border border-border space-y-3" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0.08" data-unveil-duration="0.55">
        <div class="flex items-center gap-2.5 text-warning">
          <span class="material-symbols-outlined text-lg" data-icon="gpp_good">gpp_good</span>
          <h4 class="font-headline-md text-headline-md text-text-primary">Hard Order Guardrails</h4>
        </div>
        <p class="op-editorial-body-sm">
          No guessed addresses: orders only go through with a real or saved address. Replies match Swedish or English and strip stray markdown.
        </p>
      </div>
      <div class="bg-surface-elevated p-6 rounded-xl border border-border space-y-3" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0.16" data-unveil-duration="0.55">
        <div class="flex items-center gap-2.5 text-info">
          <span class="material-symbols-outlined text-lg" data-icon="tune">tune</span>
          <h4 class="font-headline-md text-headline-md text-text-primary">Your Tone, Live Logs</h4>
        </div>
        <p class="op-editorial-body-sm">
          Sample up to 500 recent messages to match how you actually talk. Includes a 6-second reply debounce and a live AI debug log.
        </p>
      </div>
    </div>
  </section>

  <!-- Security & Architecture Deep Dive -->
  <section class="py-12 border-t border-border" id="security-specs">
    <div class="max-w-3xl mb-10" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-duration="0.55">
      <div class="text-label-sm font-label-sm text-info uppercase tracking-wider mb-2">Application Security Assessment</div>
      <h2 class="text-headline-lg font-headline-lg text-text-primary text-2xl md:text-3xl mb-3">Local Database Security Review</h2>
      <p class="text-text-muted text-body-lg font-body-lg">
        The operational database uses SQLCipher. OPlane's assessment identified unresolved findings, so this review is not a certification or a guarantee that the application is free of vulnerabilities.
      </p>
    </div>
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Code Architecture Visual Tree -->
      <div class="lg:col-span-5 bg-surface border border-border rounded-xl p-5 font-headline-sm text-body-sm overflow-x-auto" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0" data-unveil-duration="0.6">
        <div class="flex items-center justify-between pb-3 mb-3 border-b border-border text-label-sm font-label-sm">
          <span class="text-text-secondary">0perator Core File Hierarchy</span>
          <span class="text-info font-mono">Go 1.26 + Wails v3</span>
        </div>
        <div class="space-y-1.5 text-text-muted font-mono text-[13px]">
          <div class="text-text-primary font-bold">0perator/app/</div>
          <div class="pl-4 text-secondary-container">└── main.go <span class="text-text-muted text-[11px]">// Window lifecycle, tray &amp; service wiring</span></div>
          <div class="pl-4 text-text-secondary">└── db/</div>
          <div class="pl-8 text-primary">│&nbsp;&nbsp;└── db.go <span class="text-text-muted text-[11px]">// SQLCipher AES-256 engine &amp; migrations</span></div>
          <div class="pl-8 text-primary">│&nbsp;&nbsp;└── database_service.go <span class="text-text-muted text-[11px]">// AES-256 WAL CRUD &amp; settings</span></div>
          <div class="pl-4 text-text-secondary">└── services/</div>
          <div class="pl-8 text-secondary-container">│&nbsp;&nbsp;└── ai/ai_service.go <span class="text-text-muted text-[11px]">// Local Ollama &amp; 9router LLM copilot</span></div>
          <div class="pl-8 text-warning">│&nbsp;&nbsp;└── analytics/brain_service.go <span class="text-text-muted text-[11px]">// Embedded Prophet forecasting</span></div>
          <div class="pl-8 text-info">│&nbsp;&nbsp;└── messaging/signal_service.go <span class="text-text-muted text-[11px]">// Signal-CLI TCP 7583 bridge</span></div>
          <div class="pl-8 text-success">│&nbsp;&nbsp;└── messaging/whatsapp_service.go <span class="text-text-muted text-[11px]">// Whatsmeow multi-device daemon</span></div>
          <div class="pl-4 text-text-secondary">└── data/</div>
          <div class="pl-8 text-danger">└── operator.db <span class="text-text-muted text-[11px]">// SQLCipher AES-256 encrypted vault</span></div>
        </div>
        <div class="mt-4 pt-3 border-t border-border flex items-center justify-between text-label-sm font-label-sm text-text-muted">
          <span>LOCAL OLLAMA AIR-GAP OR OPTIONAL /v1</span>
          <span class="text-success font-bold">ZERO TELEMETRY</span>
        </div>
      </div>
      <!-- Cryptographic Details & Backup Architecture -->
      <div class="lg:col-span-7 space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Detail Card 1 -->
          <div class="bg-surface p-5 rounded-xl border border-border" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0.06" data-unveil-duration="0.55">
            <div class="flex items-center gap-2 text-warning mb-2">
              <span class="material-symbols-outlined text-lg" data-icon="lock">lock</span>
              <h4 class="font-headline-sm text-headline-sm text-text-primary">Argon2id Master PIN</h4>
            </div>
            <p class="text-body-sm font-body-sm text-text-muted">
              Passphrase hashing configured with 64 MB memory cost, 4 parallel threads, and 1 iteration. Unlocks encrypted SQLCipher memory buffers on startup.
            </p>
            <div class="mt-3 text-[11px] font-label-sm text-warning bg-warning-soft px-2 py-1 rounded border border-warning/40">
              Memory-Hard KDF Verification
            </div>
          </div>
          <!-- Detail Card 2 -->
          <div class="bg-surface p-5 rounded-xl border border-border" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0.12" data-unveil-duration="0.55">
            <div class="flex items-center gap-2 text-info mb-2">
              <span class="material-symbols-outlined text-lg" data-icon="database">database</span>
              <h4 class="font-headline-sm text-headline-sm text-text-primary">SQLCipher WAL Mode</h4>
            </div>
            <p class="text-body-sm font-body-sm text-text-muted">
              Write-Ahead Logging provides microsecond disk transactions without read locks. Zero plaintext leakage to swap space or operating system memory dumps.
            </p>
            <div class="mt-3 text-[11px] font-label-sm text-info bg-info-soft px-2 py-1 rounded border border-info/40">
              Page-level HMAC Checksumming
            </div>
          </div>
        </div>
        <!-- Security Review Section -->
        <div class="bg-surface-elevated p-6 rounded-xl border border-border" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-delay="0.12" data-unveil-duration="0.6">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div class="flex items-center gap-2 text-info">
              <span class="material-symbols-outlined" data-icon="verified_user">verified_user</span>
              <h4 class="font-headline-sm text-headline-sm text-text-primary">Security Reviewed by OPlane</h4>
            </div>
            <svg class="h-6 w-auto text-text-primary" viewBox="0 0 3334 900" role="img" aria-labelledby="oplane-logo-title" xmlns="http://www.w3.org/2000/svg">
              <title id="oplane-logo-title">OPlane</title>
              <g fill="currentColor" fill-rule="nonzero">
                <path d="M1190.625,670.708c-107.708,0 -183.083,-82.875 -183.083,-204.917c0,-122.042 75.333,-204.917 183.083,-204.917c107.75,0 183.042,82.875 183.042,204.917c0,122.042 -75.333,204.917 -183.042,204.917Zm0,-58c69.292,0 114.5,-57.25 114.5,-146.917c0,-89.667 -45.208,-147.667 -114.5,-147.667c-69.292,0 -114.5,57.25 -114.5,147.667c0,90.417 45.208,146.917 114.5,146.917Z"/>
                <path d="M1489.708,605.167l0,150.417l-67.792,0l0,-487.167l67.792,0l0,57.25c23.375,-38.417 67.042,-64.792 122.042,-64.792c109.25,0 171.75,92.667 171.75,204.917c0,112.25 -62.5,204.917 -171.75,204.917c-55,0 -98.667,-26.375 -122.042,-65.542Zm-1.5,-125.042c0,90.375 55.75,131.083 111.458,131.083c73.833,0 115.25,-61.042 115.25,-145.417c0,-84.375 -41.417,-145.375 -115.25,-145.375c-55.75,0 -111.458,39.917 -111.458,131.833l0,27.875Z"/>
                <rect x="1831.75" y="177.75" width="67.792" height="484.667"/>
                <path d="M1943.958,556.208c0,-78.333 61.042,-110.75 149.167,-128.833l95.667,-19.583l0,-16.583c0,-45.208 -24.875,-70.833 -77.583,-70.833c-49.708,0 -79.125,23.375 -91.167,67.042l-64.042,-16.583c18.833,-64.042 76.833,-110 157.458,-110c88.125,0 142.375,42.958 142.375,127.333l0,192.083c0,25.625 15.833,33.875 42.208,27.875l0,54.25c-60.292,7.542 -94.917,-6.792 -103.208,-44.458c-24.125,30.875 -67.792,51.25 -121.292,51.25c-71.583,0 -129.583,-42.167 -129.583,-113l-0,0.042Zm244.833,-95.667l-76.833,16.583c-60.25,12.042 -100.958,28.625 -100.958,76.083c0,38.417 27.875,61 70.833,61c58,0 106.958,-35.417 106.958,-85.875l0,-67.792Z"/>
                <path d="M2333.417,268.417l67.792,0l0,53.5c22.625,-32.375 61.75,-61.042 117.5,-61.042c83.625,0 131.083,58 131.083,141.625l0,259.875l-67.792,0l0,-241.833c0,-55 -23.375,-96.417 -82.125,-96.417c-49,0 -98.708,37.667 -98.708,103.208l0,235.042l-67.792,0l0,-394l0.042,0.042Z"/>
                <path d="M2693.5,465.792c0,-117.5 74.583,-204.917 181.542,-204.917c106.958,0 168,83.625 168,192.833l0,22.625l-284.75,0c3.75,82.875 51.25,135.583 119.792,135.583c52.75,0 90.417,-28.625 102.458,-75.333l59.5,21.083c-24.125,70.083 -83.625,113 -161.958,113c-109.208,0 -184.583,-83.625 -184.583,-204.917l-0,0.042Zm68.583,-41.417l212.458,0c-1.5,-55.75 -31.625,-105.458 -100.208,-105.458c-57.25,0 -100.208,38.417 -112.25,105.458Z"/>
              </g>
              <g fill="currentColor" fill-rule="nonzero">
                <path d="M387.292,466.583l137.375,94.167c27.458,18.833 63.708,18.833 91.167,0l137.375,-94.167l-136.958,-94.042c-27.708,-19.042 -64.25,-19.042 -91.958,0l-136.958,94.042l-0.042,0Z"/>
                <path d="M570.25,261.833c104.083,0 189.958,77.708 202.958,178.25l62.958,-43.167c18.917,-13 18.958,-40.917 0,-53.917l-219.958,-151c-27.708,-19.042 -64.25,-19.042 -91.958,0l-219.75,150.875c-19,13.042 -19,41.125 0,54.167l62.75,43c13,-100.542 98.875,-178.25 202.958,-178.25l0.042,0.042Z"/>
                <path d="M570.25,671.292c-104,0 -189.875,-77.583 -202.958,-178.042l-62.792,43.125c-19,13.042 -19,41.125 0,54.167l220.125,150.917c27.458,18.833 63.708,18.833 91.167,0l220.333,-151.042c18.917,-13 18.958,-40.917 0,-53.917l-63,-43.25c-13.083,100.458 -98.917,178.042 -202.958,178.042l0.083,-0Z"/>
                <path d="M387.292,466.583l136.917,93.875c27.75,19 64.333,19 92.083,0l136.917,-93.875l-136.875,-93.958c-27.75,-19.042 -64.417,-19.042 -92.167,0l-136.875,93.958Z"/>
              </g>
            </svg>
          </div>
          <p class="text-body-md font-body-md text-text-muted mb-4">
            OPlane completed an application security assessment. Its report includes unresolved findings. This assessment is not a certification or a guarantee that 0perator is free of vulnerabilities.
          </p>
          <div class="mt-4 flex flex-wrap items-center gap-3 text-label-sm font-label-sm text-text-muted">
            <span class="text-success">Vulnerability surface assessed</span>
            <span class="text-border">|</span>
            <span class="text-success">Architectural risks assessed</span>
            <span class="text-border">|</span>
            <span class="text-warning">Unresolved findings remain</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Why Local-First vs Cloud Dispatch SaaS Table -->
  <section class="py-12 border-t border-border bg-surface-container-lowest/60 rounded-2xl p-6" id="comparison">
    <div class="text-center max-w-2xl mx-auto mb-10" data-op-unveil="up" data-unveil-variant="wipe" data-unveil-duration="0.55">
      <div class="text-label-sm font-label-sm text-secondary-container uppercase tracking-wider mb-2">Direct Architecture Comparison</div>
      <h2 class="text-headline-lg font-headline-lg text-text-primary text-2xl md:text-3xl mb-3">0perator vs. Monolithic Cloud SaaS</h2>
      <p class="text-text-muted text-body-md font-body-md">
        Compare our local-first dispatch client against mainstream delivery SaaS providers.
      </p>
    </div>
    <div class="overflow-x-auto rounded-xl border border-border" data-op-unveil="up" data-unveil-variant="arch" data-unveil-duration="0.65">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-surface-dim border-b border-border text-label-sm font-label-sm text-text-muted uppercase">
            <th class="p-4">Operational Dimension</th>
            <th class="p-4 bg-surface-elevated/50 text-secondary-container">0perator Desktop (v3.2)</th>
            <th class="p-4">Standard Cloud Dispatch SaaS</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border border-border text-body-md font-body-md">
          <tr class="hover:bg-surface-elevated transition-colors">
            <td class="p-4 font-medium text-text-primary flex items-center gap-2">
              <span class="material-symbols-outlined text-info text-base" data-icon="paid">paid</span>
              Software Licensing &amp; Monthly Fees
            </td>
            <td class="p-4 font-headline-sm text-success font-bold bg-surface-elevated/30">
              $0 / Month (100% Free &amp; Open Source)
            </td>
            <td class="p-4 text-text-muted">
              $399 - $899+ / Month per dispatcher
            </td>
          </tr>
          <tr class="hover:bg-surface-elevated transition-colors">
            <td class="p-4 font-medium text-text-primary flex items-center gap-2">
              <span class="material-symbols-outlined text-info text-base" data-icon="hard_drive">hard_drive</span>
              Data Storage &amp; Master Ledger
            </td>
            <td class="p-4 font-headline-sm text-text-primary bg-surface-elevated/30">
              100% On-Disk Encrypted (SQLCipher AES-256)
            </td>
            <td class="p-4 text-text-muted">
              Third-party multi-tenant AWS / GCP cluster
            </td>
          </tr>
          <tr class="hover:bg-surface-elevated transition-colors">
            <td class="p-4 font-medium text-text-primary flex items-center gap-2">
              <span class="material-symbols-outlined text-info text-base" data-icon="cloud_off">cloud_off</span>
              Network Outage &amp; ISP Downtime
            </td>
            <td class="p-4 font-headline-sm text-success font-bold bg-surface-elevated/30">
              Zero Interruption (Fully Functional Offline)
            </td>
            <td class="p-4 text-danger">
              Total Operational Halt (Web App Unusable)
            </td>
          </tr>
          <tr class="hover:bg-surface-elevated transition-colors">
            <td class="p-4 font-medium text-text-primary flex items-center gap-2">
              <span class="material-symbols-outlined text-info text-base" data-icon="speed">speed</span>
              Interface Latency &amp; Dispatch Velocity
            </td>
            <td class="p-4 font-headline-sm text-secondary-container font-bold bg-surface-elevated/30">
              &lt; 1 millisecond (Native Wails v3 + Go)
            </td>
            <td class="p-4 text-text-muted">
              450ms - 1,800ms HTTP REST Latency
            </td>
          </tr>
          <tr class="hover:bg-surface-elevated transition-colors">
            <td class="p-4 font-medium text-text-primary flex items-center gap-2">
              <span class="material-symbols-outlined text-info text-base" data-icon="smart_toy">smart_toy</span>
              AI Chat &amp; Order Assistant
            </td>
            <td class="p-4 font-headline-sm text-secondary-container font-bold bg-surface-elevated/30">
              Local Ollama (air-gapped) or 9router / OpenAI-compatible; Auto-Reply &amp; Draft Modes
            </td>
            <td class="p-4 text-text-muted">
              Cloud-only vendor AI add-on with per-seat fees
            </td>
          </tr>
          <tr class="hover:bg-surface-elevated transition-colors">
            <td class="p-4 font-medium text-text-primary flex items-center gap-2">
              <span class="material-symbols-outlined text-info text-base" data-icon="fingerprint">fingerprint</span>
              Customer Phone Numbers &amp; Telemetry
            </td>
            <td class="p-4 font-headline-sm text-success font-bold bg-surface-elevated/30">
              Strict Zero Telemetry &amp; PII Log Redaction
            </td>
            <td class="p-4 text-warning">
              Aggregated, analyzed, &amp; logged by vendor
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</div>
</div>

<script data-astro-rerun>
(() => {
  const ROOT_SELECTOR = ".operator-page";
  const TRIGGER_SELECTOR = "[data-op-lightbox-src]";
  const MODAL_ID = "op-screenshot-lightbox";
  let cleanup = null;
  function teardown() {
    if (typeof cleanup === "function") {
      cleanup();
      cleanup = null;
    }
    const existing = document.getElementById(MODAL_ID);
    if (existing) existing.remove();
    document.body.style.overflow = "";
  }
  function init() {
    teardown();
    const root = document.querySelector(ROOT_SELECTOR);
    if (!root) return;
    const triggers = Array.from(root.querySelectorAll(TRIGGER_SELECTOR));
    if (triggers.length === 0) return;
    const items = triggers.map((btn) => ({
      src: btn.getAttribute("data-op-lightbox-src") || "",
      alt: btn.getAttribute("data-op-lightbox-alt") || "",
      caption: btn.getAttribute("data-op-lightbox-caption") || btn.getAttribute("data-op-lightbox-alt") || "",
      trigger: btn,
    }));
    const modal = document.createElement("div");
    modal.id = MODAL_ID;
    modal.className = "op-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Screenshot preview");
    modal.hidden = true;
    modal.innerHTML = [
      '<div class="op-lightbox-toolbar">',
      '  <span class="op-lightbox-counter" data-op-counter></span>',
      '  <button type="button" class="op-lightbox-btn" data-op-close aria-label="Close screenshot preview">',
      '    <span class="material-symbols-outlined" aria-hidden="true">close</span>',
      '  </button>',
      '</div>',
      '<div class="op-lightbox-stage">',
      '  <button type="button" class="op-lightbox-btn op-lightbox-nav-desktop" data-op-prev aria-label="Previous screenshot">',
      '    <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>',
      '  </button>',
      '  <figure class="op-lightbox-figure">',
      '    <img class="op-lightbox-img" data-op-img src="" alt="" />',
      '    <figcaption class="op-lightbox-caption" data-op-caption></figcaption>',
      '  </figure>',
      '  <button type="button" class="op-lightbox-btn op-lightbox-nav-desktop" data-op-next aria-label="Next screenshot">',
      '    <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>',
      '  </button>',
      '  <div class="op-lightbox-nav-mobile">',
      '    <button type="button" class="op-lightbox-btn" data-op-prev aria-label="Previous screenshot">',
      '      <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>',
      '    </button>',
      '    <button type="button" class="op-lightbox-btn" data-op-next aria-label="Next screenshot">',
      '      <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>',
      '    </button>',
      '  </div>',
      '</div>',
    ].join("");
    document.body.appendChild(modal);
    const imgEl = modal.querySelector("[data-op-img]");
    const captionEl = modal.querySelector("[data-op-caption]");
    const counterEl = modal.querySelector("[data-op-counter]");
    const closeBtn = modal.querySelector("[data-op-close]");
    const prevBtns = Array.from(modal.querySelectorAll("[data-op-prev]"));
    const nextBtns = Array.from(modal.querySelectorAll("[data-op-next]"));
    let activeIndex = -1;
    let lastFocused = null;
    let prevOverflow = "";
    function render(index) {
      const safeIndex = (index + items.length) % items.length;
      activeIndex = safeIndex;
      const item = items[safeIndex];
      if (!item || !imgEl || !captionEl || !counterEl) return;
      imgEl.setAttribute("src", item.src);
      imgEl.setAttribute("alt", item.alt);
      captionEl.textContent = item.caption;
      counterEl.textContent = String(safeIndex + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
    }
    function openAt(index, opener) {
      lastFocused = opener || document.activeElement;
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      render(index);
      modal.hidden = false;
      if (closeBtn instanceof HTMLElement) closeBtn.focus();
    }
    function close() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = prevOverflow;
      if (lastFocused instanceof HTMLElement) lastFocused.focus();
      activeIndex = -1;
    }
    const triggerHandlers = triggers.map((btn, idx) => {
      const handler = () => openAt(idx, btn);
      btn.addEventListener("click", handler);
      return { btn, handler };
    });
    const onCloseClick = () => close();
    const onPrevClick = () => { if (activeIndex >= 0) render(activeIndex - 1); };
    const onNextClick = () => { if (activeIndex >= 0) render(activeIndex + 1); };
    const onBackdropClick = (e) => {
      if (e.target === modal) close();
    };
    const onKeyDown = (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        render(activeIndex - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        render(activeIndex + 1);
      }
    };
    if (closeBtn) closeBtn.addEventListener("click", onCloseClick);
    prevBtns.forEach((b) => b.addEventListener("click", onPrevClick));
    nextBtns.forEach((b) => b.addEventListener("click", onNextClick));
    modal.addEventListener("click", onBackdropClick);
    document.addEventListener("keydown", onKeyDown);
    cleanup = () => {
      triggerHandlers.forEach(({ btn, handler }) => btn.removeEventListener("click", handler));
      if (closeBtn) closeBtn.removeEventListener("click", onCloseClick);
      prevBtns.forEach((b) => b.removeEventListener("click", onPrevClick));
      nextBtns.forEach((b) => b.removeEventListener("click", onNextClick));
      modal.removeEventListener("click", onBackdropClick);
      document.removeEventListener("keydown", onKeyDown);
      if (!modal.hidden) {
        document.body.style.overflow = prevOverflow;
      }
    };
  }
  const prevRegistration = window.__opLightboxDispose;
  if (typeof prevRegistration === "function") prevRegistration();
  init();
  document.addEventListener("astro:page-load", init);
  document.addEventListener("astro:before-swap", teardown);
  window.__opLightboxDispose = () => {
    document.removeEventListener("astro:page-load", init);
    document.removeEventListener("astro:before-swap", teardown);
    teardown();
  };
})();
</script>
