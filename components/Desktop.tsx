"use client";

import { useEffect, useRef } from "react";
import { supabase } from "@/lib/supabaseClient";

type Props = {
  userEmail: string;
  onSignOut: () => void;
};

export default function Desktop({ userEmail, onSignOut }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Make sign-out reachable from the vanilla-DOM settings app below.
    (window as any).__osSignOut = async () => {
      try { await supabase.auth.signOut(); } catch {}
      onSignOut();
    };
    (window as any).__osUserEmail = userEmail;

    const cleanup = bootDesktopEngine(root);
    return () => {
      cleanup();
      delete (window as any).__osSignOut;
      delete (window as any).__osUserEmail;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initial = (userEmail || "?")[0]?.toUpperCase() || "?";
  const name = userEmail ? userEmail.split("@")[0] : "User";

  return (
    <div className="os-root" ref={rootRef}>
      <div className="wallpaper" />
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="orb o3" />
      <div className="grain" />

      <div id="icons">
        <div className="dicon" data-app="explorer">
          <div className="glyph" style={{ background: "linear-gradient(140deg,#ffb454,#ff8a3d)" }}>📁</div>
          <div className="lbl">This PC</div>
        </div>
        <div className="dicon" data-app="browser">
          <div className="glyph" style={{ background: "linear-gradient(140deg,#4c8dff,#2563eb)" }}>🌐</div>
          <div className="lbl">Browser</div>
        </div>
        <div className="dicon" data-app="notes">
          <div className="glyph" style={{ background: "linear-gradient(140deg,#ffd76a,#ffb454)" }}>📝</div>
          <div className="lbl">Notes</div>
        </div>
        <div className="dicon" data-app="settings">
          <div className="glyph" style={{ background: "linear-gradient(140deg,#9aa3b2,#6b7384)" }}>⚙️</div>
          <div className="lbl">Settings</div>
        </div>
        <div className="dicon" data-app="terminal">
          <div className="glyph" style={{ background: "linear-gradient(140deg,#1c2230,#0c0f16)" }}>⌨️</div>
          <div className="lbl">Terminal</div>
        </div>
        <div className="dicon" data-app="recycle">
          <div className="glyph" style={{ background: "linear-gradient(140deg,#5b6478,#3c4250)" }}>🗑️</div>
          <div className="lbl">Recycle Bin</div>
        </div>
      </div>

      <div id="windows-layer" />
      <div id="snap-preview" />

      <div id="widgets">
        <div className="sp-title">Widgets</div>
        <div className="widget-card wgt-weather">
          <div className="big">72° <span style={{ fontSize: 22 }}>☁️</span></div>
          <div className="loc">Houston, TX · Partly cloudy</div>
          <div className="row">
            <div className="d">Wed<span className="t">75°</span></div>
            <div className="d">Thu<span className="t">79°</span></div>
            <div className="d">Fri<span className="t">81°</span></div>
            <div className="d">Sat<span className="t">77°</span></div>
            <div className="d">Sun<span className="t">73°</span></div>
          </div>
        </div>
        <div className="widget-card wgt-cal">
          <div className="month" id="wgt-month">—</div>
          <div className="grid" id="wgt-cal-grid" />
        </div>
        <div className="widget-card wgt-stocks">
          <div className="sp-title" style={{ marginBottom: 8 }}>Markets</div>
          <div className="stock-row"><span>NASDAQ</span><span className="up">▲ 18,402 (+0.8%)</span></div>
          <div className="stock-row"><span>S&amp;P 500</span><span className="up">▲ 6,114 (+0.4%)</span></div>
          <div className="stock-row"><span>BTC-USD</span><span className="down">▼ 64,210 (-1.2%)</span></div>
        </div>
      </div>

      <div id="actioncenter" className="side-panel">
        <div className="sp-title">Notifications</div>
        <div id="notif-list">
          <div className="notif-card">
            <div className="nh"><span className="app">🔄 System</span><span className="time">2m</span></div>
            <div className="nt">Welcome to Windows 12</div>
            <div className="nb">This session starts fresh — nothing is saved between visits.</div>
          </div>
          <div className="notif-card">
            <div className="nh"><span className="app">⬇️ Updates</span><span className="time">1h</span></div>
            <div className="nt">Windows 12 is up to date</div>
            <div className="nb">Build 27800.1 — no further action needed.</div>
          </div>
        </div>
        <div className="sp-title" style={{ marginTop: 18 }}>Quick settings</div>
        <div className="quick-grid">
          <div className="qtile active" data-tile="wifi"><span className="ic">📶</span>Wi-Fi</div>
          <div className="qtile" data-tile="bt"><span className="ic">🔵</span>Bluetooth</div>
          <div className="qtile active" data-tile="focus"><span className="ic">🌙</span>Focus</div>
          <div className="qtile" data-tile="airplane"><span className="ic">✈️</span>Airplane</div>
          <div className="qtile active" data-tile="battery"><span className="ic">🔋</span>Saver</div>
          <div className="qtile" data-tile="hotspot"><span className="ic">📡</span>Hotspot</div>
          <div className="qtile" data-tile="cast"><span className="ic">📺</span>Cast</div>
          <div className="qtile" data-tile="vpn"><span className="ic">🔒</span>VPN</div>
        </div>
        <div className="slider-row">🔆<input type="range" min={0} max={100} defaultValue={68} /></div>
        <div className="slider-row">🔊<input type="range" min={0} max={100} defaultValue={40} /></div>
      </div>

      <div id="taskbar-wrap">
        <div id="taskbar">
          <button className="tb-start" id="btn-start" title="Start" aria-label="Start menu">
            <svg width="20" height="20" viewBox="0 0 20 20">
              <rect x="1" y="1" width="8" height="8" rx="2" fill="#4c8dff" />
              <rect x="11" y="1" width="8" height="8" rx="2" fill="#7c5cfc" />
              <rect x="1" y="11" width="8" height="8" rx="2" fill="#00cfdd" />
              <rect x="11" y="11" width="8" height="8" rx="2" fill="#8db4ff" />
            </svg>
          </button>
          <div className="tb-search" id="btn-search">
            <span>🔍</span><input id="search-input" placeholder="Search" />
          </div>
          <div className="tb-sep" />
          <button className="tb-app" data-app="explorer" title="File Explorer">📁</button>
          <button className="tb-app" data-app="browser" title="Browser">🌐</button>
          <button className="tb-app" data-app="notes" title="Notes">📝</button>
          <button className="tb-app" data-app="settings" title="Settings">⚙️</button>
          <button className="tb-app" data-app="terminal" title="Terminal">⌨️</button>
          <button className="tb-app" data-app="store" title="App Store">🛍️</button>
          <div className="tb-sep" />
          <button className="tb-app" id="btn-widgets" title="Widgets">📰</button>
          <div className="tb-tray" id="btn-tray" title="Notifications">
            <div className="tray-icons"><span>📶</span><span>🔊</span><span>🔋</span></div>
            <div className="tb-clock"><div id="clock-time">--:--</div><div className="d" id="clock-date">—</div></div>
          </div>
        </div>
      </div>

      <div id="startmenu">
        <div className="sm-search"><span>🔍</span><input placeholder="Search for apps, settings, and files" /></div>
        <div className="sm-section-title">Pinned <a href="#">All apps ›</a></div>
        <div className="sm-grid">
          <button className="sm-app" data-app="explorer"><div className="glyph" style={{ background: "linear-gradient(140deg,#ffb454,#ff8a3d)" }}>📁</div><div className="lbl">Explorer</div></button>
          <button className="sm-app" data-app="browser"><div className="glyph" style={{ background: "linear-gradient(140deg,#4c8dff,#2563eb)" }}>🌐</div><div className="lbl">Browser</div></button>
          <button className="sm-app" data-app="notes"><div className="glyph" style={{ background: "linear-gradient(140deg,#ffd76a,#ffb454)" }}>📝</div><div className="lbl">Notes</div></button>
          <button className="sm-app" data-app="settings"><div className="glyph" style={{ background: "linear-gradient(140deg,#9aa3b2,#6b7384)" }}>⚙️</div><div className="lbl">Settings</div></button>
          <button className="sm-app" data-app="terminal"><div className="glyph" style={{ background: "linear-gradient(140deg,#1c2230,#0c0f16)" }}>⌨️</div><div className="lbl">Terminal</div></button>
          <button className="sm-app" data-app="store"><div className="glyph" style={{ background: "linear-gradient(140deg,#ff7eb6,#ff4f8b)" }}>🛍️</div><div className="lbl">Store</div></button>
          <button className="sm-app" data-app="calc"><div className="glyph" style={{ background: "linear-gradient(140deg,#5bd99e,#27ad6f)" }}>🧮</div><div className="lbl">Calculator</div></button>
          <button className="sm-app" data-app="photos"><div className="glyph" style={{ background: "linear-gradient(140deg,#ff8a3d,#ff5533)" }}>🖼️</div><div className="lbl">Photos</div></button>
          <button className="sm-app" data-app="mail"><div className="glyph" style={{ background: "linear-gradient(140deg,#4c8dff,#3d7fff)" }}>✉️</div><div className="lbl">Mail</div></button>
          <button className="sm-app" data-app="music"><div className="glyph" style={{ background: "linear-gradient(140deg,#ff5533,#c7345c)" }}>🎵</div><div className="lbl">Music</div></button>
          <button className="sm-app" data-app="clock"><div className="glyph" style={{ background: "linear-gradient(140deg,#8db4ff,#4c8dff)" }}>⏰</div><div className="lbl">Clock</div></button>
          <button className="sm-app" data-app="recycle"><div className="glyph" style={{ background: "linear-gradient(140deg,#5b6478,#3c4250)" }}>🗑️</div><div className="lbl">Recycle</div></button>
        </div>
        <div className="sm-section-title">Recommended</div>
        <div className="sm-recommend">
          <div style={{ padding: "16px 10px", color: "var(--text-3)", fontSize: 12.5 }}>
            Nothing yet — files and recent activity will show up here once you start working.
          </div>
        </div>
        <div className="sm-footer">
          <button className="sm-user" id="sm-user-btn">
            <div className="sm-avatar">{initial}</div>
            <div className="nm">{name}</div>
          </button>
          <button className="sm-power" id="sm-power-btn" title="Sign out">⏻</button>
        </div>
      </div>

      <div id="ctxmenu">
        <div className="ci">↻ Refresh</div>
        <div className="ci">⊞ View ›</div>
        <div className="ci">↕ Sort by ›</div>
        <div className="cdiv" />
        <div className="ci">🖌 Personalize</div>
        <div className="ci">📺 Display settings</div>
      </div>
    </div>
  );
}

/* ============================================================
   DESKTOP ENGINE — window manager, taskbar wiring, app bodies.
   Ported as an imperative DOM module so window dragging / resizing
   / focus stacking behave exactly like a real desktop, scoped to
   the `root` element for this component's lifetime.
   ============================================================ */
function bootDesktopEngine(root: HTMLElement): () => void {
  const $ = <T extends Element = Element>(sel: string) => root.querySelector(sel) as T | null;
  const $$ = (sel: string) => Array.from(root.querySelectorAll(sel)) as HTMLElement[];

  const layer = $("#windows-layer") as HTMLElement;
  let zTop = 100;
  let winSeq = 0;
  const openWindows: Record<string, any> = {};
  const teardownFns: Array<() => void> = [];

  function on(el: Element | Window | Document, ev: string, fn: any, opts?: any) {
    el.addEventListener(ev, fn, opts);
    teardownFns.push(() => el.removeEventListener(ev, fn, opts));
  }

  /* ---------- clock ---------- */
  function tick() {
    const d = new Date();
    let h = d.getHours(), m = d.getMinutes();
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12; if (h === 0) h = 12;
    const ct = $("#clock-time"); if (ct) ct.textContent = h + ":" + String(m).padStart(2, "0") + " " + ampm;
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const cd = $("#clock-date"); if (cd) cd.textContent = days[d.getDay()] + " " + (d.getMonth() + 1) + "/" + d.getDate();
  }
  tick();
  const clockInt = setInterval(tick, 10000);
  teardownFns.push(() => clearInterval(clockInt));

  (function buildCal() {
    const now = new Date();
    const grid = $("#wgt-cal-grid");
    if (!grid) return;
    const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const mEl = $("#wgt-month"); if (mEl) mEl.textContent = months[now.getMonth()] + " " + now.getFullYear();
    ["S","M","T","W","T","F","S"].forEach(d => {
      const el = document.createElement("div"); el.className = "dow"; el.textContent = d; grid.appendChild(el);
    });
    const first = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
    const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    for (let i = 0; i < first; i++) grid.appendChild(document.createElement("div"));
    for (let i = 1; i <= days; i++) {
      const el = document.createElement("div");
      el.className = "day" + (i === now.getDate() ? " today" : "");
      el.textContent = String(i);
      grid.appendChild(el);
    }
  })();

  /* ---------- app registry ---------- */
  const APP_DEFS: Record<string, any> = {
    explorer: { title: "File Explorer", color: "linear-gradient(140deg,#ffb454,#ff8a3d)", w: 760, h: 480, body: explorerBody },
    browser:  { title: "Browser", color: "linear-gradient(140deg,#4c8dff,#2563eb)", w: 900, h: 580, body: browserBody },
    notes:    { title: "Notes", color: "linear-gradient(140deg,#ffd76a,#ffb454)", w: 520, h: 480, body: notesBody },
    settings: { title: "Settings", color: "linear-gradient(140deg,#9aa3b2,#6b7384)", w: 760, h: 560, body: settingsBody },
    terminal: { title: "Terminal", color: "linear-gradient(140deg,#1c2230,#0c0f16)", w: 640, h: 420, body: terminalBody },
    store:    { title: "App Store", color: "linear-gradient(140deg,#ff7eb6,#ff4f8b)", w: 720, h: 520, body: storeBody },
    calc:     { title: "Calculator", color: "linear-gradient(140deg,#5bd99e,#27ad6f)", w: 300, h: 420, body: calcBody },
    photos:   { title: "Photos", color: "linear-gradient(140deg,#ff8a3d,#ff5533)", w: 720, h: 500, body: photosBody },
    mail:     { title: "Mail", color: "linear-gradient(140deg,#4c8dff,#3d7fff)", w: 800, h: 520, body: mailBody },
    music:    { title: "Music", color: "linear-gradient(140deg,#ff5533,#c7345c)", w: 560, h: 460, body: musicBody },
    clock:    { title: "Clock", color: "linear-gradient(140deg,#8db4ff,#4c8dff)", w: 420, h: 380, body: clockBody },
    recycle:  { title: "Recycle Bin", color: "linear-gradient(140deg,#5b6478,#3c4250)", w: 600, h: 420, body: recycleBody },
  };

  function openApp(appId: string) {
    closeAllOverlays();
    const def = APP_DEFS[appId];
    if (!def) return;
    const existing = Object.values(openWindows).find((w: any) => w.app === appId && !w.minimized);
    if (existing) { focusWindow((existing as any).id); return; }

    const id = "win" + (++winSeq);
    const el = document.createElement("div");
    el.className = "window";
    el.style.width = def.w + "px";
    el.style.height = def.h + "px";
    const offset = (Object.keys(openWindows).length % 6) * 28;
    el.style.left = (140 + offset) + "px";
    el.style.top = (70 + offset) + "px";
    el.dataset.id = id;

    el.innerHTML = `
      <div class="titlebar" data-drag>
        <div class="tic" style="background:${def.color}"></div>
        <div class="ttitle">${def.title}</div>
        <div class="wctrls">
          <button class="wbtn min" data-act="min" aria-label="Minimize"><svg viewBox="0 0 8 8"><rect y="3.2" width="8" height="1.6" fill="#3a2a06"/></svg></button>
          <button class="wbtn max" data-act="max" aria-label="Maximize"><svg viewBox="0 0 8 8"><rect width="8" height="8" fill="none" stroke="#0a3a22" stroke-width="1.4"/></svg></button>
          <button class="wbtn close" data-act="close" aria-label="Close"><svg viewBox="0 0 8 8"><line x1="0.8" y1="0.8" x2="7.2" y2="7.2" stroke="#4a0a0a" stroke-width="1.4"/><line x1="7.2" y1="0.8" x2="0.8" y2="7.2" stroke="#4a0a0a" stroke-width="1.4"/></svg></button>
        </div>
      </div>
      <div class="wbody">${def.body()}</div>
      <div class="resize-handle rh-e" data-r="e"></div>
      <div class="resize-handle rh-w" data-r="w"></div>
      <div class="resize-handle rh-s" data-r="s"></div>
      <div class="resize-handle rh-n" data-r="n"></div>
      <div class="resize-handle rh-se" data-r="se"></div>
      <div class="resize-handle rh-sw" data-r="sw"></div>
      <div class="resize-handle rh-ne" data-r="ne"></div>
      <div class="resize-handle rh-nw" data-r="nw"></div>
    `;
    layer.appendChild(el);
    openWindows[id] = { id, el, app: appId, minimized: false, maximized: false, prevRect: null };
    initAfterMount(el, id);
    focusWindow(id);
    syncTaskbarRunning();
  }

  function initAfterMount(el: HTMLElement, id: string) {
    el.addEventListener("mousedown", () => focusWindow(id));
    el.querySelector('[data-act="close"]')!.addEventListener("click", (e) => { e.stopPropagation(); closeWindow(id); });
    el.querySelector('[data-act="min"]')!.addEventListener("click", (e) => { e.stopPropagation(); minimizeWindow(id); });
    el.querySelector('[data-act="max"]')!.addEventListener("click", (e) => { e.stopPropagation(); toggleMaximize(id); });
    el.querySelector(".titlebar")!.addEventListener("dblclick", () => toggleMaximize(id));
    makeDraggable(el, id);
    makeResizable(el, id);
    bindAppInteractions(el);
  }

  function focusWindow(id: string) {
    Object.values(openWindows).forEach((w: any) => w.el.classList.remove("focused"));
    const w = openWindows[id];
    if (!w) return;
    w.el.style.zIndex = String(++zTop);
    w.el.classList.add("focused");
    w.minimized = false;
    w.el.style.display = "flex";
    syncTaskbarRunning();
  }

  function closeWindow(id: string) {
    const w = openWindows[id];
    if (!w) return;
    w.el.classList.add("closing");
    setTimeout(() => { w.el.remove(); delete openWindows[id]; syncTaskbarRunning(); }, 150);
  }

  function minimizeWindow(id: string) {
    const w = openWindows[id];
    if (!w) return;
    w.minimized = true;
    w.el.style.display = "none";
    syncTaskbarRunning();
  }

  function toggleMaximize(id: string) {
    const w = openWindows[id];
    if (!w) return;
    if (!w.maximized) {
      w.prevRect = { left: w.el.style.left, top: w.el.style.top, width: w.el.style.width, height: w.el.style.height };
      w.el.style.left = "0px"; w.el.style.top = "0px";
      w.el.style.width = "100vw"; w.el.style.height = "calc(100vh - 92px)";
      w.el.classList.add("maximized");
      w.maximized = true;
    } else {
      Object.assign(w.el.style, w.prevRect);
      w.el.classList.remove("maximized");
      w.maximized = false;
    }
  }

  function makeDraggable(el: HTMLElement, id: string) {
    const handle = el.querySelector("[data-drag]") as HTMLElement;
    let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
    handle.addEventListener("mousedown", (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(".wctrls")) return;
      dragging = true;
      sx = e.clientX; sy = e.clientY;
      const r = el.getBoundingClientRect();
      ox = r.left; oy = r.top;
      if (openWindows[id].maximized) toggleMaximize(id);
      document.body.style.userSelect = "none";
    });
    const move = (e: MouseEvent) => {
      if (!dragging) return;
      const nx = ox + (e.clientX - sx);
      const ny = Math.max(0, oy + (e.clientY - sy));
      el.style.left = nx + "px"; el.style.top = ny + "px";
      showSnapPreview(e);
    };
    const up = (e: MouseEvent) => {
      if (!dragging) return;
      dragging = false;
      document.body.style.userSelect = "";
      applySnap(el, id);
      hideSnapPreview();
    };
    on(window, "mousemove", move);
    on(window, "mouseup", up);
  }

  function makeResizable(el: HTMLElement, id: string) {
    el.querySelectorAll(".resize-handle").forEach((handle) => {
      let sx = 0, sy = 0, sw = 0, sh = 0, sl = 0, st = 0, dir = "";
      handle.addEventListener("mousedown", (e: any) => {
        e.stopPropagation();
        dir = handle.getAttribute("data-r") || "";
        sx = e.clientX; sy = e.clientY;
        const r = el.getBoundingClientRect();
        sw = r.width; sh = r.height; sl = r.left; st = r.top;
        function move(ev: MouseEvent) {
          let w = sw, h = sh, l = sl, t = st;
          const dx = ev.clientX - sx, dy = ev.clientY - sy;
          if (dir.includes("e")) w = Math.max(360, sw + dx);
          if (dir.includes("s")) h = Math.max(220, sh + dy);
          if (dir.includes("w")) { w = Math.max(360, sw - dx); l = sl + dx; }
          if (dir.includes("n")) { h = Math.max(220, sh - dy); t = st + dy; }
          el.style.width = w + "px"; el.style.height = h + "px";
          el.style.left = l + "px"; el.style.top = t + "px";
        }
        function upH() { window.removeEventListener("mousemove", move); window.removeEventListener("mouseup", upH); }
        window.addEventListener("mousemove", move);
        window.addEventListener("mouseup", upH);
      });
    });
  }

  const snapPrev = $("#snap-preview") as HTMLElement;
  function showSnapPreview(e: MouseEvent) {
    const margin = 28;
    const vw = window.innerWidth, vh = window.innerHeight - 92;
    let zone: string | null = null;
    if (e.clientY < margin) zone = "top";
    else if (e.clientX < margin) zone = "left";
    else if (e.clientX > vw - margin) zone = "right";
    if (!zone) { hideSnapPreview(); return; }
    snapPrev.style.display = "block";
    if (zone === "left") { snapPrev.style.left = "6px"; snapPrev.style.top = "6px"; snapPrev.style.width = (vw / 2 - 10) + "px"; snapPrev.style.height = (vh - 12) + "px"; }
    if (zone === "right") { snapPrev.style.left = (vw / 2 + 4) + "px"; snapPrev.style.top = "6px"; snapPrev.style.width = (vw / 2 - 10) + "px"; snapPrev.style.height = (vh - 12) + "px"; }
    if (zone === "top") { snapPrev.style.left = "6px"; snapPrev.style.top = "6px"; snapPrev.style.width = (vw - 12) + "px"; snapPrev.style.height = (vh - 12) + "px"; }
    snapPrev.dataset.zone = zone;
  }
  function hideSnapPreview() { snapPrev.style.display = "none"; snapPrev.dataset.zone = ""; }
  function applySnap(el: HTMLElement, id: string) {
    const zone = snapPrev.dataset.zone;
    const vw = window.innerWidth, vh = window.innerHeight - 92;
    if (zone === "left") { el.style.left = "6px"; el.style.top = "6px"; el.style.width = (vw / 2 - 10) + "px"; el.style.height = (vh - 12) + "px"; }
    if (zone === "right") { el.style.left = (vw / 2 + 4) + "px"; el.style.top = "6px"; el.style.width = (vw / 2 - 10) + "px"; el.style.height = (vh - 12) + "px"; }
    if (zone === "top") toggleMaximize(id);
  }

  function syncTaskbarRunning() {
    const running = new Set(Object.values(openWindows).map((w: any) => w.app));
    $$(".tb-app").forEach((btn) => {
      const app = btn.getAttribute("data-app")!;
      btn.classList.toggle("running", running.has(app));
    });
  }

  /* ---------- taskbar / icons / start wiring ---------- */
  $$(".tb-app").forEach((btn) => {
    btn.addEventListener("click", () => {
      const app = btn.getAttribute("data-app")!;
      const existing: any = Object.values(openWindows).find((w: any) => w.app === app);
      if (existing && existing.minimized) { focusWindow(existing.id); return; }
      if (existing && existing.el.classList.contains("focused")) { minimizeWindow(existing.id); return; }
      if (existing) { focusWindow(existing.id); return; }
      openApp(app);
    });
  });
  $$(".dicon").forEach((ic) => {
    ic.addEventListener("click", () => {
      $$(".dicon").forEach((i) => i.classList.remove("selected"));
      ic.classList.add("selected");
    });
    ic.addEventListener("dblclick", () => openApp(ic.getAttribute("data-app")!));
  });
  const desktopEl = root;
  on(desktopEl, "click", (e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest(".dicon")) $$(".dicon").forEach((i) => i.classList.remove("selected"));
  });
  $$(".sm-app, .sm-rec-item").forEach((btn) => {
    btn.addEventListener("click", () => { openApp(btn.getAttribute("data-app")!); closeStart(); });
  });

  const startMenu = $("#startmenu") as HTMLElement;
  const actionCenter = $("#actioncenter") as HTMLElement;
  const widgets = $("#widgets") as HTMLElement;
  const btnStart = $("#btn-start") as HTMLElement;

  function closeAllOverlays() {
    startMenu.classList.remove("open");
    actionCenter.classList.remove("open");
    widgets.classList.remove("open");
    btnStart.classList.remove("active");
    ($("#ctxmenu") as HTMLElement).style.display = "none";
  }
  function toggleOverlay(el: HTMLElement, btn?: HTMLElement) {
    const willOpen = !el.classList.contains("open");
    closeAllOverlays();
    if (willOpen) { el.classList.add("open"); if (btn) btn.classList.add("active"); }
  }
  function closeStart() { startMenu.classList.remove("open"); btnStart.classList.remove("active"); }

  on($("#btn-start")!, "click", (e: Event) => { e.stopPropagation(); toggleOverlay(startMenu, btnStart); });
  on($("#btn-tray")!, "click", (e: Event) => { e.stopPropagation(); toggleOverlay(actionCenter); });
  on($("#btn-widgets")!, "click", (e: Event) => { e.stopPropagation(); toggleOverlay(widgets); });
  on($("#btn-search")!, "click", (e: Event) => { e.stopPropagation(); toggleOverlay(startMenu, btnStart); ($(".sm-search input") as HTMLInputElement)?.focus(); });

  on(document, "click", (e: MouseEvent) => {
    const t = e.target as HTMLElement;
    if (!t.closest("#startmenu") && !t.closest("#btn-start") && !t.closest("#btn-search")) { startMenu.classList.remove("open"); btnStart.classList.remove("active"); }
    if (!t.closest("#actioncenter") && !t.closest("#btn-tray")) actionCenter.classList.remove("open");
    if (!t.closest("#widgets") && !t.closest("#btn-widgets")) widgets.classList.remove("open");
  });

  $$(".qtile").forEach((t) => t.addEventListener("click", () => t.classList.toggle("active")));

  on(document, "keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape") closeAllOverlays();
    if (e.key === "Meta") { e.preventDefault(); toggleOverlay(startMenu, btnStart); }
  });

  const ctx = $("#ctxmenu") as HTMLElement;
  on(root, "contextmenu", (e: MouseEvent) => {
    e.preventDefault();
    closeAllOverlays();
    ctx.style.left = e.clientX + "px";
    ctx.style.top = e.clientY + "px";
    ctx.style.display = "block";
  });
  on(document, "click", (e: MouseEvent) => { if (!(e.target as HTMLElement).closest("#ctxmenu")) ctx.style.display = "none"; });

  /* sign-out wiring from start menu power button */
  const powerBtn = $("#sm-power-btn");
  if (powerBtn) powerBtn.addEventListener("click", () => { (window as any).__osSignOut?.(); });

  /* ---------- app bodies ---------- */
  function explorerBody() {
    return `
    <div style="display:flex;flex-direction:column;height:100%;">
      <div class="exp-toolbar">
        <button>←</button><button>→</button><button>↻</button>
        <div class="exp-path">This PC › Documents</div>
        <button>⊞</button><button>☰</button>
      </div>
      <div class="app-shell" style="flex:1;">
        <div class="app-sidebar">
          <div class="app-side-item active">🏠 Home</div>
          <div class="app-side-item">📄 Documents</div>
          <div class="app-side-item">⬇️ Downloads</div>
          <div class="app-side-item">🖼️ Pictures</div>
          <div class="app-side-item">🎵 Music</div>
          <div class="app-side-item">🎬 Videos</div>
          <div style="height:1px;background:rgba(255,255,255,.08);margin:10px 4px;"></div>
          <div class="app-side-item">💻 This PC</div>
          <div class="app-side-item">☁️ Cloud Drive</div>
        </div>
        <div class="exp-empty" style="flex:1;">
          <div class="ic">📂</div>
          <div>This folder is empty</div>
          <div style="font-size:11.5px;">Every session starts fresh — nothing carries over between visits.</div>
        </div>
      </div>
    </div>`;
  }

  function browserBody() {
    const id = "br" + (++winSeq);
    setTimeout(() => initBrowser(id), 0);
    return `
    <div class="browser-shell" id="${id}">
      <div class="browser-tabs">
        <div class="browser-tab active"><span class="fav">🌐</span><span class="ttl" data-role="tabtitle">New tab</span></div>
      </div>
      <div class="browser-toolbar">
        <button data-role="back" disabled>←</button>
        <button data-role="fwd" disabled>→</button>
        <button data-role="reload">↻</button>
        <button data-role="home">⌂</button>
        <div class="browser-addr">
          <span class="lock">🔒</span>
          <input data-role="addr" placeholder="Search or enter address" />
        </div>
      </div>
      <div class="browser-frame-wrap" data-role="framewrap">
        <div data-role="startpage" style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#0b0f17;color:var(--text-1);">
          <div style="font-size:30px;">🌐</div>
          <div style="font-size:16px;font-weight:600;">New tab</div>
          <div class="browser-quicklinks">
            <button data-go="https://example.com">example.com</button>
            <button data-go="https://en.wikipedia.org">wikipedia.org</button>
            <button data-go="https://info.cern.ch">info.cern.ch</button>
            <button data-go="https://neverssl.com">neverssl.com</button>
          </div>
          <div style="font-size:11px;color:var(--text-3);max-width:320px;text-align:center;">
            Some sites block embedding for security (X-Frame-Options) — these four are reliable demo destinations.
          </div>
        </div>
      </div>
    </div>`;
  }

  function initBrowser(scopeId: string) {
    const scope = root.querySelector("#" + scopeId);
    if (!scope) return;
    const addr = scope.querySelector('[data-role="addr"]') as HTMLInputElement;
    const back = scope.querySelector('[data-role="back"]') as HTMLButtonElement;
    const fwd = scope.querySelector('[data-role="fwd"]') as HTMLButtonElement;
    const reload = scope.querySelector('[data-role="reload"]') as HTMLButtonElement;
    const home = scope.querySelector('[data-role="home"]') as HTMLButtonElement;
    const frameWrap = scope.querySelector('[data-role="framewrap"]') as HTMLElement;
    const tabTitle = scope.querySelector('[data-role="tabtitle"]') as HTMLElement;

    let history: string[] = [];
    let pos = -1;

    function normalize(raw: string) {
      let v = raw.trim();
      if (!v) return "";
      if (!/^https?:\/\//i.test(v)) {
        if (/^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(v)) v = "https://" + v;
        else v = "https://duckduckgo.com/html/?q=" + encodeURIComponent(v);
      }
      return v;
    }

    function render() {
      back.disabled = pos <= 0;
      fwd.disabled = pos >= history.length - 1;
      const url = history[pos];
      if (!url) {
        frameWrap.innerHTML = frameWrap.querySelector('[data-role="startpage"]')
          ? frameWrap.innerHTML
          : startPageHtml();
        addr.value = "";
        tabTitle.textContent = "New tab";
        return;
      }
      addr.value = url;
      try { tabTitle.textContent = new URL(url).hostname.replace("www.", ""); } catch { tabTitle.textContent = url; }
      frameWrap.innerHTML = `<iframe src="${url}" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>`;
    }

    function startPageHtml() {
      return `<div data-role="startpage" style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#0b0f17;color:var(--text-1);">
        <div style="font-size:30px;">🌐</div>
        <div style="font-size:16px;font-weight:600;">New tab</div>
        <div class="browser-quicklinks">
          <button data-go="https://example.com">example.com</button>
          <button data-go="https://en.wikipedia.org">wikipedia.org</button>
          <button data-go="https://info.cern.ch">info.cern.ch</button>
          <button data-go="https://neverssl.com">neverssl.com</button>
        </div>
      </div>`;
    }

    function go(url: string) {
      const norm = normalize(url);
      if (!norm) return;
      history = history.slice(0, pos + 1);
      history.push(norm);
      pos = history.length - 1;
      render();
    }

    scope.addEventListener("click", (e: any) => {
      const goBtn = e.target.closest("[data-go]");
      if (goBtn) go(goBtn.getAttribute("data-go"));
    });
    addr.addEventListener("keydown", (e) => { if (e.key === "Enter") go(addr.value); });
    back.addEventListener("click", () => { if (pos > 0) { pos--; render(); } });
    fwd.addEventListener("click", () => { if (pos < history.length - 1) { pos++; render(); } });
    reload.addEventListener("click", () => render());
    home.addEventListener("click", () => { history = []; pos = -1; render(); });

    render();
  }

  function notesBody() {
    return `
    <div style="display:flex;height:100%;">
      <div class="app-sidebar" style="width:180px;">
        <div class="app-side-item active">📝 Untitled note</div>
      </div>
      <div style="flex:1;padding:22px 28px;">
        <div contenteditable="true" style="outline:none;font-size:14px;line-height:1.7;color:var(--text-1);min-height:100%;">
          <h2 style="font-family:var(--font-display);margin:0 0 12px;">Untitled note</h2>
          <p style="color:var(--text-3);">Click anywhere to start typing. Notes don't persist between sessions in this prototype.</p>
        </div>
      </div>
    </div>`;
  }

  function settingsBody() {
    const email = (window as any).__osUserEmail || "—";
    const initial = (email[0] || "?").toUpperCase();
    const name = email !== "—" ? email.split("@")[0] : "User";
    return `
    <div class="app-shell">
      <div class="app-sidebar">
        <div class="app-side-item active">🖥️ System</div>
        <div class="app-side-item">🎨 Personalization</div>
        <div class="app-side-item">📶 Network</div>
        <div class="app-side-item">🧩 Apps</div>
        <div class="app-side-item">👤 Accounts</div>
        <div class="app-side-item">🛡️ Privacy &amp; security</div>
        <div class="app-side-item">🔄 Windows Update</div>
      </div>
      <div class="app-main">
        <h1>Accounts</h1>
        <div class="sub">Signed-in profile and session</div>
        <div class="settings-profile">
          <div class="av">${initial}</div>
          <div style="flex:1;">
            <div class="nm">${name}</div>
            <div class="em">${email}</div>
          </div>
          <button class="settings-signout" data-role="signout">Sign out</button>
        </div>
        <h1 style="font-size:20px;">Display</h1>
        <div class="sub">Brightness, layout, and visual effects</div>
        <div class="settings-row"><div><div class="label">Night light</div><div class="desc">Reduce blue light in the evening</div></div><button class="settings-toggle on"></button></div>
        <div class="settings-row"><div><div class="label">Transparency effects</div><div class="desc">Mica and acrylic surfaces across the system</div></div><button class="settings-toggle on"></button></div>
        <div class="settings-row"><div><div class="label">Auto HDR</div><div class="desc">Improve contrast on supported content</div></div><button class="settings-toggle"></button></div>
        <div class="settings-row"><div><div class="label">Snap windows</div><div class="desc">Show snap layouts when dragging a window to the edge</div></div><button class="settings-toggle on"></button></div>
        <div class="settings-row"><div><div class="label">Dark mode</div><div class="desc">Applies across apps that support it</div></div><button class="settings-toggle on"></button></div>
        <div class="settings-row" style="border-bottom:none;"><div><div class="label">Reset this session</div><div class="desc">Close all windows and clear notifications</div></div><button class="settings-signout" data-role="resetsession" style="background:rgba(255,255,255,.08);border-color:var(--glass-border-soft);color:var(--text-1);">Reset</button></div>
      </div>
    </div>`;
  }

  function terminalBody() {
    return `<div class="term">
      <div class="ln"><span class="prompt">guest@windows12</span> ~ % whoami</div>
      <div class="ln">guest</div>
      <div class="ln"><span class="prompt">guest@windows12</span> ~ % echo "fresh session, nothing persisted"</div>
      <div class="ln">fresh session, nothing persisted</div>
      <div class="ln"><span class="prompt">guest@windows12</span> ~ % <span class="cursor"></span></div>
    </div>`;
  }

  function storeBody() {
    const apps = [
      { n: "Design Tool", c: "#ff5533", i: "🎨" }, { n: "Music Player", c: "#5bd99e", i: "🎵" }, { n: "Code Editor", c: "#4c8dff", i: "🧰" },
      { n: "Chat", c: "#7c5cfc", i: "💬" }, { n: "Notes+", c: "#9aa3b2", i: "🗒️" }, { n: "Team Messaging", c: "#ff7eb6", i: "📨" }
    ];
    return `<div class="app-main">
      <h1>App Store</h1>
      <div class="sub">Featured apps for creators and developers</div>
      <div class="card-row">
        ${apps.map(a => `<div class="mini-card" style="display:flex;gap:12px;align-items:center;">
          <div style="width:44px;height:44px;border-radius:12px;background:${a.c};display:flex;align-items:center;justify-content:center;font-size:20px;">${a.i}</div>
          <div><h3 style="margin:0;">${a.n}</h3><p>Free · ★★★★★</p></div>
        </div>`).join("")}
      </div>
    </div>`;
  }

  function calcBody() {
    return `<div style="height:100%;display:flex;flex-direction:column;padding:18px;">
      <div data-role="calcdisp" style="font-family:var(--font-display);font-size:38px;text-align:right;color:var(--text-1);padding:14px 6px;flex:0 0 auto;">0</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;flex:1;">
        ${["C","±","%","÷","7","8","9","×","4","5","6","−","1","2","3","+","0",".","⌫","="].map(k => `<button class="calc-key" data-k="${k}" style="border:none;border-radius:10px;background:${"÷×−+=".includes(k) ? "var(--accent)" : "rgba(255,255,255,.08)"};color:${"÷×−+=".includes(k) ? "#fff" : "var(--text-1)"};font-size:16px;">${k}</button>`).join("")}
      </div>
    </div>`;
  }

  function photosBody() {
    const colors = ["#4c8dff", "#7c5cfc", "#00cfdd", "#ff5533", "#ffb454", "#5bd99e", "#ff7eb6", "#8db4ff", "#9aa3b2"];
    return `<div class="exp-empty" style="height:100%;">
      <div class="ic">🖼️</div>
      <div>No photos yet</div>
      <div style="font-size:11.5px;">Imported pictures will appear here.</div>
    </div>`;
  }

  function mailBody() {
    return `<div class="app-shell">
      <div class="app-sidebar" style="width:180px;">
        <div class="app-side-item active">📥 Inbox</div>
        <div class="app-side-item">📤 Sent</div>
        <div class="app-side-item">📝 Drafts</div>
        <div class="app-side-item">🗑️ Trash</div>
      </div>
      <div class="exp-empty" style="flex:1;">
        <div class="ic">✉️</div>
        <div>Inbox is empty</div>
        <div style="font-size:11.5px;">Connect an account in Settings to send and receive mail.</div>
      </div>
    </div>`;
  }

  function musicBody() {
    return `<div class="app-main" style="text-align:center;">
      <div style="width:160px;height:160px;border-radius:18px;margin:10px auto 18px;background:linear-gradient(140deg,#ff5533,#7c5cfc);box-shadow:0 20px 40px -14px rgba(0,0,0,.6);"></div>
      <h1 style="font-size:18px;">Nothing playing</h1>
      <div class="sub">Open a track from your library to start playback</div>
      <div style="display:flex;gap:18px;justify-content:center;align-items:center;font-size:22px;color:var(--text-3);">
        <span>⏮</span><span style="font-size:32px;">▶</span><span>⏭</span>
      </div>
    </div>`;
  }

  function clockBody() {
    return `<div class="app-main" style="text-align:center;">
      <div style="font-family:var(--font-display);font-size:64px;font-weight:300;color:var(--text-1);" data-role="clockapp">--:--</div>
      <div class="sub">Houston, Texas — Central Time</div>
      <div class="card-row" style="margin-top:24px;">
        <div class="mini-card"><h3>London</h3><p data-role="clocklondon">--:--</p></div>
        <div class="mini-card"><h3>Tokyo</h3><p data-role="clocktokyo">--:--</p></div>
      </div>
    </div>`;
  }

  function recycleBody() {
    return `<div class="exp-empty" style="height:100%;">
      <div class="ic">🗑️</div>
      <div>Recycle Bin is empty</div>
      <div style="font-size:11.5px;">Items you delete will appear here until you empty it.</div>
    </div>`;
  }

  function bindAppInteractions(el: HTMLElement) {
    // calculator
    const disp = el.querySelector('[data-role="calcdisp"]') as HTMLElement;
    if (disp) {
      let expr = "";
      el.querySelectorAll(".calc-key").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.getAttribute("data-k")!;
          if (k === "C") expr = "";
          else if (k === "⌫") expr = expr.slice(0, -1);
          else if (k === "=") {
            try {
              const safe = expr.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/%/g, "/100");
              expr = String(Function('"use strict";return (' + (safe || "0") + ")")());
            } catch { expr = "Error"; }
          } else if (k === "±") { expr = expr.startsWith("-") ? expr.slice(1) : "-" + expr; }
          else expr += k;
          disp.textContent = expr || "0";
        });
      });
    }
    // clock app
    const ct = el.querySelector('[data-role="clockapp"]') as HTMLElement;
    if (ct) {
      const upd = () => {
        const d = new Date();
        ct.textContent = d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
        const lon = el.querySelector('[data-role="clocklondon"]');
        const tok = el.querySelector('[data-role="clocktokyo"]');
        if (lon) lon.textContent = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/London" });
        if (tok) tok.textContent = d.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tokyo" });
      };
      upd();
      const i = setInterval(upd, 5000);
      teardownFns.push(() => clearInterval(i));
    }
    // settings: sign out + reset session
    const signoutBtn = el.querySelector('[data-role="signout"]');
    if (signoutBtn) signoutBtn.addEventListener("click", () => { (window as any).__osSignOut?.(); });
    const resetBtn = el.querySelector('[data-role="resetsession"]');
    if (resetBtn) resetBtn.addEventListener("click", () => {
      Object.keys(openWindows).forEach((id) => closeWindow(id));
      const list = $("#notif-list"); if (list) list.innerHTML = "";
    });
  }

  return () => { teardownFns.forEach((fn) => fn()); };
}
