---
title: "Chef (FP-24)"
title2: "1981 Game & Watch Handheld Classic"
description: "A faithful modern recreation of Nintendo's legendary 1981 Game & Watch Chef (FP-24) wide screen handheld, featuring authentic LCD physics and chiptune audio."
date: "2026-02-25"
status: "publish"
permalink: "chef"
author: "Ehsan"
type: "product"
id: 320
agency: "Personal Project"
category:
  - Game
  - Desktop Apps
  - Retro
tag:
  - React 18
  - Wails v3
  - Go
  - Web Audio API
  - Game & Watch
  - Retro Gaming
  - TypeScript
  - Tailwind CSS
client: "Self"
tagline: "The 1981 Game & Watch classic reborn with authentic LCD optics and chiptune audio"
background_image: "bg.png"
logo: "appicon.png"
cover: "screen.png"
images:
  - "screen.png"
  - "bg.png"
port_date: "2026"
onHome: true
---

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=VT323&family=Outfit:wght@400;500;600;700;800;900&family=Press+Start+2P&display=swap" rel="stylesheet">

<style>
  /* Typography Scale */
  .chef-page .font-pixel { font-family: 'Press Start 2P', monospace !important; }
  .chef-page .font-lcd { font-family: 'VT323', monospace !important; }
  .chef-page .font-sans-retro { font-family: 'Outfit', sans-serif !important; }

  /* Chef Theme Tokens: 1981 Cream-Brass Manual (Light) & Espresso Arcade (Dark) */
  .chef-page {
    --ch-text: #1F1610;
    --ch-text-strong: #17100B;
    --ch-text-body: #3E3026;
    --ch-text-muted: #5C493A;
    --ch-text-subtle: #665242;
    --ch-gold: #7A4F0B;
    --ch-emerald: #065F46;
    --ch-amber: #854D0E;
    --ch-rose: #9F1239;
    --ch-blue: #1E40AF;
    --ch-cyan: #0E7490;
    --ch-indigo: #3730A3;

    --ch-section-bg: #F5EFE2;
    --ch-section-alt-bg: #F1E8D7;
    --ch-ticker-bg: #EFE5D3;
    --ch-nav-bg: rgba(250, 245, 235, 0.96);
    --ch-card-bg: #FFFDF8;
    --ch-card-hover-bg: #FAF4E8;
    --ch-card-alt-bg: #F7F0E3;
    --ch-stage-bg: #EFE5D2;
    --ch-kbd-bg: #F3E8D4;
    --ch-kbd-border: #B89B72;
    --ch-kbd-text: #3D240C;
    --ch-pill-bg: #F3E6CC;
    --ch-pill-border: #B99252;
    --ch-pill-text: #653F08;

    --ch-border: #D6C3A5;
    --ch-border-strong: #B89B72;
    --ch-divider: #DFCFAF;

    --ch-badge-amber-bg: #FEF3C7;
    --ch-badge-amber-border: #D97706;
    --ch-badge-rose-bg: #FFE4E6;
    --ch-badge-rose-border: #E11D48;
    --ch-badge-emerald-bg: #D1FAE5;
    --ch-badge-emerald-border: #059669;
    --ch-badge-blue-bg: #DBEAFE;
    --ch-badge-blue-border: #2563EB;
    --ch-chip-bg: #F5ECE0;

    --ch-btn-sec-bg: #FFFDF8;
    --ch-btn-sec-hover: #F3E8D4;
    --ch-btn-sec-border: #B89B72;
    --ch-btn-sec-text: #1F1610;

    --ch-hero-fade: linear-gradient(to bottom, #f2efe7, rgba(242, 239, 231, 0.88), #f2efe7);
    --ch-hero-accent: linear-gradient(90deg, #8C2333 0%, #9A4A10 52%, #7A4F0B 100%);
    --ch-arch-bg: linear-gradient(135deg, #FFFDF8 0%, #F4EBD9 100%);
    --ch-cta-bg: linear-gradient(to bottom, #F6EEDF, #FAF4E8, #EFE4D0);
    --ch-card-shadow: 0 10px 24px -10px rgba(61, 36, 12, 0.14);

    color: var(--ch-text);
  }

  html.dark .chef-page {
    --ch-text: #F3EFE6;
    --ch-text-strong: #FFFFFF;
    --ch-text-body: #D4D4D4;
    --ch-text-muted: #A3A3A3;
    --ch-text-subtle: #A3A3A3;
    --ch-gold: #E0C078;
    --ch-emerald: #34D399;
    --ch-amber: #FCD34D;
    --ch-rose: #FB7185;
    --ch-blue: #60A5FA;
    --ch-cyan: #22D3EE;
    --ch-indigo: #A5B4FC;

    --ch-section-bg: #161211;
    --ch-section-alt-bg: #1b1514;
    --ch-ticker-bg: #1e1717;
    --ch-nav-bg: rgba(24, 19, 19, 0.95);
    --ch-card-bg: #211a18;
    --ch-card-hover-bg: #28201c;
    --ch-card-alt-bg: #241c19;
    --ch-stage-bg: #1b1513;
    --ch-kbd-bg: #130f0e;
    --ch-kbd-border: #4d3a2e;
    --ch-kbd-text: #e3c793;
    --ch-pill-bg: #30251d;
    --ch-pill-border: #765d3d;
    --ch-pill-text: #e7c788;

    --ch-border: #3b322a;
    --ch-border-strong: #544133;
    --ch-divider: #362a22;

    --ch-badge-amber-bg: rgba(69, 26, 3, 0.7);
    --ch-badge-amber-border: rgba(217, 119, 6, 0.5);
    --ch-badge-rose-bg: rgba(76, 5, 25, 0.7);
    --ch-badge-rose-border: #9f1239;
    --ch-badge-emerald-bg: rgba(2, 44, 34, 0.7);
    --ch-badge-emerald-border: #065f46;
    --ch-badge-blue-bg: rgba(23, 37, 84, 0.7);
    --ch-badge-blue-border: #1e40af;
    --ch-chip-bg: #191412;

    --ch-btn-sec-bg: #28211e;
    --ch-btn-sec-hover: #342b27;
    --ch-btn-sec-border: #5d4a3e;
    --ch-btn-sec-text: #E5E5E5;

    --ch-hero-fade: linear-gradient(to bottom, #181313, rgba(24, 19, 19, 0.9), #181313);
    --ch-hero-accent: linear-gradient(90deg, #e5be70 0%, #ffd688 50%, #d6983a 100%);
    --ch-arch-bg: linear-gradient(135deg, #271e1b 0%, #1c1513 100%);
    --ch-cta-bg: linear-gradient(to bottom, #181211, #211816, #140e0d);
    --ch-card-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.35);
  }

  .chef-page .chef-ticker {
    background-color: var(--ch-ticker-bg);
    border-color: var(--ch-border);
    color: var(--ch-gold);
  }
  .chef-page .chef-nav {
    background-color: var(--ch-nav-bg);
    border-color: var(--ch-border);
    box-shadow: var(--ch-card-shadow);
  }
  .chef-page .chef-section {
    background-color: var(--ch-section-bg);
    border-color: var(--ch-border);
  }
  .chef-page .chef-section-alt {
    background-color: var(--ch-section-alt-bg);
    border-color: var(--ch-border);
  }
  .chef-page .chef-card {
    background-color: var(--ch-card-bg);
    border-color: var(--ch-border);
  }
  .chef-page .chef-card:hover {
    border-color: var(--ch-border-strong);
  }
  .chef-page .chef-sprite-stage {
    background-color: var(--ch-stage-bg);
    border: 1px solid var(--ch-border);
  }
  .chef-page .chef-hero-fade {
    background: var(--ch-hero-fade);
  }
  .chef-page .chef-hero-pill {
    background-color: var(--ch-pill-bg);
    border-color: var(--ch-pill-border);
    color: var(--ch-pill-text);
  }
  .chef-page .chef-hero-accent {
    background-image: var(--ch-hero-accent);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .chef-page .chef-btn-secondary {
    background-color: var(--ch-btn-sec-bg);
    border-color: var(--ch-btn-sec-border);
    color: var(--ch-btn-sec-text);
  }
  .chef-page .chef-btn-secondary:hover {
    background-color: var(--ch-btn-sec-hover);
    color: var(--ch-text-strong);
  }
  .chef-page .chef-arch-box {
    background: var(--ch-arch-bg);
    border-color: var(--ch-border-strong);
    box-shadow: var(--ch-card-shadow);
  }
  .chef-page .chef-cta-section {
    background: var(--ch-cta-bg);
    border-color: var(--ch-border);
  }
  .chef-page .chef-kbd {
    background-color: var(--ch-kbd-bg);
    border-color: var(--ch-kbd-border);
    color: var(--ch-kbd-text);
  }
  .chef-page .chef-divider { border-color: var(--ch-divider); }
  .chef-page .chef-table-wrap {
    background-color: var(--ch-card-bg);
    border-color: var(--ch-border-strong);
    box-shadow: var(--ch-card-shadow);
  }
  .chef-page .chef-table-head {
    background-color: var(--ch-card-alt-bg);
    border-color: var(--ch-border);
    color: var(--ch-text-body);
  }
  .chef-page .chef-table-body > tr {
    border-color: var(--ch-divider);
    color: var(--ch-text-body);
  }
  .chef-page .chef-table-body > tr:hover {
    background-color: var(--ch-card-hover-bg);
  }
  .chef-page .chef-table-row-featured {
    background-color: var(--ch-card-alt-bg);
  }

  .chef-page .chef-heading { color: var(--ch-text-strong); }
  .chef-page .chef-body { color: var(--ch-text-body); }
  .chef-page .chef-muted { color: var(--ch-text-muted); }
  .chef-page .chef-subtle { color: var(--ch-text-subtle); }
  .chef-page .chef-gold { color: var(--ch-gold); }
  .chef-page .chef-emerald { color: var(--ch-emerald); }
  .chef-page .chef-amber { color: var(--ch-amber); }
  .chef-page .chef-rose { color: var(--ch-rose); }
  .chef-page .chef-blue { color: var(--ch-blue); }
  .chef-page .chef-cyan { color: var(--ch-cyan); }
  .chef-page .chef-indigo { color: var(--ch-indigo); }
  .chef-page .chef-nav-link { color: var(--ch-text-body); }
  .chef-page .chef-nav-link:hover { color: var(--ch-gold); }

  .chef-page .chef-badge-amber {
    background-color: var(--ch-badge-amber-bg);
    border-color: var(--ch-badge-amber-border);
    color: var(--ch-amber);
  }
  .chef-page .chef-badge-rose {
    background-color: var(--ch-badge-rose-bg);
    border-color: var(--ch-badge-rose-border);
    color: var(--ch-rose);
  }
  .chef-page .chef-badge-emerald {
    background-color: var(--ch-badge-emerald-bg);
    border-color: var(--ch-badge-emerald-border);
    color: var(--ch-emerald);
  }
  .chef-page .chef-badge-blue {
    background-color: var(--ch-badge-blue-bg);
    border-color: var(--ch-badge-blue-border);
    color: var(--ch-blue);
  }
  .chef-page .chef-chip {
    background-color: var(--ch-chip-bg);
    border-color: var(--ch-border);
  }
  .chef-page .chef-inline-code {
    background-color: var(--ch-kbd-bg);
    color: var(--ch-gold);
    border: 1px solid var(--ch-border);
  }

  /* Vintage Scanline and LCD Texture */
  .scanlines {
    background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 255, 0, 0.03));
    background-size: 100% 3px, 6px 100%;
  }
  .lcd-grid {
    background-color: #bcc594;
    background-image: radial-gradient(#97a36c 15%, transparent 16%);
    background-size: 6px 6px;
  }
  .shadow-retro-edge {
    box-shadow: inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -3px 6px rgba(0,0,0,0.5), 0 10px 25px rgba(0,0,0,0.4);
  }
  .shadow-gamepad {
    box-shadow: 0 6px 0 #1b1616, 0 10px 15px rgba(0,0,0,0.3);
  }
  .shadow-button-red {
    box-shadow: 0 5px 0 #54111c, 0 8px 12px rgba(0,0,0,0.35);
  }
</style>

<div class="chef-page w-full font-sans-retro space-y-12">

  <!-- TOP VINTAGE ANNOUNCEMENT TICKER -->
  <div class="chef-ticker border px-4 py-2.5 rounded-xl text-xs font-mono tracking-wider flex flex-wrap items-center justify-between gap-3 shadow-md">
    <div class="flex items-center gap-2">
      <span class="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-500 animate-pulse"></span>
      <span class="font-pixel text-[10px]">GAME &amp; WATCH FP-24 VINTAGE RECREATION</span>
    </div>
    <div class="hidden md:flex items-center gap-6 chef-muted">
      <span>★ 1981 HERITAGE</span>
      <span>• 60 FPS ARCADE LOOP</span>
      <span>• NATIVE CHIPTUNE AUDIO</span>
      <span class="chef-amber font-semibold">100% OFFLINE DESKTOP</span>
    </div>
    <div class="flex items-center gap-3">
      <span class="px-2 py-0.5 rounded border text-[10px] font-pixel chef-badge-amber">FP-24</span>
    </div>
  </div>

  <!-- IN-PAGE STICKY NAVIGATION -->
  <nav class="chef-nav sticky top-20 z-40 backdrop-blur-md border rounded-xl px-5 py-3">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <img src="/img/products/chef/appicon.png" alt="Chef App Icon" class="w-10 h-10 rounded-xl shadow-md border border-[#C5A059]/40 object-cover">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-black text-xl tracking-tight chef-heading flex items-center gap-1.5">
              CHEF <span class="chef-gold text-xs font-pixel font-normal">[FP-24]</span>
            </span>
          </div>
          <p class="text-[11px] chef-muted font-mono tracking-tight">The 1981 Handheld Remake</p>
        </div>
      </div>
      <div class="hidden md:flex items-center gap-6 text-sm font-medium">
        <a href="#gameplay" class="chef-nav-link transition-colors">How to Play</a>
        <a href="#characters" class="chef-nav-link transition-colors">Kitchen Havoc</a>
        <a href="#modes" class="chef-nav-link transition-colors">Game Modes</a>
        <a href="#controls" class="chef-nav-link transition-colors">Controls</a>
        <a href="#features" class="chef-nav-link transition-colors">Hardware Specs</a>
      </div>
      <div class="flex items-center gap-3">
        <a href="#download" class="px-5 py-2 rounded-lg bg-gradient-to-b from-[#8C2333] to-[#5e1520] hover:from-[#a02a3c] hover:to-[#731926] text-white font-bold text-xs uppercase tracking-wider shadow-button-red border border-red-400/30 transition-all hover:-translate-y-0.5 active:translate-y-1">
          Download (.exe)
        </a>
      </div>
    </div>
  </nav>

  <!-- HERO SECTION WITH VINTAGE GAME & WATCH CONSOLE FRAME -->
  <section class="relative pt-4 pb-8 overflow-hidden">
    <!-- Warm vintage atmospheric kitchen glow -->
    <div class="absolute inset-0 -z-10 opacity-20 pointer-events-none rounded-2xl overflow-hidden">
      <img src="/img/products/chef/bg.png" alt="Kitchen backdrop" class="w-full h-full object-cover filter blur-sm">
      <div class="absolute inset-0 chef-hero-fade"></div>
    </div>
    <div class="max-w-5xl mx-auto">
      <div class="text-center max-w-3xl mx-auto mb-10">
        <div class="chef-hero-pill inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono font-medium mb-5 shadow-inner">
          <span class="w-2 h-2 rounded-full bg-amber-600 dark:bg-amber-400"></span>
          Step into 1981 • Genuine LCD Wide Screen Emulation
        </div>
        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black chef-heading tracking-tight leading-[1.1] mb-5">
          Relive the Golden Age of <span class="chef-hero-accent">Handheld Gaming.</span>
        </h1>
        <p class="text-base sm:text-lg chef-body leading-relaxed max-w-2xl mx-auto font-normal">
          The legendary 1981 Nintendo Game &amp; Watch <strong class="chef-gold font-semibold">"Chef"</strong> reborn with authentic dual-tone LCD optics, crisp arcade chiptune bleeps, and frantic 4-lane pan-flipping kitchen action.
        </p>
        <!-- CTA Action Buttons (Windows Download Only) -->
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="#download" class="flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-b from-[#8C2333] to-[#59141f] text-white font-extrabold text-sm uppercase tracking-wider shadow-button-red border border-red-300/40 hover:from-[#a0293b] hover:to-[#6d1a27] transition-all hover:-translate-y-0.5 active:translate-y-1">
            <svg class="w-4 h-4 text-[#F4E8C1]" fill="currentColor" viewBox="0 0 24 24"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.801"/></svg>
            <span>Download for Windows (.exe)</span>
            <span class="text-[11px] font-mono text-[#F4E8C1] bg-black/40 px-2 py-0.5 rounded">&lt;19MB</span>
          </a>
          <a href="#features" class="chef-btn-secondary flex items-center gap-2 px-6 py-4 rounded-xl border font-bold text-sm tracking-wide transition-all shadow-md">
            <span>Explore Hardware Specs</span>
          </a>
        </div>
      </div>
      <!-- VINTAGE GAME & WATCH CONSOLE ENCLOSURE -->
      <div class="relative mx-auto max-w-4xl p-6 sm:p-10 rounded-3xl bg-gradient-to-b from-[#bfa268] via-[#a88a4c] to-[#7f632d] shadow-retro-edge border-4 border-[#503d17]">
        <!-- Screw Rivets for authentic retro toy feel -->
        <div class="absolute top-4 left-4 w-3.5 h-3.5 rounded-full bg-[#463519] border border-[#d6be8c] shadow-inner flex items-center justify-center text-[8px] text-[#221706] font-mono">+</div>
        <div class="absolute top-4 right-4 w-3.5 h-3.5 rounded-full bg-[#463519] border border-[#d6be8c] shadow-inner flex items-center justify-center text-[8px] text-[#221706] font-mono">+</div>
        <div class="absolute bottom-4 left-4 w-3.5 h-3.5 rounded-full bg-[#463519] border border-[#d6be8c] shadow-inner flex items-center justify-center text-[8px] text-[#221706] font-mono">+</div>
        <div class="absolute bottom-4 right-4 w-3.5 h-3.5 rounded-full bg-[#463519] border border-[#d6be8c] shadow-inner flex items-center justify-center text-[8px] text-[#221706] font-mono">+</div>
        <!-- Gold Metal Badge Header -->
        <div class="flex items-center justify-between pb-4 mb-3 border-b border-[#5e471d]/40">
          <div class="flex items-center gap-2">
            <span class="font-pixel text-[10px] text-[#36270e] tracking-widest uppercase font-black">Nintendo® Wide Screen</span>
          </div>
          <div class="text-right">
            <span class="font-pixel text-xs text-[#2b1e0a] font-black tracking-wider">CHEF • FP-24</span>
          </div>
        </div>
        <!-- The Dark Bezel Frame -->
        <div class="relative rounded-2xl bg-[#26201f] p-4 sm:p-7 border-4 border-[#171312] shadow-2xl">
          <!-- Inner LCD Display Area: Real Game Screenshot Image -->
          <div class="relative rounded-xl overflow-hidden border-4 border-[#333a26]/60 shadow-inner bg-[#bcc594]">
            <img src="/img/products/chef/screen.png" alt="Chef FP-24 Handheld Game Screen" class="w-full h-auto object-contain mx-auto select-none pointer-events-none rounded" />
          </div>
          <!-- Bottom Console Control Elements (Authentic Game & Watch Buttons) -->
          <div class="mt-6 flex flex-wrap items-center justify-between gap-4 px-2">
            <!-- Left Game Mode / Clock selection -->
            <div class="flex items-center gap-3">
              <div class="text-center">
                <div class="w-7 h-7 rounded-full bg-[#1b1716] border-2 border-[#54443f] text-[9px] font-pixel text-neutral-300 flex items-center justify-center shadow-gamepad">A</div>
                <span class="text-[9px] font-pixel text-neutral-400 mt-1 block">GAME A</span>
              </div>
              <div class="text-center">
                <div class="w-7 h-7 rounded-full bg-[#1b1716] border-2 border-[#54443f] text-[9px] font-pixel text-neutral-300 flex items-center justify-center shadow-gamepad">B</div>
                <span class="text-[9px] font-pixel text-neutral-400 mt-1 block">GAME B</span>
              </div>
              <div class="text-center">
                <div class="w-7 h-7 rounded-full bg-[#1b1716] border-2 border-[#54443f] text-[9px] font-pixel text-neutral-300 flex items-center justify-center shadow-gamepad">⏰</div>
                <span class="text-[9px] font-pixel text-neutral-400 mt-1 block">TIME</span>
              </div>
            </div>
            <!-- Middle Speaker Grill Slots -->
            <div class="flex gap-1.5 items-center justify-center">
              <div class="w-1.5 h-6 rounded-full bg-[#171312] shadow-inner"></div>
              <div class="w-1.5 h-8 rounded-full bg-[#171312] shadow-inner"></div>
              <div class="w-1.5 h-10 rounded-full bg-[#171312] shadow-inner"></div>
              <div class="w-1.5 h-8 rounded-full bg-[#171312] shadow-inner"></div>
              <div class="w-1.5 h-6 rounded-full bg-[#171312] shadow-inner"></div>
            </div>
            <!-- Right Handheld D-Pad / Move Controls -->
            <div class="flex items-center gap-3">
              <div class="px-4 py-2.5 rounded-lg bg-[#691823] border-2 border-[#a73546] shadow-button-red text-white font-pixel text-xs flex items-center gap-2 select-none">
                <span>◀</span> LEFT
              </div>
              <div class="px-4 py-2.5 rounded-lg bg-[#691823] border-2 border-[#a73546] shadow-button-red text-white font-pixel text-xs flex items-center gap-2 select-none">
                RIGHT <span>▶</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- HIGHLIGHTS / QUICK STATS BAR -->
  <section class="chef-section border rounded-2xl py-8">
    <div class="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
      <div class="chef-card p-4 rounded-xl border">
        <div class="text-3xl font-black chef-gold font-lcd">1981</div>
        <div class="text-xs uppercase tracking-wider chef-body font-semibold mt-1">Era Accurate</div>
        <div class="text-[11px] chef-subtle mt-0.5">Wide Screen FP-24 Model</div>
      </div>
      <div class="chef-card p-4 rounded-xl border">
        <div class="text-3xl font-black chef-emerald font-lcd">60 FPS</div>
        <div class="text-xs uppercase tracking-wider chef-body font-semibold mt-1">Zero Input Lag</div>
        <div class="text-[11px] chef-subtle mt-0.5">Native rAF Game Loop</div>
      </div>
      <div class="chef-card p-4 rounded-xl border">
        <div class="text-3xl font-black chef-amber font-lcd">4 LANES</div>
        <div class="text-xs uppercase tracking-wider chef-body font-semibold mt-1">Juggling Chaos</div>
        <div class="text-[11px] chef-subtle mt-0.5">Sausages, Fish &amp; Fried Eggs</div>
      </div>
      <div class="chef-card p-4 rounded-xl border">
        <div class="text-3xl font-black chef-rose font-lcd">&lt; 19 MB</div>
        <div class="text-xs uppercase tracking-wider chef-body font-semibold mt-1">Self-Contained</div>
        <div class="text-[11px] chef-subtle mt-0.5">Single-file Windows Executable</div>
      </div>
    </div>
  </section>

  <!-- STORY & GAMEPLAY MECHANICS -->
  <section id="gameplay" class="chef-section py-12 rounded-2xl border p-6 sm:p-10">
    <div class="max-w-6xl mx-auto">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span class="font-pixel text-[11px] chef-gold uppercase tracking-wider">The Story &amp; Gameplay</span>
        <h2 class="text-3xl sm:text-4xl font-extrabold chef-heading mt-3">Breakfast is in the Air!</h2>
        <p class="chef-muted text-sm mt-3 leading-relaxed">
          You are the head chef in a frantic diner kitchen. Sausages, grilled fish, and sunny-side-up eggs are flying everywhere! Keep every dish airborne with your trusty pan while navigating surprise kitchen hazards.
        </p>
      </div>
      <!-- 3 Key Core Gameplay Pillars -->
      <div class="grid md:grid-cols-3 gap-6">
        <!-- Card 1: 4-Lane Pan Flipping -->
        <div class="chef-card rounded-2xl p-7 border transition-all group flex flex-col justify-between">
          <div>
            <div class="w-14 h-14 rounded-xl chef-badge-amber border flex items-center justify-center text-2xl mb-5 group-hover:scale-105 transition-transform">
              <img src="/img/products/chef/sausage.png" alt="Sausage" class="w-10 h-10 object-contain">
            </div>
            <h3 class="text-lg font-bold chef-heading mb-2">4-Lane Pan Flipping</h3>
            <p class="text-sm chef-muted leading-relaxed">
              Slide seamlessly left and right across 4 cooking zones. Time your position to catch ingredients right at pan height before they shatter on the kitchen floor.
            </p>
          </div>
          <div class="mt-6 pt-4 border-t chef-divider text-xs font-mono chef-amber flex items-center justify-between">
            <span>DROP SPEED ACCELERATES</span>
            <span class="chef-subtle">FP-24 RULES</span>
          </div>
        </div>
        <!-- Card 2: Special Powerups (Coffee & Golden Dish) -->
        <div class="chef-card rounded-2xl p-7 border transition-all group flex flex-col justify-between">
          <div>
            <div class="w-14 h-14 rounded-xl chef-badge-rose border flex items-center justify-center text-2xl mb-5 group-hover:scale-105 transition-transform">
              <span class="text-2xl">☕</span>
            </div>
            <h3 class="text-lg font-bold chef-heading mb-2">Chef’s Focus &amp; Golden 2X</h3>
            <p class="text-sm chef-muted leading-relaxed">
              Gulp steaming coffee to engage <strong class="chef-heading">bullet-time slow motion</strong> when drops get out of hand. Catch rare golden breakfasts to double your scoring rate for 6 frenetic seconds!
            </p>
          </div>
          <div class="mt-6 pt-4 border-t chef-divider text-xs font-mono chef-amber flex items-center justify-between">
            <span>2X MULTIPLIER / BULLET-TIME</span>
            <span class="chef-subtle">BONUS</span>
          </div>
        </div>
        <!-- Card 3: Milestone 1-UP Recovery -->
        <div class="chef-card rounded-2xl p-7 border transition-all group flex flex-col justify-between">
          <div>
            <div class="w-14 h-14 rounded-xl chef-badge-emerald border flex items-center justify-center text-2xl mb-5 group-hover:scale-105 transition-transform">
              <span class="text-2xl">❤️</span>
            </div>
            <h3 class="text-lg font-bold chef-heading mb-2">1-UP Milestone Clears</h3>
            <p class="text-sm chef-muted leading-relaxed">
              Every kitchen mistake costs a miss. Rack up <strong class="chef-emerald">200</strong> and <strong class="chef-emerald">500 points</strong> to wipe clean all accrued misses and stay alive in high-score contention.
            </p>
          </div>
          <div class="mt-6 pt-4 border-t chef-divider text-xs font-mono chef-emerald flex items-center justify-between">
            <span>CLEAR MISSES AT 200 &amp; 500</span>
            <span class="chef-subtle">LIVES</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- KITCHEN HAVOC: CHARACTERS & FOOD -->
  <section id="characters" class="chef-section-alt py-12 border rounded-2xl p-6 sm:p-10">
    <div class="max-w-6xl mx-auto">
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-10">
        <div>
          <span class="font-pixel text-[11px] chef-gold uppercase tracking-wider">Meet the Cast</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold chef-heading mt-2">Kitchen Mischief &amp; Menus</h2>
        </div>
        <p class="chef-muted text-sm max-w-md mt-4 md:mt-0">
          The kitchen isn't just about hot pans. Watch out for crafty animals who want a slice of your cooking!
        </p>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Item 1: Cat on Shelf -->
        <div class="chef-card p-6 rounded-2xl border relative overflow-hidden flex flex-col justify-between">
          <div class="chef-sprite-stage h-28 rounded-xl flex items-center justify-center">
            <img src="/img/products/chef/cat.png" alt="Cat on shelf" class="h-24 w-auto object-contain hover:scale-110 transition-transform">
          </div>
          <div class="mt-4">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-bold chef-heading text-base">The Cat on the Shelf</h3>
              <span class="text-[10px] font-pixel chef-badge-rose px-2 py-0.5 rounded border shrink-0">TRAP</span>
            </div>
            <p class="text-xs chef-muted mt-2 leading-relaxed">
              Lurks overhead. Reaches its paw out to snag food mid-air, holds it captive, then releases it unexpectedly!
            </p>
          </div>
        </div>
        <!-- Item 2: The Sneaky Mouse -->
        <div class="chef-card p-6 rounded-2xl border relative overflow-hidden flex flex-col justify-between">
          <div class="chef-sprite-stage h-28 rounded-xl flex items-center justify-center">
            <img src="/img/products/chef/mouse.png" alt="Sneaky mouse" class="h-20 w-auto object-contain hover:scale-110 transition-transform">
          </div>
          <div class="mt-4">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-bold chef-heading text-base">The Sneaky Mouse</h3>
              <span class="text-[10px] font-pixel chef-badge-amber px-2 py-0.5 rounded border shrink-0">+50 PTS</span>
            </div>
            <p class="text-xs chef-muted mt-2 leading-relaxed">
              Zips across the floor during rush moments. Catch it for a whopping bonus and watch it frighten the cat away!
            </p>
          </div>
        </div>
        <!-- Item 3: Crispy Breakfast Trio -->
        <div class="chef-card p-6 rounded-2xl border relative overflow-hidden flex flex-col justify-between">
          <div class="chef-sprite-stage h-28 rounded-xl flex items-center justify-center gap-2">
            <img src="/img/products/chef/sausage.png" alt="Sausage" class="w-10 h-10 object-contain hover:rotate-12 transition-transform">
            <img src="/img/products/chef/egg.png" alt="Egg" class="w-10 h-10 object-contain hover:scale-110 transition-transform">
            <img src="/img/products/chef/fish.png" alt="Fish" class="w-10 h-10 object-contain hover:-rotate-12 transition-transform">
          </div>
          <div class="mt-4">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-bold chef-heading text-base">Classic Ingredients</h3>
              <span class="text-[10px] font-pixel chef-badge-emerald px-2 py-0.5 rounded border shrink-0">FOOD</span>
            </div>
            <p class="text-xs chef-muted mt-2 leading-relaxed">
              Sausages with curved bounces, sizzling eggs with fast vertical drops, and whole grilled fish with wide arcs.
            </p>
          </div>
        </div>
        <!-- Item 4: Master Chef -->
        <div class="chef-card p-6 rounded-2xl border relative overflow-hidden flex flex-col justify-between">
          <div class="chef-sprite-stage h-28 rounded-xl flex items-center justify-center">
            <img src="/img/products/chef/chef_spritesheet.png" alt="Chef sprite" class="max-h-24 w-auto object-contain">
          </div>
          <div class="mt-4">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-bold chef-heading text-base">The Head Chef</h3>
              <span class="text-[10px] font-pixel chef-badge-blue px-2 py-0.5 rounded border shrink-0">HERO</span>
            </div>
            <p class="text-xs chef-muted mt-2 leading-relaxed">
              Equipped with a heavyweight cast-iron skillet and razor-sharp reflexes. Every catch depends on your timing.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- GAME MODES COMPARISON TABLE -->
  <section id="modes" class="chef-section py-12 border rounded-2xl p-6 sm:p-10">
    <div class="max-w-5xl mx-auto">
      <div class="text-center max-w-xl mx-auto mb-10">
        <span class="font-pixel text-[11px] chef-gold uppercase tracking-wider">Skill Levels</span>
        <h2 class="text-3xl sm:text-4xl font-extrabold chef-heading mt-2">Choose Your Shift</h2>
        <p class="chef-muted text-sm mt-3">From relaxed morning nostalgia to blistering arcade difficulty.</p>
      </div>
      <div class="chef-table-wrap overflow-x-auto rounded-2xl border">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="chef-table-head border-b font-pixel text-[11px]">
              <th class="py-4 px-6 chef-gold">MODE</th>
              <th class="py-4 px-6">DESCRIPTION</th>
              <th class="py-4 px-6 text-center">SPEED</th>
              <th class="py-4 px-6 text-center">SPAWNS</th>
              <th class="py-4 px-6 text-center">CAT TRAPS</th>
            </tr>
          </thead>
          <tbody class="chef-table-body divide-y">
            <tr class="transition-colors">
              <td class="py-5 px-6 font-bold chef-emerald flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400"></span>
                Easy Mode
              </td>
              <td class="py-5 px-6 chef-body">
                Relaxed drop pacing. Perfect for warming up, casual players, and pure nostalgic leisure.
              </td>
              <td class="py-5 px-6 text-center font-lcd text-2xl chef-emerald">0.7x</td>
              <td class="py-5 px-6 text-center text-xs font-mono">Relaxed</td>
              <td class="py-5 px-6 text-center text-xs font-mono chef-muted">Rare</td>
            </tr>
            <tr class="chef-table-row-featured transition-colors">
              <td class="py-5 px-6 font-bold chef-amber flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-600 dark:bg-amber-400"></span>
                Game A (Normal)
              </td>
              <td class="py-5 px-6 chef-body">
                The authentic 1981 FP-24 experience. Standard progressive ramp-up and true-to-era timing.
              </td>
              <td class="py-5 px-6 text-center font-lcd text-2xl chef-amber">1.0x</td>
              <td class="py-5 px-6 text-center text-xs font-mono chef-amber">Dynamic</td>
              <td class="py-5 px-6 text-center text-xs font-mono chef-amber">Moderate</td>
            </tr>
            <tr class="transition-colors">
              <td class="py-5 px-6 font-bold chef-rose flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-600 dark:bg-rose-400"></span>
                Game B (Hard)
              </td>
              <td class="py-5 px-6 chef-body">
                Arcade veteran gauntlet. Lightning drop speeds, relentless food spawns, and vicious cat ambushes.
              </td>
              <td class="py-5 px-6 text-center font-lcd text-2xl chef-rose">1.4x</td>
              <td class="py-5 px-6 text-center text-xs font-mono chef-rose">Rapid</td>
              <td class="py-5 px-6 text-center text-xs font-mono chef-rose font-bold">High</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- CONTROLS & MODERN ARCHITECTURE -->
  <section id="controls" class="chef-section-alt py-12 border rounded-2xl p-6 sm:p-10">
    <div class="max-w-6xl mx-auto">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Left: Keyboard Controls -->
        <div>
          <span class="font-pixel text-[11px] chef-gold uppercase tracking-wider">Simple &amp; Instant</span>
          <h2 class="text-3xl font-extrabold chef-heading mt-2 mb-4">Pick Up &amp; Play Instantly</h2>
          <p class="chef-muted text-sm leading-relaxed mb-8">
            Engineered with zero learning curve. Whether you prefer tactile mechanical keyboard presses, mouse clicks, or handheld arcade controls, the kitchen responds instantly.
          </p>
          <div class="space-y-3 font-mono text-xs">
            <div class="chef-card flex items-center justify-between p-3.5 rounded-xl border">
              <span class="chef-body font-sans-retro font-semibold">Move Skillet Left</span>
              <div class="flex items-center gap-2">
                <kbd class="chef-kbd px-2.5 py-1 rounded border shadow-sm">← Left Arrow</kbd>
                <span class="chef-subtle">or</span>
                <kbd class="chef-kbd px-2.5 py-1 rounded border shadow-sm">A</kbd>
              </div>
            </div>
            <div class="chef-card flex items-center justify-between p-3.5 rounded-xl border">
              <span class="chef-body font-sans-retro font-semibold">Move Skillet Right</span>
              <div class="flex items-center gap-2">
                <kbd class="chef-kbd px-2.5 py-1 rounded border shadow-sm">→ Right Arrow</kbd>
                <span class="chef-subtle">or</span>
                <kbd class="chef-kbd px-2.5 py-1 rounded border shadow-sm">D</kbd>
              </div>
            </div>
            <div class="chef-card flex items-center justify-between p-3.5 rounded-xl border">
              <span class="chef-body font-sans-retro font-semibold">Start / Quick Restart</span>
              <div class="flex items-center gap-2">
                <kbd class="chef-kbd px-3 py-1 rounded border shadow-sm">Space</kbd>
                <span class="chef-subtle">or</span>
                <kbd class="chef-kbd px-2.5 py-1 rounded border shadow-sm">Enter</kbd>
              </div>
            </div>
            <div class="chef-card flex items-center justify-between p-3.5 rounded-xl border">
              <span class="chef-body font-sans-retro font-semibold">Audio Mute / Unmute</span>
              <div class="flex items-center gap-2">
                <kbd class="chef-kbd px-2.5 py-1 rounded border shadow-sm">M</kbd>
                <span class="chef-subtle">or HUD Icon</span>
              </div>
            </div>
          </div>
        </div>
        <!-- Right: Modern Architecture Badge Box -->
        <div id="features" class="chef-arch-box p-8 rounded-3xl border-2 relative">
          <div class="flex items-center gap-3 mb-6">
            <div class="p-2.5 rounded-xl chef-badge-amber border">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <div>
              <h3 class="text-xl font-bold chef-heading">Modern Engineering</h3>
              <p class="text-xs chef-muted font-mono">React 18 • Vite 5 • Wails v3 (Go)</p>
            </div>
          </div>
          <div class="space-y-4 text-sm chef-body">
            <div class="flex items-start gap-3">
              <span class="chef-emerald font-bold">✓</span>
              <div>
                <strong class="chef-heading">Authentic Segmented LCD Display:</strong>
                <p class="text-xs chef-muted mt-0.5">True-to-hardware segment styling, custom retro score readout, and genuine matte console bezel.</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="chef-emerald font-bold">✓</span>
              <div>
                <strong class="chef-heading">Persistent Local High Scores:</strong>
                <p class="text-xs chef-muted mt-0.5">Independent records maintained across Easy, Game A, and Game B saved right in your local storage.</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="chef-emerald font-bold">✓</span>
              <div>
                <strong class="chef-heading">Zero Bloat Windows Executable:</strong>
                <p class="text-xs chef-muted mt-0.5">Clean, single-file <code class="chef-inline-code px-1 py-0.5 rounded text-[11px]">ChefGame.exe</code> under 19MB with no installer, no console window, and fixed 16:9 arcade aspect ratio.</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <span class="chef-emerald font-bold">✓</span>
              <div>
                <strong class="chef-heading">100% Procedural Chiptune Audio:</strong>
                <p class="text-xs chef-muted mt-0.5">Synthesized retro beeps, catches, miss penalties, and high-score fanfares built on the Web Audio API.</p>
              </div>
            </div>
          </div>
          <!-- Tech Badges -->
          <div class="mt-8 pt-6 border-t chef-divider flex flex-wrap gap-2">
            <span class="chef-chip px-2.5 py-1 rounded border text-[11px] font-mono chef-cyan">React 18</span>
            <span class="chef-chip px-2.5 py-1 rounded border text-[11px] font-mono chef-indigo">Vite 5</span>
            <span class="chef-chip px-2.5 py-1 rounded border text-[11px] font-mono chef-blue">Go / Wails v3</span>
            <span class="chef-chip px-2.5 py-1 rounded border text-[11px] font-mono chef-amber">WebAudio API</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CALL TO ACTION / DOWNLOAD SECTION (WINDOWS EXECUTABLE) -->
  <section id="download" class="chef-cta-section py-16 text-center relative overflow-hidden rounded-2xl border">
    <!-- Ambient glow -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#8C2333]/15 rounded-full blur-3xl pointer-events-none"></div>
    <div class="max-w-4xl mx-auto px-6 relative z-10">
      <img src="/img/products/chef/appicon.png" alt="Chef App Icon" class="w-20 h-20 rounded-2xl mx-auto mb-6 shadow-2xl border-2 border-[#C5A059]/50 object-cover">
      <h2 class="text-3xl sm:text-5xl font-black chef-heading tracking-tight mb-4">
        Ready to Flip Breakfast?
      </h2>
      <p class="chef-body text-base max-w-xl mx-auto mb-8 font-normal leading-relaxed">
        Grab the lightweight standalone Windows edition for offline handheld arcade thrills with zero bloat.
      </p>
      <div class="flex flex-wrap items-center justify-center gap-4">
        <a href="#" class="px-8 py-4 rounded-xl bg-gradient-to-b from-[#8C2333] to-[#59141f] text-white font-black text-sm uppercase tracking-wider shadow-button-red border border-red-300/40 hover:from-[#a0293b] hover:to-[#6d1a27] transition-all hover:-translate-y-0.5 active:translate-y-1 flex items-center gap-3">
          <svg class="w-5 h-5 text-[#F4E8C1]" fill="currentColor" viewBox="0 0 24 24"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.801"/></svg>
          <span>Download Windows Executable (.exe)</span>
          <span class="text-xs text-[#F4E8C1] font-mono bg-black/40 px-2 py-0.5 rounded">&lt;19MB</span>
        </a>
      </div>
      <div class="mt-8 text-xs chef-subtle font-mono">
        Nintendo® and Game &amp; Watch™ are trademarks of Nintendo Co., Ltd. This is an open-source homage remake for educational and archival preservation.
      </div>
    </div>
  </section>

</div>
