(function () {
  "use strict";

  const TRACK = window.LYRIC_TRACK;
  const PALETTES = window.NEON_PALETTES;
  const GLITCH_CHARS = ["_", "/", "#", "*", ">", "~", "|", "+"];
  const CODE_PARTICLES = ["{}", "[]", "=>", "//", "01", ";", "&&", "++", "<>", "::", "fn", "()"];

  const CAM_PRESETS = {
    panLeftRight: {
      label: "CAM:TRACK_L→R",
      entryVx: 230,
      entryVy: 0,
      entryVz: -115,
      zoomStart: 28,
      zoomPeak: 178,
      zoomReveal: -16,
      rxStart: 8,
      rxEnd: 2,
      ryStart: -18,
      ryEnd: 8,
      rzStart: 2.5,
      rzEnd: 0,
      wordPunchZ: 55
    },
    diveTopDown: {
      label: "CAM:DIVE_TOP↓",
      entryVx: 0,
      entryVy: 230,
      entryVz: -120,
      zoomStart: 36,
      zoomPeak: 172,
      zoomReveal: -18,
      rxStart: -18,
      rxEnd: -2,
      ryStart: 10,
      ryEnd: -6,
      rzStart: -3,
      rzEnd: 0,
      wordPunchZ: 58
    },
    orbitRight: {
      label: "CAM:ORBIT_R←L",
      entryVx: -240,
      entryVy: 0,
      entryVz: -115,
      zoomStart: 32,
      zoomPeak: 176,
      zoomReveal: -16,
      rxStart: -3,
      rxEnd: 5,
      ryStart: 22,
      ryEnd: -10,
      rzStart: -5,
      rzEnd: 0,
      wordPunchZ: 55
    },
    macroPullOut: {
      label: "CAM:MACRO_OUT",
      entryVx: -40,
      entryVy: -20,
      entryVz: 165,
      isMacroOut: true,
      zoomStart: 215,
      zoomPeak: 120,
      zoomReveal: -16,
      rxStart: 6,
      rxEnd: 0,
      ryStart: -14,
      ryEnd: 12,
      rzStart: 4,
      rzEnd: 0,
      wordPunchZ: -45
    },
    riseBottomUp: {
      label: "CAM:RISE_BOT↑",
      entryVx: 0,
      entryVy: -230,
      entryVz: -120,
      zoomStart: 32,
      zoomPeak: 174,
      zoomReveal: -18,
      rxStart: 18,
      rxEnd: 2,
      ryStart: -10,
      ryEnd: 12,
      rzStart: 3.5,
      rzEnd: 0,
      wordPunchZ: 58
    },
    dutchTrack: {
      label: "CAM:DUTCH_TILT",
      entryVx: 165,
      entryVy: -140,
      entryVz: -110,
      zoomStart: 30,
      zoomPeak: 178,
      zoomReveal: -16,
      rxStart: 9,
      rxEnd: -2,
      ryStart: -16,
      ryEnd: 14,
      rzStart: -8,
      rzEnd: 0,
      wordPunchZ: 60
    }
  };

  if (!TRACK || !PALETTES) {
    throw new Error("LYRIC_TRACK or NEON_PALETTES missing. Ensure lyrics.js loads before app.js.");
  }

  // ---------- DOM References ----------
  const dom = {
    appShell: document.getElementById("appShell"),
    topHud: document.getElementById("topHud"),
    bottomHud: document.getElementById("bottomHud"),
    stageFrame: document.getElementById("stageFrame"),
    bgCanvas: document.getElementById("bgCanvas"),
    vfRecBadge: document.getElementById("vfRecBadge"),
    ideFilename: document.getElementById("ideFilename"),
    sectionBadge: document.getElementById("sectionBadge"),
    bpmIndicator: document.getElementById("bpmIndicator"),
    stageClock: document.getElementById("stageClock"),
    lyricViewport: document.getElementById("lyricViewport"),
    cam3dRig: document.getElementById("cam3dRig"),
    focusView: document.getElementById("focusView"),
    focusPrevSlot: document.getElementById("focusPrevSlot"),
    focusActiveSlot: document.getElementById("focusActiveSlot"),
    focusNextSlot: document.getElementById("focusNextSlot"),
    scriptView: document.getElementById("scriptView"),
    hudRestorePill: document.getElementById("hudRestorePill"),
    lookupPanel: document.getElementById("lookupPanel"),
    lookupSearch: document.getElementById("lookupSearch"),
    sectionChips: document.getElementById("sectionChips"),
    lookupList: document.getElementById("lookupList"),
    spotifyDrawer: document.getElementById("spotifyDrawer"),
    btnCloseSpotify: document.getElementById("btnCloseSpotify"),
    themeSelect: document.getElementById("themeSelect"),
    glowSlider: document.getElementById("glowSlider"),
    glowVal: document.getElementById("glowVal"),
    toggle3dCam: document.getElementById("toggle3dCam"),
    toggleSyntax: document.getElementById("toggleSyntax"),
    toggleGlitch: document.getElementById("toggleGlitch"),
    toggleLoop: document.getElementById("toggleLoop"),
    btnLoadAudio: document.getElementById("btnLoadAudio"),
    btnSpotifyRef: document.getElementById("btnSpotifyRef"),
    btnLookupPanel: document.getElementById("btnLookupPanel"),
    btnExportVideo: document.getElementById("btnExportVideo"),
    btnExportLrc: document.getElementById("btnExportLrc"),
    btnCleanHud: document.getElementById("btnCleanHud"),
    btnFullscreen: document.getElementById("btnFullscreen"),
    recOverlay: document.getElementById("recOverlay"),
    recOverlayText: document.getElementById("recOverlayText"),
    btnStopRecord: document.getElementById("btnStopRecord"),
    exportModal: document.getElementById("exportModal"),
    exportModalInfo: document.getElementById("exportModalInfo"),
    exportAudioPathHint: document.getElementById("exportAudioPathHint"),
    btnCopyAudioPath: document.getElementById("btnCopyAudioPath"),
    btnExportWithAudio: document.getElementById("btnExportWithAudio"),
    btnExportVideoOnly: document.getElementById("btnExportVideoOnly"),
    btnCloseExportModal: document.getElementById("btnCloseExportModal"),
    exportAudioInput: document.getElementById("exportAudioInput"),
    exportDoneModal: document.getElementById("exportDoneModal"),
    exportDoneInfo: document.getElementById("exportDoneInfo"),
    exportPreviewVideo: document.getElementById("exportPreviewVideo"),
    btnManualDownload: document.getElementById("btnManualDownload"),
    btnCloseDoneModal: document.getElementById("btnCloseDoneModal"),
    btnPlay: document.getElementById("btnPlay"),
    btnRestart: document.getElementById("btnRestart"),
    btnSkipIntro: document.getElementById("btnSkipIntro"),
    btnPrevLine: document.getElementById("btnPrevLine"),
    btnNextLine: document.getElementById("btnNextLine"),
    scrubWrap: document.getElementById("scrubWrap"),
    scrubTicks: document.getElementById("scrubTicks"),
    scrubFill: document.getElementById("scrubFill"),
    scrubThumb: document.getElementById("scrubThumb"),
    scrubHoverTime: document.getElementById("scrubHoverTime"),
    timeReadout: document.getElementById("timeReadout"),
    audioStatusBadge: document.getElementById("audioStatusBadge"),
    btnOffsetM5: document.getElementById("btnOffsetM5"),
    btnOffsetM1: document.getElementById("btnOffsetM1"),
    offsetReadout: document.getElementById("offsetReadout"),
    btnOffsetP1: document.getElementById("btnOffsetP1"),
    btnOffsetP5: document.getElementById("btnOffsetP5"),
    btnTapSync: document.getElementById("btnTapSync"),
    audioInput: document.getElementById("audioInput"),
    audioPlayer: document.getElementById("audioPlayer")
  };

  // ---------- Precompute Cumulative Typing Weights ----------
  TRACK.lines.forEach((line) => {
    const weights = [];
    let total = 0;
    for (let i = 0; i < line.text.length; i += 1) {
      const ch = line.text[i];
      let w = 1.0;
      if (ch === " ") w = 0.68;
      else if (",.;?!-".includes(ch)) w = 2.15;
      total += w;
      weights.push(total);
    }
    line._weights = weights;
    line._totalWeight = total || 1;
  });

  // ---------- Application State ----------
  const initialCut = TRACK.cuts[0]; // cut1: Viral+Populer 1:31
  const state = {
    isPlaying: false,
    activeCutId: initialCut.id,
    currentTime: initialCut.start,
    syncOffset: 0,
    playbackRate: 1.0,
    loopEnabled: false,
    themeMode: "auto",
    viewMode: "focus",
    aspectMode: "9:16",
    cam3dEnabled: true,
    glowMult: 1.35,
    showSyntax: true,
    decodeGlitch: true,
    hudHidden: false,
    hasLocalAudio: false,
    isFileProtocolAudio: false,
    usingExactM4a: false,
    activeAudioUrl: "",
    pendingPlayAfterLoad: false,
    pendingSeekAfterLoad: null,
    audioAnchorVal: -1,
    audioAnchorMs: 0,
    audioObjectUrl: null,
    activeIndex: -1,
    renderedFocusKey: null,
    renderedTypingSignature: "",
    pausedFullLookup: true,
    isScrubbing: false,
    lastFrameMs: performance.now(),
    hudHintTimer: null,
    audioCtx: null,
    mediaSource: null,
    analyser: null,
    recordAudioDest: null,
    freqData: null,
    isRecording: false,
    mediaRecorder: null,
    recordedChunks: [],
    exportCanvas: null,
    exportCtx: null,
    exportExt: "mp4",
    exportSavedLoop: false,
    lastExportUrl: null,
    recStartedAtMs: 0,
    exportTimerId: null,
    exportStopping: false,
    particles: [],
    cam: {
      rx: 0,
      ry: 0,
      rz: 0,
      tz: 0,
      px: 0,
      py: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      vrx: 0,
      vry: 0,
      vrz: 0,
      caretX: 70,
      lineFullW: 260,
      lastWordCount: 0,
      clock: 0,
      preset: CAM_PRESETS.panLeftRight
    },
    exportCam: {
      px: 0,
      vx: 0,
      initialized: false,
      lastIdx: -1
    },
    canvasPalette: {
      glow1: [0, 229, 255],
      glow2: [0, 168, 255],
      text: [125, 249, 255]
    },
    targetPalette: PALETTES.cyan
  };

  const focusNodes = {
    activeTextEl: null,
    activeGlitchEl: null,
    activeCaretEl: null,
    activeWrapEl: null
  };

  const scriptRowNodes = [];
  const lookupItemNodes = [];

  // ---------- Helpers ----------
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function formatTime(sec, includeCentis) {
    const s = Math.max(0, sec);
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    const base = String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
    if (!includeCentis) return base;
    const centis = Math.floor((s % 1) * 100);
    return base + "." + String(centis).padStart(2, "0");
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getActiveCut() {
    return TRACK.cuts.find((c) => c.id === state.activeCutId) || TRACK.cuts[0];
  }

  function getCutAudioUrl(cut) {
    return (cut && cut.audioUrl) || TRACK.exactAudioUrl || TRACK.defaultAudioUrl;
  }

  function getCutAudioLabel(cut) {
    return (cut && cut.audioFileName) || "audio_payung_sync.m4a";
  }

  function getCutMaxAudioDuration(cut) {
    return cut && cut.segments && cut.segments.length ? cut.end : TRACK.duration;
  }

  function cutAudioToTrackTime(cut, audioSec) {
    if (!cut || !cut.segments || !cut.segments.length) return audioSec;
    const segs = cut.segments;
    for (let i = 0; i < segs.length; i += 1) {
      const seg = segs[i];
      if (audioSec <= seg.outEnd || i === segs.length - 1) {
        return clamp(seg.srcStart + (audioSec - seg.outStart), 0, TRACK.duration);
      }
    }
    return audioSec;
  }

  function trackToCutAudioTime(cut, trackSec) {
    if (!cut || !cut.segments || !cut.segments.length) {
      return clamp(trackSec, 0, TRACK.duration);
    }
    const segs = cut.segments;
    for (let i = 0; i < segs.length; i += 1) {
      const seg = segs[i];
      if (trackSec <= seg.srcEnd + 0.001) {
        return clamp(seg.outStart + (trackSec - seg.srcStart), cut.start, cut.end);
      }
      if (i + 1 < segs.length && trackSec < segs[i + 1].srcStart) {
        return seg.outEnd;
      }
    }
    return cut.end;
  }

  function isLineInCut(line, cut) {
    if (!line || !cut) return false;
    if (cut.segments && cut.segments.length) {
      return (
        line.kind === "lyric" &&
        cut.segments.some((seg) => line.start >= seg.srcStart - 0.15 && line.start <= seg.srcEnd + 0.15)
      );
    }
    return line.start >= cut.start - 0.15 && line.start <= cut.end + 0.15;
  }

  function getNeighborIndices(idx, cut) {
    const lines = TRACK.lines;
    if (idx < 0 || idx >= lines.length) return { prevIdx: -1, nextIdx: -1 };
    if (cut && cut.segments && cut.segments.length) {
      let prevIdx = -1;
      for (let i = idx - 1; i >= 0; i -= 1) {
        if (isLineInCut(lines[i], cut)) {
          prevIdx = i;
          break;
        }
      }
      let nextIdx = -1;
      for (let i = idx + 1; i < lines.length; i += 1) {
        if (isLineInCut(lines[i], cut)) {
          nextIdx = i;
          break;
        }
      }
      return { prevIdx, nextIdx };
    }
    return {
      prevIdx: idx > 0 ? idx - 1 : -1,
      nextIdx: idx + 1 < lines.length ? idx + 1 : -1
    };
  }

  function getSmoothAudioTime() {
    const raw = dom.audioPlayer.currentTime;
    const now = performance.now();
    const maxDur = getCutMaxAudioDuration(getActiveCut());
    if (dom.audioPlayer.paused || dom.audioPlayer.ended || dom.audioPlayer.seeking) {
      state.audioAnchorVal = raw;
      state.audioAnchorMs = now;
      return raw;
    }
    if (state.audioAnchorMs <= 0 || Math.abs(raw - state.audioAnchorVal) > 0.0005) {
      state.audioAnchorVal = raw;
      state.audioAnchorMs = now;
      return raw;
    }
    const elapsed = clamp((now - state.audioAnchorMs) * 0.001 * state.playbackRate, 0, 0.28);
    return clamp(state.audioAnchorVal + elapsed, 0, maxDur);
  }

  function getEffectiveAudioTime() {
    const cut = getActiveCut();
    const maxDur = getCutMaxAudioDuration(cut);
    const useAudioClock = state.hasLocalAudio && dom.audioPlayer.readyState >= 1 && !dom.audioPlayer.paused;
    const base = useAudioClock ? getSmoothAudioTime() : state.currentTime;
    return clamp(base + state.syncOffset, 0, maxDur);
  }

  function getEffectiveTime() {
    const cut = getActiveCut();
    return cutAudioToTrackTime(cut, getEffectiveAudioTime());
  }

  function resolveActiveIndex(t) {
    const lines = TRACK.lines;
    const cut = getActiveCut();

    if (cut.segments && cut.segments.length) {
      const firstInCut = lines.findIndex((l) => isLineInCut(l, cut));
      if (firstInCut >= 0 && t < lines[firstInCut].start) {
        return firstInCut;
      }
      for (let i = lines.length - 1; i >= 0; i -= 1) {
        if (isLineInCut(lines[i], cut) && t >= lines[i].start) {
          return i;
        }
      }
      return firstInCut;
    }

    // During cut lead-in before its first line starts, preview the cut's opening line cleanly
    if (cut.id !== "full" && t >= cut.start - 0.1) {
      const firstInCut = lines.findIndex((l) => l.start >= cut.start - 0.15);
      if (firstInCut >= 0 && t < lines[firstInCut].start) {
        return firstInCut;
      }
    }

    for (let i = lines.length - 1; i >= 0; i -= 1) {
      if (t >= lines[i].start) {
        return i;
      }
    }
    return -1;
  }

  function computeCharCount(line, elapsed, absoluteTime) {
    if (!line || !line.text) return 0;

    if (line.cues && line.cues.length >= 2 && typeof absoluteTime === "number") {
      const cues = line.cues;
      if (absoluteTime < cues[0][0]) return 0;
      const last = cues[cues.length - 1];
      if (absoluteTime >= last[0]) return clamp(last[1], 0, line.text.length);

      for (let i = 0; i < cues.length - 1; i += 1) {
        const t0 = cues[i][0];
        const c0 = cues[i][1];
        const t1 = cues[i + 1][0];
        const c1 = cues[i + 1][1];
        if (absoluteTime >= t0 && absoluteTime <= t1) {
          if (c1 <= c0) return clamp(c0, 0, line.text.length);
          const frac = clamp((absoluteTime - t0) / Math.max(0.05, t1 - t0), 0, 1);
          return clamp(Math.floor(c0 + frac * (c1 - c0)) + (frac > 0.02 ? 1 : 0), c0, c1);
        }
      }
    }

    if (elapsed <= 0) return 0;
    const dur = Math.max(0.25, line.typeDur || 2.0);
    const raw = clamp(elapsed / dur, 0, 1);
    if (raw >= 1) return line.text.length;

    const targetWeight = raw * line._totalWeight;
    const weights = line._weights;
    let count = 0;
    for (let i = 0; i < weights.length; i += 1) {
      if (weights[i] <= targetWeight) {
        count = i + 1;
      } else {
        break;
      }
    }
    return clamp(count, 1, line.text.length);
  }

  // ---------- Theme & Palette Application ----------
  function applyPalette(palette) {
    if (!palette) return;
    const root = document.documentElement;
    root.style.setProperty("--neon-text", palette.text);
    root.style.setProperty("--neon-glow1", palette.glow1);
    root.style.setProperty("--neon-glow2", palette.glow2);
    root.style.setProperty("--neon-glow3", palette.glow3);
    root.style.setProperty("--neon-dim", palette.dim);
    root.style.setProperty("--neon-accent", palette.accent);
    root.style.setProperty("--neon-cursor", palette.cursor);
    root.style.setProperty("--neon-syntax", palette.syntax);
    state.targetPalette = palette;
  }

  function resolveActivePalette(idx) {
    if (state.themeMode !== "auto" && PALETTES[state.themeMode]) {
      return PALETTES[state.themeMode];
    }
    if (idx >= 0 && TRACK.lines[idx]) {
      return PALETTES[TRACK.lines[idx].mood] || PALETTES.cyan;
    }
    return PALETTES.cyan;
  }

  // ---------- Critically Damped 2nd-Order Spring 3D Camera (Viewport-Safe, Silky Smooth) ----------
  function stepSpring(pos, vel, target, omega, dt) {
    const f = 1 + 2 * dt * omega;
    const oo = omega * omega;
    const hoo = dt * oo;
    const hhoo = dt * hoo;
    const detInv = 1 / (f + hhoo);
    return [
      (f * pos + dt * vel + hhoo * target) * detInv,
      (vel + hoo * (target - pos)) * detInv
    ];
  }

  function triggerCameraWhip(line) {
    const preset = (line && CAM_PRESETS[line.cam]) || CAM_PRESETS.panLeftRight;
    const c = state.cam;
    c.preset = preset;
    const isP = state.aspectMode === "9:16";
    const mul = isP ? 0.8 : 1.0;
    c.vx = clamp(c.vx + (preset.entryVx || 0) * mul, -360, 360);
    c.vy = clamp(c.vy + (preset.entryVy || 0) * mul, -360, 360);
    c.vz = clamp(c.vz + (preset.entryVz || -115) * mul, -300, 300);
    if (preset.isMacroOut) {
      c.tz = Math.max(c.tz, isP ? 140 : 185);
    }
    if (dom.vfRecBadge && state.cam3dEnabled) {
      const labelSpan = dom.vfRecBadge.querySelector("span:last-child");
      if (labelSpan) {
        labelSpan.textContent = "REC • " + state.aspectMode.toUpperCase() + " • " + preset.label;
      }
    }
  }

  function updateCamera3D(t, dtSec) {
    if (!state.cam3dEnabled || state.viewMode !== "focus") {
      dom.cam3dRig.style.transform = "none";
      return;
    }

    const c = state.cam;
    const dt = clamp(dtSec, 0.001, 0.05);
    c.clock += dt * (state.isPlaying ? 1.0 : 0.4);
    const flowT = state.isRecording ? t : c.clock;

    const activeLine = state.activeIndex >= 0 ? TRACK.lines[state.activeIndex] : null;
    const neighbors = state.activeIndex >= 0 ? getNeighborIndices(state.activeIndex, getActiveCut()) : { prevIdx: -1, nextIdx: -1 };
    const nextLine = neighbors.nextIdx >= 0 ? TRACK.lines[neighbors.nextIdx] : null;
    const lineEnd = activeLine ? activeLine.end || (nextLine ? nextLine.start : activeLine.start + 4.0) : 4.0;

    const p = c.preset || CAM_PRESETS.panLeftRight;
    const isP = state.aspectMode === "9:16";
    const vpRect = dom.lyricViewport ? dom.lyricViewport.getBoundingClientRect() : null;
    const stageW = vpRect && vpRect.width > 120 ? vpRect.width : 360;
    const lead = isP ? Math.round(stageW * 0.1) : 68;
    const zMul = isP ? 0.78 : 1.0;

    const safeW = stageW * 0.86;
    const fitScale = safeW / Math.max(120, c.lineFullW);
    const fitTz = clamp(720 * (1 - 1 / clamp(fitScale, 0.45, 1.35)), -680, 145);

    let typeProg = 0;
    let revealEase = 0;
    let aimTx;
    let aimTz;
    let aimRx;
    let aimRy;
    let aimRz;

    if (activeLine && !state.pausedFullLookup) {
      if (t < activeLine.start) {
        typeProg = 0;
      } else if (activeLine.cues && activeLine.cues.length >= 2) {
        const typedNow = computeCharCount(activeLine, t - activeLine.start, t);
        typeProg = clamp(typedNow / Math.max(1, activeLine.text.length), 0, 1);
      } else {
        typeProg = clamp((t - activeLine.start) / Math.max(0.4, activeLine.typeDur || 2.0), 0, 1);
      }

      let typeEndT = activeLine.start + (activeLine.typeDur || 2.0);
      if (activeLine.cues && activeLine.cues.length >= 2) {
        typeEndT = activeLine.cues[activeLine.cues.length - 1][0];
      }
      const holdSpan = Math.max(0.45, lineEnd - typeEndT);
      const holdProg = t > typeEndT ? clamp((t - typeEndT) / holdSpan, 0, 1) : 0;
      revealEase = holdProg * holdProg * (3 - 2 * holdProg);

      const typingTx = -(c.caretX - lead);
      const revealTx = -(c.lineFullW * 0.5);
      aimTx = lerp(typingTx, revealTx, revealEase);

      const typeEase = 1 - Math.pow(1 - clamp(typeProg, 0, 1), 1.35);
      let typingZoom;
      if (p.isMacroOut) {
        typingZoom = lerp(p.zoomStart * zMul, Math.min(p.zoomPeak * zMul, fitTz + 140), typeEase);
      } else {
        typingZoom = lerp(Math.min(p.zoomStart * zMul, fitTz + 65), Math.min(p.zoomPeak * zMul, fitTz + 185), typeEase);
      }
      aimTz = clamp(lerp(typingZoom, Math.min(p.zoomReveal * zMul, fitTz), revealEase), -680, 225);

      aimRx = lerp(p.rxStart, p.rxEnd, clamp(typeEase * 0.8 + revealEase * 0.2, 0, 1));
      aimRy = lerp(p.ryStart, p.ryEnd, typeEase) + clamp(c.vx * 0.04, -12, 12);
      aimRz = lerp(p.rzStart, p.rzEnd, revealEase) + clamp(c.vx * 0.008 - c.vy * 0.006, -4, 4);
    } else if (activeLine) {
      aimTx = -(c.lineFullW * 0.5);
      aimTz = Math.min(-10, fitTz);
      aimRx = 0;
      aimRy = 0;
      aimRz = 0;
    } else {
      aimTx = -(c.lineFullW * 0.5) + (state.isPlaying ? 0 : Math.sin(flowT * 0.65) * 14);
      aimTz = Math.min(10, fitTz);
      aimRx = 0;
      aimRy = 0;
      aimRz = 0;
    }

    const aimTy = 0;
    const omegaX = 5.2;
    const omegaY = 4.2;
    const omegaZ = 3.5;
    const omegaRot = 3.8;
    [c.px, c.vx] = stepSpring(c.px, c.vx, aimTx, omegaX, dt);
    [c.py, c.vy] = stepSpring(c.py, c.vy, aimTy, omegaY, dt);
    [c.tz, c.vz] = stepSpring(c.tz, c.vz, aimTz, omegaZ, dt);
    [c.rx, c.vrx] = stepSpring(c.rx, c.vrx, aimRx, omegaRot, dt);
    [c.ry, c.vry] = stepSpring(c.ry, c.vry, aimRy, omegaRot, dt);
    [c.rz, c.vrz] = stepSpring(c.rz, c.vrz, aimRz, omegaRot, dt);

    dom.cam3dRig.style.transform =
      "translate3d(0px, 0px, " +
      c.tz.toFixed(1) +
      "px) rotateX(" +
      c.rx.toFixed(2) +
      "deg) rotateY(" +
      c.ry.toFixed(2) +
      "deg) rotateZ(" +
      c.rz.toFixed(2) +
      "deg) translate3d(" +
      c.px.toFixed(2) +
      "px, " +
      c.py.toFixed(2) +
      "px, 0px)";
  }

  // ---------- Build Static DOM Structures ----------
  function buildScrubTicks() {
    dom.scrubTicks.innerHTML = "";
    const cut = getActiveCut();
    const span = Math.max(1, cut.end - cut.start);
    TRACK.sections.forEach((sec) => {
      let mappedTime;
      if (cut.segments && cut.segments.length) {
        const inSeg = cut.segments.some((seg) => sec.time >= seg.srcStart - 0.2 && sec.time <= seg.srcEnd + 0.2);
        if (!inSeg) return;
        mappedTime = trackToCutAudioTime(cut, sec.time);
      } else {
        if (sec.time < cut.start || sec.time > cut.end) return;
        mappedTime = sec.time;
      }
      const tick = document.createElement("span");
      tick.className = "scrub-tick";
      const pct = ((mappedTime - cut.start) / span) * 100;
      const pal = PALETTES[sec.mood] || PALETTES.cyan;
      tick.style.left = pct.toFixed(2) + "%";
      tick.style.background = pal.accent;
      tick.title = sec.label + " (" + formatTime(mappedTime - cut.start, false) + ")";
      dom.scrubTicks.appendChild(tick);
    });
  }

  function buildSectionChips() {
    dom.sectionChips.innerHTML = "";
    TRACK.sections.forEach((sec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "section-chip";
      btn.textContent = sec.label;
      btn.title = sec.id + " • " + formatTime(sec.time, false);
      btn.addEventListener("click", () => {
        const idx = TRACK.lines.findIndex((l) => l.start >= sec.time - 0.05);
        if (idx >= 0) jumpToLine(idx, true);
      });
      dom.sectionChips.appendChild(btn);
    });
  }

  function buildScriptView() {
    dom.scriptView.innerHTML = "";
    scriptRowNodes.length = 0;

    TRACK.lines.forEach((line, idx) => {
      const row = document.createElement("div");
      row.className = "script-row future" + (line.kind === "code" ? " is-code-line" : "");
      row.dataset.index = String(idx);

      const tsSpan = document.createElement("span");
      tsSpan.className = "row-ts";
      tsSpan.textContent = "[" + formatTime(line.start, false) + "]";

      const numSpan = document.createElement("span");
      numSpan.className = "line-num";
      numSpan.textContent = line.lineNum;

      const prefixSpan = document.createElement("span");
      prefixSpan.className = "code-prefix";
      prefixSpan.textContent = line.prefix || "";

      const textSpan = document.createElement("span");
      textSpan.className = "lyric-text";
      textSpan.textContent = line.text;

      const glitchSpan = document.createElement("span");
      glitchSpan.className = "glitch-char";

      const caretSpan = document.createElement("span");
      caretSpan.className = "caret";
      caretSpan.hidden = true;

      const suffixSpan = document.createElement("span");
      suffixSpan.className = "code-suffix";
      suffixSpan.textContent = line.suffix || "";

      row.appendChild(tsSpan);
      row.appendChild(numSpan);
      if (line.prefix) row.appendChild(prefixSpan);
      row.appendChild(textSpan);
      row.appendChild(glitchSpan);
      row.appendChild(caretSpan);
      if (line.suffix) row.appendChild(suffixSpan);

      if (line.echo) {
        const echoSpan = document.createElement("span");
        echoSpan.className = "lyric-echo";
        echoSpan.textContent = line.echo;
        row.appendChild(echoSpan);
      }

      row.addEventListener("click", () => jumpToLine(idx, true));
      dom.scriptView.appendChild(row);

      scriptRowNodes.push({
        row,
        textSpan,
        glitchSpan,
        caretSpan
      });
    });
  }

  function buildLookupList(filterQuery) {
    const q = (filterQuery || "").trim().toLowerCase();
    dom.lookupList.innerHTML = "";
    lookupItemNodes.length = 0;

    TRACK.lines.forEach((line, idx) => {
      if (line.kind !== "lyric" && !q) return;
      const haystack = (line.text + " " + line.section + " " + (line.echo || "")).toLowerCase();
      if (q && !haystack.includes(q)) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lookup-item" + (idx === state.activeIndex ? " active" : "");
      btn.dataset.index = String(idx);

      const meta = document.createElement("div");
      meta.className = "lookup-item-meta";
      meta.innerHTML =
        "<span>#" +
        escapeHtml(line.lineNum) +
        " • " +
        escapeHtml(line.section) +
        "</span><span>" +
        formatTime(line.start, true) +
        "</span>";

      const txt = document.createElement("div");
      txt.className = "lookup-item-text";
      txt.textContent = line.text;

      btn.appendChild(meta);
      btn.appendChild(txt);
      btn.addEventListener("click", () => jumpToLine(idx, true));

      dom.lookupList.appendChild(btn);
      lookupItemNodes.push({ idx, el: btn });
    });
  }

  // ---------- Focus View Rendering ----------
  function renderFocusSlotStructure(idx) {
    const lines = TRACK.lines;
    const neighbors = idx >= 0 ? getNeighborIndices(idx, getActiveCut()) : { prevIdx: -1, nextIdx: lines.length > 0 ? 0 : -1 };
    const prevIdx = neighbors.prevIdx;
    const nextIdx = neighbors.nextIdx;

    if (prevIdx >= 0) {
      const prevLine = lines[prevIdx];
      dom.focusPrevSlot.innerHTML =
        '<div class="lyric-line">' +
        '<div class="lyric-row-main">' +
        '<span class="line-num">' + escapeHtml(prevLine.lineNum) + "</span>" +
        (prevLine.prefix ? '<span class="code-prefix">' + escapeHtml(prevLine.prefix) + "</span>" : "") +
        '<span class="lyric-text">' + escapeHtml(prevLine.text) + "</span>" +
        (prevLine.suffix ? '<span class="code-suffix">' + escapeHtml(prevLine.suffix) + "</span>" : "") +
        "</div></div>";
      dom.focusPrevSlot.onclick = () => jumpToLine(prevIdx, true);
      dom.focusPrevSlot.style.visibility = "visible";
    } else {
      dom.focusPrevSlot.innerHTML =
        '<div class="lyric-line"><div class="lyric-row-main"><span class="line-num">--</span>' +
        '<span class="lyric-text">// Spotify Track: 0urpBLpcm6DOGzs86rcKd8</span></div></div>';
      dom.focusPrevSlot.onclick = null;
      dom.focusPrevSlot.style.visibility = "visible";
    }

    dom.focusActiveSlot.innerHTML = "";
    const activeWrap = document.createElement("div");
    activeWrap.className = "lyric-line active lookup-flash";

    const rowMain = document.createElement("div");
    rowMain.className = "lyric-row-main";

    if (idx >= 0) {
      const cur = lines[idx];
      if (cur.kind === "code") activeWrap.classList.add("is-code-line");

      const numSpan = document.createElement("span");
      numSpan.className = "line-num";
      numSpan.textContent = cur.lineNum;
      rowMain.appendChild(numSpan);

      if (cur.prefix) {
        const pre = document.createElement("span");
        pre.className = "code-prefix";
        pre.textContent = cur.prefix;
        rowMain.appendChild(pre);
      }

      const txt = document.createElement("span");
      txt.className = "lyric-text";
      rowMain.appendChild(txt);

      const glitch = document.createElement("span");
      glitch.className = "glitch-char";
      rowMain.appendChild(glitch);

      const caret = document.createElement("span");
      caret.className = "caret";
      rowMain.appendChild(caret);

      if (cur.suffix) {
        const suf = document.createElement("span");
        suf.className = "code-suffix";
        suf.textContent = cur.suffix;
        rowMain.appendChild(suf);
      }

      activeWrap.appendChild(rowMain);

      if (cur.echo) {
        const echoDiv = document.createElement("div");
        echoDiv.className = "lyric-echo";
        echoDiv.textContent = cur.echo;
        activeWrap.appendChild(echoDiv);
      }

      focusNodes.activeTextEl = txt;
      focusNodes.activeGlitchEl = glitch;
      focusNodes.activeCaretEl = caret;
      focusNodes.activeWrapEl = activeWrap;
    } else {
      activeWrap.classList.add("is-code-line");
      rowMain.innerHTML =
        '<span class="line-num">00</span>' +
        '<span class="lyric-text">// Ready: "Untuk Perempuan Yang Sedang Di Pelukan"</span>' +
        '<span class="caret"></span>';
      activeWrap.appendChild(rowMain);
      focusNodes.activeTextEl = rowMain.querySelector(".lyric-text");
      focusNodes.activeGlitchEl = null;
      focusNodes.activeCaretEl = rowMain.querySelector(".caret");
      focusNodes.activeWrapEl = activeWrap;
    }

    dom.focusActiveSlot.appendChild(activeWrap);

    if (nextIdx >= 0 && nextIdx < lines.length && nextIdx !== idx) {
      const nextLine = lines[nextIdx];
      dom.focusNextSlot.innerHTML =
        '<div class="lyric-line">' +
        '<div class="lyric-row-main">' +
        '<span class="line-num">' + escapeHtml(nextLine.lineNum) + "</span>" +
        (nextLine.prefix ? '<span class="code-prefix">' + escapeHtml(nextLine.prefix) + "</span>" : "") +
        '<span class="lyric-text">' + escapeHtml(nextLine.text) + "</span>" +
        (nextLine.suffix ? '<span class="code-suffix">' + escapeHtml(nextLine.suffix) + "</span>" : "") +
        "</div></div>";
      dom.focusNextSlot.onclick = () => jumpToLine(nextIdx, true);
      dom.focusNextSlot.style.visibility = "visible";
    } else {
      dom.focusNextSlot.innerHTML = "";
      dom.focusNextSlot.onclick = null;
      dom.focusNextSlot.style.visibility = "hidden";
    }

    state.renderedFocusKey = String(idx);
    state.renderedTypingSignature = "";
    state.cam.lastWordCount = 0;
    if (focusNodes.activeCaretEl && dom.focusActiveSlot.offsetWidth > 0) {
      state.cam.caretX = focusNodes.activeCaretEl.offsetLeft + (focusNodes.activeCaretEl.offsetWidth || 10) * 0.5;
      state.cam.lineFullW = Math.max(state.cam.caretX + 18, dom.focusActiveSlot.offsetWidth);
    } else {
      state.cam.caretX = 70;
      state.cam.lineFullW = 260;
    }
  }

  function triggerLookupFlash() {
    if (focusNodes.activeWrapEl) {
      focusNodes.activeWrapEl.classList.remove("lookup-flash");
      void focusNodes.activeWrapEl.offsetWidth;
      focusNodes.activeWrapEl.classList.add("lookup-flash");
    }
    if (state.activeIndex >= 0 && scriptRowNodes[state.activeIndex]) {
      const row = scriptRowNodes[state.activeIndex].row;
      row.classList.remove("lookup-flash");
      void row.offsetWidth;
      row.classList.add("lookup-flash");
    }
    if (state.activeIndex >= 0 && TRACK.lines[state.activeIndex]) {
      triggerCameraWhip(TRACK.lines[state.activeIndex]);
    }
  }

  function syncActiveIndexEffects(newIdx, forceFlash) {
    const oldIdx = state.activeIndex;
    state.activeIndex = newIdx;

    const palette = resolveActivePalette(newIdx);
    applyPalette(palette);

    const activeLine = newIdx >= 0 ? TRACK.lines[newIdx] : null;
    if (dom.sectionBadge) {
      dom.sectionBadge.textContent = "[" + (activeLine ? activeLine.section : "READY") + "]";
    }

    if (oldIdx !== newIdx || state.renderedFocusKey !== String(newIdx)) {
      renderFocusSlotStructure(newIdx);
      if (activeLine) triggerCameraWhip(activeLine);
    } else if (forceFlash) {
      triggerLookupFlash();
    }

    scriptRowNodes.forEach((item, i) => {
      item.row.classList.remove("active", "past", "future");
      if (i === newIdx) {
        item.row.classList.add("active");
        item.caretSpan.hidden = false;
        if (state.viewMode !== "focus") {
          item.row.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      } else if (i < newIdx) {
        item.row.classList.add("past");
        item.textSpan.textContent = TRACK.lines[i].text;
        item.glitchSpan.textContent = "";
        item.caretSpan.hidden = true;
      } else {
        item.row.classList.add("future");
        item.textSpan.textContent = TRACK.lines[i].text;
        item.glitchSpan.textContent = "";
        item.caretSpan.hidden = true;
      }
    });

    lookupItemNodes.forEach((entry) => {
      const isMatch = entry.idx === newIdx;
      entry.el.classList.toggle("active", isMatch);
      if (isMatch && !dom.lookupPanel.hidden) {
        entry.el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });
  }

  function updateTypingDisplay(t) {
    const idx = state.activeIndex;
    if (idx < 0 || !TRACK.lines[idx]) return;

    const line = TRACK.lines[idx];
    let count;
    if (state.pausedFullLookup) {
      count = line.text.length;
    } else if (t < line.start) {
      count = 0;
    } else {
      count = computeCharCount(line, t - line.start, t);
    }

    let glitchChar = "";
    if (!state.pausedFullLookup && state.decodeGlitch && count > 0 && count < line.text.length) {
      const gIdx = Math.floor(t * 22 + count) % GLITCH_CHARS.length;
      glitchChar = GLITCH_CHARS[Math.abs(gIdx)];
    }

    const sig = idx + ":" + count + ":" + glitchChar;
    if (sig === state.renderedTypingSignature) return;
    state.renderedTypingSignature = sig;

    const revealed = line.text.slice(0, count);

    if (focusNodes.activeTextEl) {
      focusNodes.activeTextEl.textContent = revealed;
    }
    if (focusNodes.activeGlitchEl) {
      focusNodes.activeGlitchEl.textContent = glitchChar;
    }
    if (scriptRowNodes[idx]) {
      scriptRowNodes[idx].textSpan.textContent = revealed;
      scriptRowNodes[idx].glitchSpan.textContent = glitchChar;
    }

    const trimmed = revealed.trim();
    const wordCount = trimmed ? trimmed.split(/\s+/).length : 0;
    if (!state.pausedFullLookup && wordCount > state.cam.lastWordCount) {
      const shot = state.cam.preset || CAM_PRESETS.panLeftRight;
      state.cam.vz = clamp(state.cam.vz + (shot.wordPunchZ || 55), -220, 220);
      state.cam.lastWordCount = wordCount;
    }

    if (focusNodes.activeCaretEl && dom.focusActiveSlot && dom.focusActiveSlot.offsetWidth > 0) {
      state.cam.caretX = focusNodes.activeCaretEl.offsetLeft + (focusNodes.activeCaretEl.offsetWidth || 10) * 0.5;
      state.cam.lineFullW = Math.max(state.cam.caretX + 16, dom.focusActiveSlot.offsetWidth);
    }
  }

  // ---------- Playback, Cuts & Navigation ----------
  function setPlayState(playing) {
    state.isPlaying = playing;
    state.audioAnchorVal = -1;
    state.audioAnchorMs = 0;
    if (playing) {
      state.pausedFullLookup = false;
      state.lastFrameMs = performance.now();

      const cut = getActiveCut();
      const curEff = getEffectiveAudioTime();
      if (!state.isRecording && (curEff >= cut.end - 0.05 || curEff < cut.start - 0.1)) {
        seekEffectiveTime(cut.start);
      }

      if (state.hasLocalAudio) {
        if (!state.isFileProtocolAudio) {
          initAudioAnalyser();
          if (state.audioCtx && state.audioCtx.state === "suspended") {
            state.audioCtx.resume().catch(() => {});
          }
        }
        if (dom.audioPlayer.readyState >= 1 && Math.abs(dom.audioPlayer.currentTime - state.currentTime) > 0.04) {
          try {
            dom.audioPlayer.currentTime = state.currentTime;
          } catch (_) {}
        }
        dom.audioPlayer.playbackRate = state.playbackRate;
        dom.audioPlayer.play().catch(() => {});
      }
    } else if (state.hasLocalAudio) {
      dom.audioPlayer.pause();
    }
    dom.btnPlay.textContent = playing ? "❚❚ Pause" : "▶ Play";
    dom.btnPlay.classList.toggle("active", playing);
  }

  function seekEffectiveTime(targetTime) {
    const cut = getActiveCut();
    const maxDur = getCutMaxAudioDuration(cut);
    const clamped = clamp(targetTime, 0, maxDur);
    state.audioAnchorVal = -1;
    state.audioAnchorMs = 0;
    if (state.hasLocalAudio) {
      const audioTarget = clamp(clamped - state.syncOffset, 0, maxDur);
      try {
        if (dom.audioPlayer.readyState >= 1) {
          dom.audioPlayer.currentTime = audioTarget;
        }
      } catch (_) {}
      state.currentTime = audioTarget;
    } else {
      state.currentTime = clamp(clamped - state.syncOffset, 0, maxDur);
    }
    state.renderedTypingSignature = "";
    renderFrameState(true);
  }

  function loadBuiltInAudioForCut(cut, targetEffectiveSec, autoPlay) {
    const primaryUrl = getCutAudioUrl(cut);
    if (!primaryUrl) return;
    const maxDur = getCutMaxAudioDuration(cut);
    const desiredEff = typeof targetEffectiveSec === "number" ? targetEffectiveSec : cut.start;
    const rawSeek = clamp(desiredEff - state.syncOffset, 0, maxDur);

    if (state.isPlaying) {
      setPlayState(false);
    }
    state.usingExactM4a = primaryUrl.endsWith(".m4a");
    state.isFileProtocolAudio = true;
    state.hasLocalAudio = true;
    state.activeAudioUrl = primaryUrl;
    state.currentTime = rawSeek;
    state.pendingSeekAfterLoad = rawSeek;
    state.pendingPlayAfterLoad = Boolean(autoPlay);
    state.audioAnchorVal = -1;
    state.audioAnchorMs = 0;

    dom.audioStatusBadge.textContent = "Audio: Memuat " + getCutAudioLabel(cut) + "...";
    dom.audioPlayer.src = primaryUrl;
    dom.audioPlayer.load();
  }

  function selectCut(cutId, autoPlay) {
    const found = TRACK.cuts.find((c) => c.id === cutId);
    if (!found) return;
    state.activeCutId = found.id;
    document.querySelectorAll("[data-cut]").forEach((b) => {
      b.classList.toggle("active", b.dataset.cut === found.id);
    });
    buildScrubTicks();
    state.pausedFullLookup = !autoPlay;

    const targetUrl = getCutAudioUrl(found);
    if (state.isFileProtocolAudio && !state.mediaSource) {
      if (targetUrl !== state.activeAudioUrl) {
        loadBuiltInAudioForCut(found, found.start, autoPlay);
        renderFrameState(true);
        return;
      }
    } else if (!state.isFileProtocolAudio && dom.audioPlayer.readyState >= 1) {
      const dur = dom.audioPlayer.duration || 0;
      const needsJoined = Boolean(found.segments && found.segments.length);
      if (needsJoined && dur > 150) {
        dom.audioStatusBadge.textContent = "Pilih audio_payung_viral_populer.m4a via Audio File utk cut gabungan!";
      } else if (!needsJoined && dur > 0 && dur < 150) {
        dom.audioStatusBadge.textContent = "Pilih audio_payung_sync.m4a via Audio File utk cut ini!";
      }
    }

    seekEffectiveTime(found.start);
    if (autoPlay) {
      setPlayState(true);
    }
  }

  function jumpToLine(idx, autoPlay) {
    const safeIdx = clamp(idx, 0, TRACK.lines.length - 1);
    const line = TRACK.lines[safeIdx];
    let cut = getActiveCut();
    let switchedCut = false;
    if (cut.segments && cut.segments.length && !isLineInCut(line, cut)) {
      selectCut("full", false);
      cut = getActiveCut();
      switchedCut = true;
    }
    const targetAudio = trackToCutAudioTime(cut, line.start + 0.03);
    const rawSeek = clamp(targetAudio - state.syncOffset, 0, getCutMaxAudioDuration(cut));

    if (switchedCut && state.isFileProtocolAudio && !state.mediaSource) {
      state.pausedFullLookup = !autoPlay;
      state.currentTime = rawSeek;
      state.pendingSeekAfterLoad = rawSeek;
      state.pendingPlayAfterLoad = Boolean(autoPlay);
      renderFrameState(true);
      triggerLookupFlash();
      return;
    }

    if (autoPlay) {
      state.pausedFullLookup = false;
      seekEffectiveTime(targetAudio);
      setPlayState(true);
    } else {
      state.pausedFullLookup = true;
      seekEffectiveTime(targetAudio);
    }
    triggerLookupFlash();
  }

  function applySyncOffsetValue(nextVal) {
    state.syncOffset = clamp(Math.round(nextVal * 10) / 10, -15, 15);
    const sign = state.syncOffset > 0 ? "+" : "";
    dom.offsetReadout.textContent = sign + state.syncOffset.toFixed(1) + "s";
    try {
      localStorage.setItem("liveLyric_syncOffset_v8", String(state.syncOffset));
    } catch (_) {}
    state.renderedTypingSignature = "";
    renderFrameState(false);
  }

  function adjustSyncOffset(delta) {
    applySyncOffsetValue(state.syncOffset + delta);
  }

  function tapSyncToVocal() {
    const cut = getActiveCut();
    const useAudioClock = state.hasLocalAudio && dom.audioPlayer.readyState >= 1 && !dom.audioPlayer.paused;
    const rawAudioNow = useAudioClock ? dom.audioPlayer.currentTime : state.currentTime;
    const rawTrackNow = cutAudioToTrackTime(cut, rawAudioNow);
    const effTrackNow = cutAudioToTrackTime(cut, clamp(rawAudioNow + state.syncOffset, 0, getCutMaxAudioDuration(cut)));
    let idx = resolveActiveIndex(effTrackNow);
    if (idx < 0 || TRACK.lines[idx].kind !== "lyric") {
      const firstLyric = TRACK.lines.findIndex((l) => l.kind === "lyric" && isLineInCut(l, cut));
      idx = firstLyric >= 0 ? firstLyric : Math.max(0, state.activeIndex);
    }
    const cur = TRACK.lines[idx];
    const neighbors = getNeighborIndices(idx, cut);
    const nxt = neighbors.nextIdx >= 0 ? TRACK.lines[neighbors.nextIdx] : null;
    let targetLine = cur;
    if (
      cur &&
      nxt &&
      nxt.kind === "lyric" &&
      effTrackNow - cur.start > 1.8 &&
      Math.abs(nxt.start - rawTrackNow) < Math.abs(cur.start - rawTrackNow) + 1.0
    ) {
      targetLine = nxt;
    }
    if (!targetLine) return;
    const targetAudioSec = trackToCutAudioTime(cut, targetLine.start);
    applySyncOffsetValue(targetAudioSec - rawAudioNow);
    const sign = state.syncOffset > 0 ? "+" : "";
    dom.audioStatusBadge.textContent =
      "Synced #" + targetLine.lineNum + " (" + sign + state.syncOffset.toFixed(1) + "s tersimpan)";
  }

  // ---------- Web Audio API Setup (only for user-selected blob files) ----------
  function initAudioAnalyser() {
    if (state.analyser || state.isFileProtocolAudio || !dom.audioPlayer.src) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!state.audioCtx) state.audioCtx = new AudioCtx();
      if (!state.mediaSource) {
        state.mediaSource = state.audioCtx.createMediaElementSource(dom.audioPlayer);
      }
      state.analyser = state.audioCtx.createAnalyser();
      state.analyser.fftSize = 128;
      state.recordAudioDest = state.audioCtx.createMediaStreamDestination();
      state.mediaSource.connect(state.analyser);
      state.mediaSource.connect(state.recordAudioDest);
      state.analyser.connect(state.audioCtx.destination);
      state.freqData = new Uint8Array(state.analyser.frequencyBinCount);
    } catch (_) {
      state.analyser = null;
    }
  }

  function loadDefaultUploadedAudio() {
    dom.audioPlayer.addEventListener("loadedmetadata", () => {
      if (!state.isFileProtocolAudio) return;
      const cut = getActiveCut();
      const maxDur = getCutMaxAudioDuration(cut);
      const target =
        typeof state.pendingSeekAfterLoad === "number"
          ? clamp(state.pendingSeekAfterLoad, 0, maxDur)
          : clamp(state.currentTime || (cut.start - state.syncOffset), 0, maxDur);
      state.pendingSeekAfterLoad = null;
      try {
        dom.audioPlayer.currentTime = target;
      } catch (_) {}
      state.currentTime = target;
      dom.audioStatusBadge.textContent = state.usingExactM4a
        ? "Audio: " + getCutAudioLabel(cut) + " (Exact Sync ✓)"
        : "Audio VBR MP3 (Klik 2x PERBAIKI_SYNC_AUDIO.bat utk 100% Pas)";
      renderFrameState(false);
      if (state.pendingPlayAfterLoad) {
        state.pendingPlayAfterLoad = false;
        setPlayState(true);
      }
    });

    dom.audioPlayer.addEventListener("error", () => {
      if (!state.isFileProtocolAudio) return;
      const cut = getActiveCut();
      if (state.activeAudioUrl && TRACK.exactAudioUrl && state.activeAudioUrl !== TRACK.exactAudioUrl && !cut.segments) {
        state.activeAudioUrl = TRACK.exactAudioUrl;
        state.usingExactM4a = true;
        dom.audioPlayer.src = TRACK.exactAudioUrl;
        return;
      }
      if (state.usingExactM4a && TRACK.defaultAudioUrl && TRACK.defaultAudioUrl !== TRACK.exactAudioUrl && !cut.segments) {
        state.usingExactM4a = false;
        state.activeAudioUrl = TRACK.defaultAudioUrl;
        dom.audioPlayer.src = TRACK.defaultAudioUrl;
        dom.audioStatusBadge.textContent = "Audio VBR MP3 (Klik 2x PERBAIKI_SYNC_AUDIO.bat utk 100% Pas)";
        return;
      }
      state.hasLocalAudio = false;
      state.pendingPlayAfterLoad = false;
      dom.audioStatusBadge.textContent = "Standalone 74.4 BPM (Klik Audio File utk MP3)";
    });

    const cut = getActiveCut();
    loadBuiltInAudioForCut(cut, cut.start, false);
  }

  // ---------- Export .LRC ----------
  function exportLrcFile() {
    const out = [
      "[ar:" + TRACK.artist + "]",
      "[ti:" + TRACK.title + "]",
      "[length:05:42]",
      "[by:Live Lyric 3D Action Motion Studio]"
    ];
    TRACK.lines.forEach((line) => {
      if (line.kind !== "lyric") return;
      out.push("[" + formatTime(line.start, true) + "]" + line.text);
    });
    const blob = new Blob([out.join("\n") + "\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Payung Teduh - Untuk Perempuan Yang Sedang Di Pelukan.lrc";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // ---------- HD Video MP4 / WebM Canvas Exporter ----------
  function getExportDimensions() {
    if (state.aspectMode === "9:16") return { w: 720, h: 1280, tag: "9x16" };
    if (state.aspectMode === "1:1") return { w: 1080, h: 1080, tag: "1x1" };
    return { w: 1280, h: 720, tag: "16x9" };
  }

  function pickSupportedVideoMime(hasAudioTrack) {
    const candidates = hasAudioTrack
      ? [
          { mimeType: "video/mp4;codecs=avc1.42E01E,mp4a.40.2", ext: "mp4" },
          { mimeType: "video/mp4;codecs=avc1,mp4a.40.2", ext: "mp4" },
          { mimeType: "video/mp4", ext: "mp4" },
          { mimeType: "video/webm;codecs=vp9,opus", ext: "webm" },
          { mimeType: "video/webm;codecs=vp8,opus", ext: "webm" },
          { mimeType: "video/webm", ext: "webm" }
        ]
      : [
          { mimeType: "video/mp4;codecs=avc1.42E01E", ext: "mp4" },
          { mimeType: "video/mp4;codecs=avc1", ext: "mp4" },
          { mimeType: "video/mp4", ext: "mp4" },
          { mimeType: "video/webm;codecs=vp9", ext: "webm" },
          { mimeType: "video/webm;codecs=vp8", ext: "webm" },
          { mimeType: "video/webm", ext: "webm" }
        ];
    if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") {
      return { mimeType: "", ext: "webm" };
    }
    for (let i = 0; i < candidates.length; i += 1) {
      if (MediaRecorder.isTypeSupported(candidates[i].mimeType)) {
        return candidates[i];
      }
    }
    return { mimeType: "", ext: "webm" };
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    if (!text) return [""];
    const words = text.split(" ");
    const lines = [];
    let current = "";
    for (let i = 0; i < words.length; i += 1) {
      const next = current ? current + " " + words[i] : words[i];
      if (ctx.measureText(next).width <= maxWidth) {
        current = next;
      } else {
        if (current) lines.push(current);
        current = words[i];
      }
    }
    if (current) lines.push(current);
    return lines.length ? lines : [""];
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function renderExportFrame(t, dtSec) {
    if (!state.exportCanvas || !state.exportCtx) return;
    const ctx = state.exportCtx;
    const w = state.exportCanvas.width;
    const h = state.exportCanvas.height;
    const dt = clamp(dtSec || 1 / 30, 0.001, 0.05);
    const FONT_STACK = "'JetBrains Mono', 'Fira Code', Consolas, monospace";
    const pal = state.targetPalette || PALETTES.cyan;
    const g1 = state.canvasPalette.glow1.map(Math.round);
    const g2 = state.canvasPalette.glow2.map(Math.round);
    const txtRgb = state.canvasPalette.text.map(Math.round);
    const cut = getActiveCut();
    const cutSpan = Math.max(1, cut.end - cut.start);
    const relTime = clamp(getEffectiveAudioTime() - cut.start, 0, cutSpan);

    const beatPhase = (t * (TRACK.bpm / 60)) % 1;
    let beatPulse = state.isPlaying ? Math.pow(1 - beatPhase, 3) : 0.25;
    if (state.analyser && state.freqData && state.isPlaying) {
      state.analyser.getByteFrequencyData(state.freqData);
      const bass = (state.freqData[0] + state.freqData[1] + state.freqData[2] + state.freqData[3]) / (4 * 255);
      beatPulse = Math.max(beatPulse * 0.55, bass * 1.15);
    }

    // 1. Solid Obsidian Base
    ctx.save();
    ctx.fillStyle = "#05070e";
    ctx.fillRect(0, 0, w, h);

    // 2. Parallax Nebula Orbs + Grid + Code Glyphs (sweeps with camera track)
    const paraX = state.cam3dEnabled ? state.cam.px * 0.65 + state.cam.ry * 4.2 : 0;
    const paraY = state.cam3dEnabled ? state.cam.py * 0.65 - state.cam.rx * 3.5 : 0;

    const orb1 = ctx.createRadialGradient(w * 0.28 + paraX, h * 0.36 + paraY, 16, w * 0.28 + paraX, h * 0.36 + paraY, Math.max(w, h) * 0.52);
    orb1.addColorStop(0, "rgba(" + g1.join(",") + "," + Math.min(0.45, (0.18 + beatPulse * 0.14) * state.glowMult * 0.8) + ")");
    orb1.addColorStop(1, "rgba(5,7,14,0)");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, w, h);

    const orb2 = ctx.createRadialGradient(w * 0.74 - paraX, h * 0.66 - paraY, 16, w * 0.74 - paraX, h * 0.66 - paraY, Math.max(w, h) * 0.54);
    orb2.addColorStop(0, "rgba(" + g2.join(",") + "," + Math.min(0.4, (0.14 + beatPulse * 0.1) * state.glowMult * 0.8) + ")");
    orb2.addColorStop(1, "rgba(5,7,14,0)");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, w, h);

    const gridGap = state.cam3dEnabled ? clamp(46 * (1 + state.cam.tz * 0.0012), 28, 72) : 46;
    const gxOff = ((paraX * 0.5) % gridGap + gridGap) % gridGap;
    const gyOff = ((paraY * 0.5) % gridGap + gridGap) % gridGap;
    ctx.strokeStyle = "rgba(" + g1.join(",") + ", 0.065)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = gxOff; x < w; x += gridGap) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = gyOff; y < h; y += gridGap) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    ctx.textBaseline = "middle";
    state.particles.forEach((p) => {
      const px = p.x * w + paraX * p.z * 1.45;
      const py = p.y * h + paraY * p.z * 1.45;
      ctx.font = "600 " + Math.round((p.size + 4) * (0.85 + p.z * 0.25)) + "px " + FONT_STACK;
      ctx.fillStyle = "rgba(" + txtRgb.join(",") + ", " + (p.alpha * 0.75).toFixed(3) + ")";
      ctx.fillText(p.glyph, px, py);
    });

    // 3. Bottom Neon Spectrum Visualizer (symmetric center-peaked)
    const barCount = w <= 760 ? 32 : 48;
    const barAreaW = Math.min(w - 56, 880);
    const startX = (w - barAreaW) / 2;
    const step = barAreaW / barCount;
    const barW = Math.max(4, step * 0.56);
    const baseY = h - 24;
    for (let i = 0; i < barCount; i += 1) {
      const centerDist = Math.abs(i - (barCount - 1) / 2) / ((barCount - 1) / 2);
      let norm;
      if (state.analyser && state.freqData && state.isPlaying) {
        const bin = Math.min(state.freqData.length - 1, Math.floor(centerDist * (state.freqData.length * 0.58)));
        const rawNorm = state.freqData[bin] / 255;
        norm = clamp(rawNorm * (1.06 - centerDist * 0.34), 0.08, 1);
      } else {
        const wave = Math.sin(t * 5.6 + i * 0.45) * 0.5 + 0.5;
        const harmonic = Math.cos(t * 3.1 - i * 0.3) * 0.5 + 0.5;
        norm = (0.25 + 0.75 * (wave * 0.6 + harmonic * 0.4)) * (1 - centerDist * 0.45) * (0.34 + beatPulse * 0.66);
      }
      const barH = Math.max(4, norm * 48 * Math.min(1.4, state.glowMult));
      ctx.shadowColor = pal.glow1;
      ctx.shadowBlur = 12;
      ctx.fillStyle = "rgba(" + txtRgb.join(",") + ", " + (0.45 + norm * 0.5).toFixed(3) + ")";
      ctx.fillRect(startX + i * step, baseY - barH, barW, barH);
    }
    ctx.shadowBlur = 0;

    // 4. Clean Frame Viewfinder Corner Brackets (No Top Chrome Bar)
    const idx = state.activeIndex >= 0 ? state.activeIndex : 0;
    const activeLine = TRACK.lines[idx] || TRACK.lines[0];
    const neighbors = getNeighborIndices(idx, cut);
    const prevLine = neighbors.prevIdx >= 0 ? TRACK.lines[neighbors.prevIdx] : null;
    const nextLine = neighbors.nextIdx >= 0 ? TRACK.lines[neighbors.nextIdx] : null;
    const lineEnd = activeLine ? activeLine.end || (nextLine ? nextLine.start : activeLine.start + 4.0) : 4.0;

    ctx.strokeStyle = pal.accent;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 2.5;
    const padX = 22;
    const padTop = 26;
    const padBot = h - 72;
    const arm = 22;
    ctx.beginPath();
    ctx.moveTo(padX, padTop + arm); ctx.lineTo(padX, padTop); ctx.lineTo(padX + arm, padTop);
    ctx.moveTo(w - padX - arm, padTop); ctx.lineTo(w - padX, padTop); ctx.lineTo(w - padX, padTop + arm);
    ctx.moveTo(padX, padBot - arm); ctx.lineTo(padX, padBot); ctx.lineTo(padX + arm, padBot);
    ctx.moveTo(w - padX - arm, padBot); ctx.lineTo(w - padX, padBot); ctx.lineTo(w - padX, padBot - arm);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // 5. Action-Cam Single-Line Text-Tracking Rail Transform (6 Directions, Spring-Matched 1:1)
    const isPortrait = h > w;
    const mainFontSize = isPortrait ? 48 : 54;
    const tokFontSize = isPortrait ? 23 : 26;

    let charCount = 0;
    if (state.pausedFullLookup) {
      charCount = activeLine.text.length;
    } else if (t >= activeLine.start) {
      charCount = computeCharCount(activeLine, t - activeLine.start, t);
    }
    const revealed = activeLine.text.slice(0, charCount);
    let glitch = "";
    if (!state.pausedFullLookup && state.decodeGlitch && charCount > 0 && charCount < activeLine.text.length) {
      glitch = GLITCH_CHARS[Math.abs(Math.floor(t * 22 + charCount)) % GLITCH_CHARS.length];
    }

    const prefixTxt = state.showSyntax && activeLine.prefix ? activeLine.prefix : "";
    const suffixTxt = state.showSyntax && activeLine.suffix ? activeLine.suffix : "";

    ctx.font = "600 " + tokFontSize + "px " + FONT_STACK;
    const numStr = activeLine.lineNum + "  ";
    const numW = ctx.measureText(numStr).width;
    const preW = prefixTxt ? ctx.measureText(prefixTxt).width + 10 : 0;
    const sufW = suffixTxt ? ctx.measureText(suffixTxt).width + 18 : 0;

    ctx.font = "700 " + mainFontSize + "px " + FONT_STACK;
    const revW = ctx.measureText(revealed).width;
    const gW = glitch ? ctx.measureText(glitch).width : 0;
    const fullTxtW = ctx.measureText(activeLine.text).width;

    const padLeft = isPortrait ? 34 : 38;
    const textStartX = padLeft + numW + preW;
    const caretCanvasX = textStartX + revW + gW + 6;
    const caretW = Math.round(mainFontSize * 0.5);
    const curCardW = Math.max(caretCanvasX + caretW + sufW + 28, 280);
    const fullCardW = Math.max(textStartX + fullTxtW + caretW + sufW + 28, curCardW);
    const cardH = activeLine.echo ? (isPortrait ? 156 : 168) : (isPortrait ? 114 : 124);
    const cardX = 0;
    const cardY = -cardH / 2;

    let typeEndT = activeLine.start + (activeLine.typeDur || 2.0);
    if (activeLine.cues && activeLine.cues.length >= 2) {
      typeEndT = activeLine.cues[activeLine.cues.length - 1][0];
    }
    const holdSpan = Math.max(0.45, lineEnd - typeEndT);
    const holdProg = !state.pausedFullLookup && t > typeEndT ? clamp((t - typeEndT) / holdSpan, 0, 1) : 0;
    const revealEase = holdProg * holdProg * (3 - 2 * holdProg);

    const canvasLead = isPortrait ? 72 : 110;
    let aimExportPx;
    if (!state.pausedFullLookup) {
      const typingPx = -(caretCanvasX + caretW * 0.5 - canvasLead);
      const revealPx = -(fullCardW * 0.5);
      aimExportPx = lerp(typingPx, revealPx, revealEase);
    } else {
      aimExportPx = -(fullCardW * 0.5);
    }

    if (!state.exportCam.initialized) {
      state.exportCam.px = aimExportPx;
      state.exportCam.vx = 0;
      state.exportCam.lastIdx = idx;
      state.exportCam.initialized = true;
    } else {
      if (idx !== state.exportCam.lastIdx) {
        state.exportCam.lastIdx = idx;
        const shot = (activeLine && CAM_PRESETS[activeLine.cam]) || CAM_PRESETS.panLeftRight;
        const impScale = isPortrait ? (w / 360) * 0.8 : (w / 640);
        state.exportCam.vx = clamp(state.exportCam.vx + (shot.entryVx || 0) * impScale, -720, 720);
      }
      [state.exportCam.px, state.exportCam.vx] = stepSpring(state.exportCam.px, state.exportCam.vx, aimExportPx, 5.2, dt);
    }

    const fitScale = (w * 0.86) / Math.max(220, fullCardW);

    ctx.save();
    if (state.cam3dEnabled) {
      const rawZScale = 720 / Math.max(460, 720 - state.cam.tz * (isPortrait ? 0.96 : 1.05));
      const zScale = Math.min(rawZScale, lerp(Math.max(1.12, fitScale * 1.45), Math.min(1.04, fitScale), revealEase));
      const yawScaleX = Math.max(0.84, Math.cos((state.cam.ry * Math.PI) / 180));
      const pitchScaleY = Math.max(0.84, Math.cos((state.cam.rx * Math.PI) / 180));
      const camOffsetY = state.cam.py * (isPortrait ? 1.85 : 1.35) + state.cam.rx * (isPortrait ? 3.2 : 3.6);
      ctx.translate(w / 2, h / 2 + camOffsetY);
      ctx.scale(zScale * yawScaleX, zScale * pitchScaleY);
      ctx.rotate((state.cam.rz * Math.PI) / 180);
      ctx.transform(1, state.cam.ry * 0.0028, state.cam.rx * -0.0018, 1, 0, 0);
      ctx.translate(state.exportCam.px, 0);
    } else {
      ctx.translate(w / 2 - fullCardW * 0.5, h / 2);
    }

    // Prev line (dimmed non-white + subtle left guide border)
    if (prevLine) {
      const prev = prevLine;
      const prevFontPx = isPortrait ? 22 : 24;
      ctx.save();
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = "rgba(125, 249, 255, 0.24)";
      ctx.fillRect(cardX + 2, cardY - 46 - prevFontPx * 0.5, 2, prevFontPx * 1.05);
      ctx.font = "600 " + prevFontPx + "px " + FONT_STACK;
      ctx.fillStyle = pal.dim;
      ctx.fillText(prev.lineNum + "  " + prev.text, cardX + 18, cardY - 46);
      ctx.restore();
    }

    // Unclipped circular radial backlight aura behind card (zero sharp box edges)
    const haloR = Math.max(260, curCardW * 0.68);
    const halo = ctx.createRadialGradient(caretCanvasX, 0, 12, caretCanvasX, 0, haloR);
    halo.addColorStop(0, "rgba(" + g1.join(",") + "," + (0.18 * Math.min(1.5, state.glowMult)).toFixed(3) + ")");
    halo.addColorStop(0.5, "rgba(" + g1.join(",") + "," + (0.07 * Math.min(1.5, state.glowMult)).toFixed(3) + ")");
    halo.addColorStop(1, "rgba(5,7,14,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(caretCanvasX, 0, haloR, 0, Math.PI * 2);
    ctx.fill();

    // Single-line Neon Track Card Glass Panel
    drawRoundedRectPath(ctx, cardX, cardY, curCardW, cardH, 16);
    const cardGrad = ctx.createRadialGradient(curCardW * 0.28, 0, 12, curCardW * 0.45, 0, Math.max(curCardW * 0.72, 180));
    cardGrad.addColorStop(0, "rgba(16, 30, 56, 0.80)");
    cardGrad.addColorStop(1, "rgba(6, 10, 20, 0.54)");
    ctx.fillStyle = cardGrad;
    ctx.fill();
    ctx.strokeStyle = "rgba(125, 249, 255, 0.24)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Neon Left Laser Beam
    ctx.shadowColor = pal.glow1;
    ctx.shadowBlur = 24 * state.glowMult;
    ctx.fillStyle = pal.accent;
    drawRoundedRectPath(ctx, cardX, cardY + cardH * 0.12, 6, cardH * 0.76, 3);
    ctx.fill();
    ctx.shadowBlur = 0;

    const lineY = activeLine.echo ? (isPortrait ? -16 : -14) : 0;

    // Line number + Syntax prefix
    ctx.font = "600 " + tokFontSize + "px " + FONT_STACK;
    ctx.fillStyle = pal.accent;
    ctx.fillText(numStr, padLeft, lineY);
    if (prefixTxt) {
      ctx.fillStyle = pal.syntax;
      ctx.fillText(prefixTxt, padLeft + numW, lineY);
    }

    // Single-Line Neon Lyric with 3-Pass Bloom
    ctx.font = "700 " + mainFontSize + "px " + FONT_STACK;
    ctx.shadowColor = pal.glow3;
    ctx.shadowBlur = 46 * state.glowMult;
    ctx.fillStyle = pal.text;
    ctx.fillText(revealed + glitch, textStartX, lineY);

    ctx.shadowColor = pal.glow2;
    ctx.shadowBlur = 22 * state.glowMult;
    ctx.fillText(revealed + glitch, textStartX, lineY);

    ctx.shadowColor = pal.glow1;
    ctx.shadowBlur = 9 * state.glowMult;
    ctx.fillText(revealed + glitch, textStartX, lineY);
    ctx.shadowBlur = 0;

    // Blinking Glowing Block Caret
    if (Math.floor(t * 2.5) % 2 === 0 || !state.isPlaying) {
      ctx.shadowColor = pal.glow1;
      ctx.shadowBlur = 18 * state.glowMult;
      ctx.fillStyle = pal.cursor;
      ctx.fillRect(caretCanvasX, lineY - mainFontSize * 0.45, caretW, Math.round(mainFontSize * 0.94));
      ctx.shadowBlur = 0;
    }

    if (suffixTxt) {
      ctx.font = "600 " + tokFontSize + "px " + FONT_STACK;
      ctx.fillStyle = pal.syntax;
      ctx.fillText(suffixTxt, caretCanvasX + caretW + 10, lineY + 1);
    }

    if (activeLine.echo) {
      ctx.font = "italic 500 " + (isPortrait ? 20 : 22) + "px " + FONT_STACK;
      ctx.fillStyle = pal.accent;
      ctx.globalAlpha = 0.85;
      ctx.fillText(activeLine.echo, padLeft, lineY + (isPortrait ? 44 : 46));
      ctx.globalAlpha = 1;
    }

    // Next line preview
    if (nextLine) {
      const nextFontPx = isPortrait ? 20 : 22;
      ctx.save();
      ctx.globalAlpha = 0.42;
      ctx.fillStyle = "rgba(125, 249, 255, 0.24)";
      ctx.fillRect(cardX + 2, cardY + cardH + 46 - nextFontPx * 0.5, 2, nextFontPx * 1.05);
      ctx.font = "500 " + nextFontPx + "px " + FONT_STACK;
      ctx.fillStyle = "#5b7396";
      ctx.fillText(nextLine.lineNum + "  " + nextLine.text, cardX + 18, cardY + cardH + 46);
      ctx.restore();
    }

    ctx.restore();

    // Subtle scanline finish
    ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
    for (let sy = 0; sy < h; sy += 4) {
      ctx.fillRect(0, sy, w, 1);
    }
    ctx.restore();
  }

  function startVideoExport(withAudio) {
    if (state.isRecording) return;
    if (typeof MediaRecorder === "undefined" || !HTMLCanvasElement.prototype.captureStream) {
      dom.audioStatusBadge.textContent = "Browser ini belum mendukung rekam MediaRecorder.";
      return;
    }

    const dims = getExportDimensions();
    if (!state.exportCanvas) {
      state.exportCanvas = document.createElement("canvas");
      state.exportCanvas.style.cssText =
        "position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0.01;pointer-events:none;";
      document.body.appendChild(state.exportCanvas);
      state.exportCtx = state.exportCanvas.getContext("2d");
    }
    state.exportCanvas.width = dims.w;
    state.exportCanvas.height = dims.h;

    if (withAudio && state.hasLocalAudio && !state.isFileProtocolAudio) {
      initAudioAnalyser();
      if (state.audioCtx && state.audioCtx.state === "suspended") {
        state.audioCtx.resume().catch(() => {});
      }
    }

    const aTracks =
      withAudio && state.recordAudioDest && state.hasLocalAudio && !state.isFileProtocolAudio
        ? state.recordAudioDest.stream.getAudioTracks()
        : [];
    const hasAudioTrack = aTracks.length > 0;

    const cut = getActiveCut();
    const chosen = pickSupportedVideoMime(hasAudioTrack);
    let actualMime = chosen.mimeType;
    state.exportExt = chosen.ext;
    state.recordedChunks = [];
    state.exportSavedLoop = state.loopEnabled;
    state.loopEnabled = false;
    dom.toggleLoop.classList.remove("active");

    state.pausedFullLookup = false;
    const startClamped = clamp(cut.start, 0, getCutMaxAudioDuration(cut));
    if (state.hasLocalAudio) {
      try {
        dom.audioPlayer.currentTime = startClamped;
      } catch (_) {}
    }
    state.audioAnchorVal = -1;
    state.audioAnchorMs = 0;
    state.currentTime = startClamped;
    state.cam.clock = getEffectiveTime();
    state.cam.vx = 0;
    state.cam.vy = 0;
    state.cam.vz = 0;
    state.cam.vrx = 0;
    state.cam.vry = 0;
    state.cam.vrz = 0;
    state.exportCam.px = 0;
    state.exportCam.vx = 0;
    state.exportCam.initialized = false;
    state.exportCam.lastIdx = -1;
    state.renderedTypingSignature = "";
    renderFrameState(true);
    renderExportFrame(getEffectiveTime(), 1 / 30);

    const videoStream = state.exportCanvas.captureStream(30);
    const tracks = videoStream.getVideoTracks().slice();
    if (hasAudioTrack) {
      tracks.push(aTracks[0]);
    }

    const combinedStream = new MediaStream(tracks);
    const recOpts = hasAudioTrack
      ? { videoBitsPerSecond: 6000000, audioBitsPerSecond: 192000 }
      : { videoBitsPerSecond: 6000000 };
    if (actualMime) recOpts.mimeType = actualMime;

    let recorder;
    try {
      recorder = new MediaRecorder(combinedStream, recOpts);
    } catch (_) {
      actualMime = "";
      state.exportExt = "webm";
      try {
        recorder = new MediaRecorder(combinedStream);
      } catch (err2) {
        state.loopEnabled = state.exportSavedLoop;
        dom.toggleLoop.classList.toggle("active", state.loopEnabled);
        dom.audioStatusBadge.textContent = "Gagal mulai rekam: " + (err2 && err2.message ? err2.message : "codec error");
        return;
      }
    }

    state.mediaRecorder = recorder;
    state.isRecording = true;
    state.exportStopping = false;
    state.recStartedAtMs = 0;
    if (state.exportTimerId) {
      clearInterval(state.exportTimerId);
      state.exportTimerId = null;
    }
    let recStarted = false;

    const beginRecorderNow = () => {
      if (!state.isRecording || recStarted) return;
      recStarted = true;
      state.recStartedAtMs = performance.now();
      renderExportFrame(getEffectiveTime(), 1 / 30);
      state.exportTimerId = setInterval(() => {
        if (!state.isRecording || state.exportStopping) return;
        const elapsedWall = (performance.now() - state.recStartedAtMs) / 1000;
        const cutSpan = Math.max(1, cut.end - cut.start);
        const curAudio =
          state.hasLocalAudio && dom.audioPlayer.readyState >= 1
            ? dom.audioPlayer.currentTime
            : state.currentTime;
        if (document.hidden && state.isPlaying) {
          state.currentTime = curAudio;
          const eff = getEffectiveTime();
          renderFrameState(false);
          renderCanvas(eff, 0.12);
          updateCamera3D(eff, 0.12);
          renderExportFrame(eff, 0.12);
        }
        const maxWallSec = cutSpan / Math.max(0.25, state.playbackRate) + 0.45;
        if (elapsedWall > 1.2 && (dom.audioPlayer.ended || curAudio >= cut.end - 0.06 || elapsedWall >= maxWallSec)) {
          state.currentTime = cut.end;
          renderExportFrame(getEffectiveTime(), 1 / 30);
          stopVideoExport();
        }
      }, 120);
      try {
        recorder.start(250);
      } catch (_) {
        actualMime = "";
        state.exportExt = "webm";
        try {
          recorder = new MediaRecorder(combinedStream);
          state.mediaRecorder = recorder;
          recorder.ondataavailable = onDataAvail;
          recorder.onerror = onRecErr;
          recorder.onstop = onRecStop;
          recorder.start(250);
        } catch (err3) {
          state.isRecording = false;
          dom.recOverlay.hidden = true;
          dom.btnExportVideo.classList.remove("recording");
          dom.btnExportVideo.textContent = "⬇ Simpan MP4";
          dom.audioStatusBadge.textContent = "Gagal rekam: " + (err3 && err3.message ? err3.message : "error");
        }
      }
    };

    const onDataAvail = (ev) => {
      if (ev.data && ev.data.size > 0) {
        state.recordedChunks.push(ev.data);
      }
    };

    const onRecErr = (ev) => {
      state.isRecording = false;
      state.exportStopping = false;
      if (state.exportTimerId) {
        clearInterval(state.exportTimerId);
        state.exportTimerId = null;
      }
      state.loopEnabled = state.exportSavedLoop;
      dom.toggleLoop.classList.toggle("active", state.loopEnabled);
      dom.recOverlay.hidden = true;
      dom.btnExportVideo.classList.remove("recording");
      dom.btnExportVideo.textContent = "⬇ Simpan MP4";
      setPlayState(false);
      const msg = ev && ev.error && ev.error.message ? ev.error.message : "MediaRecorder error";
      dom.audioStatusBadge.textContent = "Rekam error: " + msg;
    };

    const onRecStop = () => {
      state.isRecording = false;
      state.exportStopping = false;
      if (state.exportTimerId) {
        clearInterval(state.exportTimerId);
        state.exportTimerId = null;
      }
      state.loopEnabled = state.exportSavedLoop;
      dom.toggleLoop.classList.toggle("active", state.loopEnabled);
      dom.recOverlay.hidden = true;
      dom.btnExportVideo.classList.remove("recording");
      dom.btnExportVideo.textContent = "⬇ Simpan MP4";

      const mime = recorder.mimeType || actualMime || (state.exportExt === "mp4" ? "video/mp4" : "video/webm");
      const blob = new Blob(state.recordedChunks, { type: mime });
      if (blob.size === 0 || state.recordedChunks.length === 0) {
        dom.audioStatusBadge.textContent = "Rekaman kosong (0 byte). Pastikan tab tetap aktif lalu coba lagi.";
        return;
      }

      if (state.lastExportUrl) {
        URL.revokeObjectURL(state.lastExportUrl);
      }
      const url = URL.createObjectURL(blob);
      state.lastExportUrl = url;

      const filename = "PayungTeduh_Untuk_Perempuan_" + cut.id + "_" + dims.tag + "." + state.exportExt;
      const sizeMb = (blob.size / (1024 * 1024)).toFixed(2);

      dom.btnManualDownload.href = url;
      dom.btnManualDownload.download = filename;
      dom.btnManualDownload.textContent = "⬇ Simpan " + filename;
      dom.exportPreviewVideo.src = url;
      dom.exportPreviewVideo.muted = !hasAudioTrack;
      dom.exportDoneInfo.textContent =
        filename + " • " + sizeMb + " MB • " + (hasAudioTrack ? "Video + Suara" : "Video (Gabung suara via .bat)");
      dom.exportDoneModal.hidden = false;

      dom.audioStatusBadge.textContent = "Video siap disimpan: " + filename + " (" + sizeMb + " MB)";
      try {
        dom.btnManualDownload.click();
      } catch (_) {}
    };

    recorder.ondataavailable = onDataAvail;
    recorder.onerror = onRecErr;
    recorder.onstop = onRecStop;

    dom.recOverlay.hidden = false;
    dom.btnExportVideo.classList.add("recording");
    dom.btnExportVideo.textContent = "■ Stop Rekam";
    setPlayState(true);

    if (state.hasLocalAudio) {
      dom.audioPlayer.addEventListener("playing", beginRecorderNow, { once: true });
      dom.audioPlayer.addEventListener("seeked", beginRecorderNow, { once: true });
      setTimeout(beginRecorderNow, 280);
    } else {
      beginRecorderNow();
    }
  }

  function stopVideoExport() {
    if (!state.isRecording || state.exportStopping) return;
    state.exportStopping = true;
    if (state.exportTimerId) {
      clearInterval(state.exportTimerId);
      state.exportTimerId = null;
    }
    setPlayState(false);
    if (state.mediaRecorder && state.mediaRecorder.state !== "inactive") {
      try {
        state.mediaRecorder.requestData();
      } catch (_) {}
      state.mediaRecorder.stop();
    }
  }

  // ---------- Background Motion Canvas with 3D Camera Parallax ----------
  function initParticles() {
    state.particles = [];
    for (let i = 0; i < 40; i += 1) {
      state.particles.push({
        x: Math.random(),
        y: Math.random(),
        z: 0.4 + Math.random() * 1.2,
        vx: (Math.random() - 0.5) * 0.00024,
        vy: -0.00018 - Math.random() * 0.00038,
        size: 10 + Math.floor(Math.random() * 6),
        alpha: 0.16 + Math.random() * 0.36,
        glyph: CODE_PARTICLES[i % CODE_PARTICLES.length]
      });
    }
  }

  function resizeCanvas() {
    const canvas = dom.bgCanvas;
    const rect = dom.stageFrame.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(rect.width));
    const h = Math.max(1, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
  }

  function renderCanvas(t, dtSec) {
    resizeCanvas();
    const canvas = dom.bgCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return 0.25;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const targetG1 = hexToRgb(state.targetPalette.glow1);
    const targetG2 = hexToRgb(state.targetPalette.glow2);
    const targetTxt = hexToRgb(state.targetPalette.text);
    const smooth = Math.min(1, dtSec * 4.5);
    for (let i = 0; i < 3; i += 1) {
      state.canvasPalette.glow1[i] = lerp(state.canvasPalette.glow1[i], targetG1[i], smooth);
      state.canvasPalette.glow2[i] = lerp(state.canvasPalette.glow2[i], targetG2[i], smooth);
      state.canvasPalette.text[i] = lerp(state.canvasPalette.text[i], targetTxt[i], smooth);
    }

    const g1 = state.canvasPalette.glow1.map(Math.round);
    const g2 = state.canvasPalette.glow2.map(Math.round);
    const txtRgb = state.canvasPalette.text.map(Math.round);

    const beatPhase = (t * (TRACK.bpm / 60)) % 1;
    let beatPulse = state.isPlaying ? Math.pow(1 - beatPhase, 3) : 0.25;

    if (state.analyser && state.freqData && state.isPlaying) {
      state.analyser.getByteFrequencyData(state.freqData);
      const bassAvg = (state.freqData[0] + state.freqData[1] + state.freqData[2] + state.freqData[3]) / (4 * 255);
      beatPulse = Math.max(beatPulse * 0.55, bassAvg * 1.15);
    }

    // Parallax offset from smooth 3D camera pan & rotation (zero shake)
    const paraX = state.cam3dEnabled ? state.cam.px * 0.65 + state.cam.ry * 4.2 : 0;
    const paraY = state.cam3dEnabled ? state.cam.py * 0.65 - state.cam.rx * 3.5 : 0;

    // 1. Dual ambient nebula glow orbs
    const orb1R = Math.max(w, h) * (0.44 + beatPulse * 0.14);
    const orb1 = ctx.createRadialGradient(w * 0.28 + paraX, h * 0.36 + paraY, 10, w * 0.28 + paraX, h * 0.36 + paraY, orb1R);
    orb1.addColorStop(0, "rgba(" + g1.join(",") + "," + (0.15 + beatPulse * 0.13) * state.glowMult * 0.75 + ")");
    orb1.addColorStop(1, "rgba(5,7,14,0)");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, w, h);

    const orb2R = Math.max(w, h) * (0.48 + beatPulse * 0.11);
    const orb2 = ctx.createRadialGradient(w * 0.74 - paraX, h * 0.66 - paraY, 10, w * 0.74 - paraX, h * 0.66 - paraY, orb2R);
    orb2.addColorStop(0, "rgba(" + g2.join(",") + "," + (0.12 + beatPulse * 0.1) * state.glowMult * 0.75 + ")");
    orb2.addColorStop(1, "rgba(5,7,14,0)");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, w, h);

    // 2. Parallax coding grid (zooms smoothly with camera dolly)
    const gridGap = state.cam3dEnabled ? clamp(40 * (1 + state.cam.tz * 0.0012), 24, 62) : 40;
    const gxOff = ((paraX * 0.45) % gridGap + gridGap) % gridGap;
    const gyOff = ((paraY * 0.45) % gridGap + gridGap) % gridGap;
    ctx.strokeStyle = "rgba(" + g1.join(",") + ", 0.06)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = gxOff; x < w; x += gridGap) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = gyOff; y < h; y += gridGap) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // 3. Drifting 3D-depth code glyphs
    ctx.textBaseline = "middle";
    state.particles.forEach((p) => {
      const speedMul = state.isPlaying ? 1 + beatPulse * 1.15 : 0.25;
      p.x += p.vx * speedMul;
      p.y += p.vy * speedMul;
      if (p.y < -0.05) {
        p.y = 1.05;
        p.x = Math.random();
      }
      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;

      const px = p.x * w + paraX * p.z * 1.45;
      const py = p.y * h + paraY * p.z * 1.45;
      ctx.font = "600 " + Math.round(p.size * (0.85 + p.z * 0.25)) + "px JetBrains Mono, Consolas, monospace";
      ctx.fillStyle = "rgba(" + txtRgb.join(",") + ", " + (p.alpha * (0.65 + beatPulse * 0.35)).toFixed(3) + ")";
      ctx.fillText(p.glyph, px, py);
    });

    // 4. Bottom neon spectrum visualizer (symmetric center-peaked)
    const barCount = w < 460 ? 32 : 48;
    const barAreaW = Math.min(w - 36, 860);
    const startX = (w - barAreaW) / 2;
    const step = barAreaW / barCount;
    const barW = Math.max(3, step * 0.56);
    const baseY = h - 14;

    for (let i = 0; i < barCount; i += 1) {
      const centerDist = Math.abs(i - (barCount - 1) / 2) / ((barCount - 1) / 2);
      let norm;
      if (state.analyser && state.freqData && state.isPlaying) {
        const bin = Math.min(state.freqData.length - 1, Math.floor(centerDist * (state.freqData.length * 0.58)));
        const rawNorm = state.freqData[bin] / 255;
        norm = clamp(rawNorm * (1.06 - centerDist * 0.34), 0.08, 1);
      } else {
        const wave = Math.sin(t * 5.6 + i * 0.45) * 0.5 + 0.5;
        const harmonic = Math.cos(t * 3.1 - i * 0.3) * 0.5 + 0.5;
        const activeScale = state.isPlaying ? 0.34 + beatPulse * 0.66 : 0.16;
        norm = (0.25 + 0.75 * (wave * 0.6 + harmonic * 0.4)) * (1 - centerDist * 0.45) * activeScale;
      }

      const barH = Math.max(3, norm * 34 * Math.min(1.4, state.glowMult));
      const x = startX + i * step;
      const y = baseY - barH;

      ctx.shadowColor = "rgba(" + g1.join(",") + ", 0.85)";
      ctx.shadowBlur = 10 * state.glowMult;
      ctx.fillStyle = "rgba(" + txtRgb.join(",") + ", " + (0.4 + norm * 0.52).toFixed(3) + ")";
      ctx.fillRect(x, y, barW, barH);
    }

    ctx.restore();
    return beatPulse;
  }

  // ---------- Main Frame Update ----------
  function renderFrameState(forceFlash) {
    const t = getEffectiveTime();
    const newIdx = resolveActiveIndex(t);

    if (newIdx !== state.activeIndex || state.renderedFocusKey === null) {
      syncActiveIndexEffects(newIdx, forceFlash);
    } else if (forceFlash) {
      triggerLookupFlash();
    }

    updateTypingDisplay(t);

    const cut = getActiveCut();
    const cutSpan = Math.max(1, cut.end - cut.start);
    const relTime = clamp(getEffectiveAudioTime() - cut.start, 0, cutSpan);

    const clockText = formatTime(relTime, true) + " / " + formatTime(cutSpan, true);
    if (dom.stageClock) dom.stageClock.textContent = clockText;
    dom.timeReadout.textContent =
      cut.id === "full"
        ? clockText
        : clockText + " (Track " + formatTime(t, false) + ")";

    const pct = clamp((relTime / cutSpan) * 100, 0, 100);
    dom.scrubFill.style.width = pct.toFixed(3) + "%";
    dom.scrubThumb.style.left = pct.toFixed(3) + "%";
  }

  function tick(nowMs) {
    const dtSec = Math.min(0.1, (nowMs - state.lastFrameMs) / 1000);
    state.lastFrameMs = nowMs;

    const cut = getActiveCut();

    const hasAudioClock = state.hasLocalAudio && !dom.audioPlayer.paused && dom.audioPlayer.readyState >= 1;
    const recMature = state.isRecording && state.recStartedAtMs > 0 && performance.now() - state.recStartedAtMs > 1200;
    const audioEndedDuringRec = recMature && state.hasLocalAudio && dom.audioPlayer.ended;
    if (audioEndedDuringRec) {
      state.currentTime = cut.end;
      renderExportFrame(getEffectiveTime(), dtSec);
      stopVideoExport();
    } else if (state.isPlaying && !state.isScrubbing) {
      if (!hasAudioClock) {
        state.currentTime += dtSec * state.playbackRate;
      } else {
        state.currentTime = dom.audioPlayer.currentTime;
      }
      const rawClock = hasAudioClock ? dom.audioPlayer.currentTime : state.currentTime;
      const effectiveAudio = getEffectiveAudioTime();
      const reachedEnd = state.isRecording ? (recMature && rawClock >= cut.end - 0.06) : effectiveAudio >= cut.end;
      if (reachedEnd) {
        if (state.isRecording) {
          state.currentTime = cut.end;
          renderExportFrame(getEffectiveTime(), dtSec);
          stopVideoExport();
        } else if (state.loopEnabled) {
          seekEffectiveTime(cut.start);
        } else {
          seekEffectiveTime(cut.end);
          setPlayState(false);
        }
      }
    }

    const t = getEffectiveTime();
    renderFrameState(false);
    renderCanvas(t, dtSec);
    updateCamera3D(t, dtSec);
    if (state.isRecording) {
      renderExportFrame(t, dtSec);
      const cutSpan = Math.max(1, cut.end - cut.start);
      const recClock =
        state.hasLocalAudio && !dom.audioPlayer.paused && dom.audioPlayer.readyState >= 1
          ? dom.audioPlayer.currentTime
          : state.currentTime;
      const rel = clamp(recClock - cut.start, 0, cutSpan);
      const pct = Math.round((rel / cutSpan) * 100);
      dom.recOverlayText.textContent =
        "Merekam " + state.exportExt.toUpperCase() + " " + state.aspectMode.toUpperCase() + "... " + pct + "% (" + formatTime(rel, false) + " / " + formatTime(cutSpan, false) + " • Auto-stop)";
    }
    requestAnimationFrame(tick);
  }

  // ---------- Event Wiring ----------
  function wireControls() {
    // Cut selection pills
    document.querySelectorAll("[data-cut]").forEach((btn) => {
      btn.addEventListener("click", () => selectCut(btn.dataset.cut, state.isPlaying));
    });

    // Aspect ratio pills
    document.querySelectorAll("[data-aspect]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.aspectMode = btn.dataset.aspect;
        dom.stageFrame.dataset.aspect = state.aspectMode;
        document.querySelectorAll("[data-aspect]").forEach((b) => b.classList.toggle("active", b === btn));
        dom.vfRecBadge.querySelector("span:last-child").textContent =
          "REC • " + state.aspectMode.toUpperCase() + (state.cam3dEnabled ? " • 3D CAM" : "");
        setTimeout(resizeCanvas, 50);
      });
    });

    // View mode pills
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = btn.dataset.view;
        dom.stageFrame.dataset.view = state.viewMode;
        document.querySelectorAll("[data-view]").forEach((b) => b.classList.toggle("active", b === btn));
        const isFocus = state.viewMode === "focus";
        dom.cam3dRig.hidden = !isFocus;
        dom.focusView.hidden = !isFocus;
        dom.scriptView.hidden = isFocus;
        if (!isFocus && state.activeIndex >= 0 && scriptRowNodes[state.activeIndex]) {
          scriptRowNodes[state.activeIndex].row.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      });
    });

    // Neon theme dropdown
    dom.themeSelect.addEventListener("change", () => {
      state.themeMode = dom.themeSelect.value;
      applyPalette(resolveActivePalette(state.activeIndex));
    });

    // Glow intensity slider
    dom.glowSlider.addEventListener("input", () => {
      state.glowMult = parseFloat(dom.glowSlider.value) || 1.35;
      dom.glowVal.textContent = state.glowMult.toFixed(1) + "x";
      document.documentElement.style.setProperty("--glow-mult", String(state.glowMult));
    });

    // 3D Action Cam toggle
    dom.toggle3dCam.addEventListener("click", () => {
      state.cam3dEnabled = !state.cam3dEnabled;
      dom.toggle3dCam.classList.toggle("active", state.cam3dEnabled);
      dom.vfRecBadge.querySelector("span:last-child").textContent =
        "REC • " + state.aspectMode.toUpperCase() + (state.cam3dEnabled ? " • 3D CAM" : "");
      if (!state.cam3dEnabled) dom.cam3dRig.style.transform = "none";
    });

    dom.toggleSyntax.addEventListener("click", () => {
      state.showSyntax = !state.showSyntax;
      dom.toggleSyntax.classList.toggle("active", state.showSyntax);
      dom.lyricViewport.classList.toggle("hide-syntax", !state.showSyntax);
    });

    dom.toggleGlitch.addEventListener("click", () => {
      state.decodeGlitch = !state.decodeGlitch;
      dom.toggleGlitch.classList.toggle("active", state.decodeGlitch);
      state.renderedTypingSignature = "";
    });

    dom.toggleLoop.addEventListener("click", () => {
      state.loopEnabled = !state.loopEnabled;
      dom.toggleLoop.classList.toggle("active", state.loopEnabled);
      dom.audioPlayer.loop = state.loopEnabled && state.activeCutId === "full";
    });

    // Panels & Actions
    dom.btnLookupPanel.addEventListener("click", () => {
      dom.lookupPanel.hidden = !dom.lookupPanel.hidden;
      dom.btnLookupPanel.classList.toggle("active", !dom.lookupPanel.hidden);
      setTimeout(resizeCanvas, 40);
    });

    dom.btnSpotifyRef.addEventListener("click", () => {
      dom.spotifyDrawer.hidden = !dom.spotifyDrawer.hidden;
      dom.btnSpotifyRef.classList.toggle("active", !dom.spotifyDrawer.hidden);
    });

    dom.btnCloseSpotify.addEventListener("click", () => {
      dom.spotifyDrawer.hidden = true;
      dom.btnSpotifyRef.classList.remove("active");
    });

    dom.btnExportLrc.addEventListener("click", exportLrcFile);

    function getPreferredAudioFilePath() {
      const cut = getActiveCut();
      const fileName = (cut && cut.audioFileName) || "audio_payung_sync.m4a";
      if (window.location.protocol === "file:") {
        let dir = decodeURIComponent(window.location.pathname).replace(/\/[^/]*$/, "");
        if (/^\/[A-Za-z]:\//.test(dir)) {
          dir = dir.slice(1).replace(/\//g, "\\");
          return dir + "\\" + fileName;
        }
        return dir + "/" + fileName;
      }
      return "./" + fileName;
    }

    function copyTextFallback(text, onDone) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        if (onDone) onDone();
      } catch (_) {}
      document.body.removeChild(ta);
    }

    // 1-Click MP4 Video Export
    dom.btnExportVideo.addEventListener("click", () => {
      if (state.isRecording) {
        stopVideoExport();
        return;
      }
      const cut = getActiveCut();
      if (!state.isFileProtocolAudio && state.hasLocalAudio) {
        const needsJoined = Boolean(cut.segments && cut.segments.length);
        const dur = dom.audioPlayer.duration || 0;
        const blobMatchesCut = !dur || (needsJoined ? dur < 150 : dur > 150);
        if (blobMatchesCut) {
          startVideoExport(true);
          return;
        }
      }
      const dims = getExportDimensions();
      dom.exportModalInfo.textContent =
        "Cut: " + cut.label + " (" + formatTime(cut.end - cut.start, false) + ") • Resolusi: " + dims.w + "×" + dims.h + " (" + state.aspectMode.toUpperCase() + ")";
      if (dom.exportAudioPathHint) {
        dom.exportAudioPathHint.textContent = getPreferredAudioFilePath();
      }
      if (dom.btnCopyAudioPath) {
        dom.btnCopyAudioPath.textContent = "📋 Salin Path Audio (Paste di kotak File name)";
      }
      dom.exportModal.hidden = false;
    });

    if (dom.btnCopyAudioPath) {
      dom.btnCopyAudioPath.addEventListener("click", () => {
        const audioPath = getPreferredAudioFilePath();
        const markCopied = () => {
          dom.btnCopyAudioPath.textContent = "✓ Path Disalin! Sekarang klik Pilih Audio -> Ctrl+V";
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(audioPath).then(markCopied).catch(() => {
            copyTextFallback(audioPath, markCopied);
          });
        } else {
          copyTextFallback(audioPath, markCopied);
        }
      });
    }

    dom.btnStopRecord.addEventListener("click", stopVideoExport);
    dom.btnCloseExportModal.addEventListener("click", () => {
      dom.exportModal.hidden = true;
    });
    dom.btnCloseDoneModal.addEventListener("click", () => {
      dom.exportPreviewVideo.pause();
      dom.exportDoneModal.hidden = true;
    });
    dom.btnExportVideoOnly.addEventListener("click", () => {
      dom.exportModal.hidden = true;
      startVideoExport(false);
    });
    dom.btnExportWithAudio.addEventListener("click", () => dom.exportAudioInput.click());
    dom.exportAudioInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = "";
      if (!file) return;
      if (state.audioObjectUrl) URL.revokeObjectURL(state.audioObjectUrl);
      state.audioObjectUrl = URL.createObjectURL(file);
      state.activeAudioUrl = state.audioObjectUrl;
      state.pendingPlayAfterLoad = false;
      state.pendingSeekAfterLoad = null;
      state.isFileProtocolAudio = false;
      state.hasLocalAudio = true;
      dom.audioPlayer.src = state.audioObjectUrl;
      dom.audioPlayer.playbackRate = state.playbackRate;
      dom.audioStatusBadge.textContent = "Audio: " + file.name;
      dom.btnLoadAudio.classList.add("active");
      dom.exportModal.hidden = true;
      const launch = () => {
        const cut = getActiveCut();
        const needsJoined = Boolean(cut.segments && cut.segments.length);
        const dur = dom.audioPlayer.duration || 0;
        if (needsJoined && dur > 150) {
          dom.exportModalInfo.textContent = "⚠ File ini berdurasi 5:42 (Full)! Untuk 1:31, pilih audio_payung_viral_populer.m4a";
          if (dom.exportAudioPathHint) dom.exportAudioPathHint.textContent = getPreferredAudioFilePath();
          dom.exportModal.hidden = false;
          return;
        }
        if (!needsJoined && dur > 0 && dur < 150) {
          dom.exportModalInfo.textContent = "⚠ File ini berdurasi 1:31! Untuk cut ini, pilih audio_payung_sync.m4a";
          if (dom.exportAudioPathHint) dom.exportAudioPathHint.textContent = getPreferredAudioFilePath();
          dom.exportModal.hidden = false;
          return;
        }
        startVideoExport(true);
      };
      if (dom.audioPlayer.readyState >= 1) {
        launch();
      } else {
        dom.audioPlayer.addEventListener("loadedmetadata", launch, { once: true });
      }
    });

    // Clean HUD Mode
    function toggleCleanHud(force) {
      state.hudHidden = typeof force === "boolean" ? force : !state.hudHidden;
      dom.appShell.classList.toggle("hud-hidden", state.hudHidden);
      dom.btnCleanHud.classList.toggle("active", state.hudHidden);
      if (state.hudHidden) showRestoreHintTemporarily();
      setTimeout(resizeCanvas, 50);
    }

    function showRestoreHintTemporarily() {
      dom.hudRestorePill.classList.add("visible");
      clearTimeout(state.hudHintTimer);
      state.hudHintTimer = setTimeout(() => {
        dom.hudRestorePill.classList.remove("visible");
      }, 2400);
    }

    dom.btnCleanHud.addEventListener("click", () => toggleCleanHud());
    dom.hudRestorePill.addEventListener("click", () => toggleCleanHud(false));
    document.addEventListener("mousemove", () => {
      if (state.hudHidden) showRestoreHintTemporarily();
    });

    dom.btnFullscreen.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });

    // Local Audio Upload override
    dom.btnLoadAudio.addEventListener("click", () => dom.audioInput.click());
    dom.audioInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (state.audioObjectUrl) URL.revokeObjectURL(state.audioObjectUrl);
      state.audioObjectUrl = URL.createObjectURL(file);
      state.activeAudioUrl = state.audioObjectUrl;
      state.pendingPlayAfterLoad = false;
      state.pendingSeekAfterLoad = null;
      state.isFileProtocolAudio = false;
      state.hasLocalAudio = true;
      dom.audioPlayer.src = state.audioObjectUrl;
      dom.audioPlayer.playbackRate = state.playbackRate;
      const cut = getActiveCut();
      dom.audioPlayer.addEventListener(
        "loadedmetadata",
        () => {
          dom.audioPlayer.currentTime = clamp(cut.start - state.syncOffset, 0, getCutMaxAudioDuration(cut));
        },
        { once: true }
      );
      dom.audioStatusBadge.textContent = "Audio: " + file.name;
      dom.btnLoadAudio.classList.add("active");
      setPlayState(true);
    });

    dom.audioPlayer.addEventListener("seeked", () => {
      state.audioAnchorVal = -1;
      state.audioAnchorMs = 0;
    });

    dom.audioPlayer.addEventListener("ended", () => {
      if (state.isRecording) {
        const recMature = state.recStartedAtMs > 0 && performance.now() - state.recStartedAtMs > 1200;
        if (!recMature) return;
        state.currentTime = getActiveCut().end;
        renderExportFrame(getEffectiveTime(), 1 / 30);
        stopVideoExport();
        return;
      }
      if (state.loopEnabled) {
        seekEffectiveTime(getActiveCut().start);
        setPlayState(true);
      } else {
        setPlayState(false);
      }
    });

    // Transport buttons
    dom.btnPlay.addEventListener("click", () => setPlayState(!state.isPlaying));
    dom.btnRestart.addEventListener("click", () => {
      state.pausedFullLookup = false;
      seekEffectiveTime(getActiveCut().start);
      setPlayState(true);
    });
    dom.btnSkipIntro.addEventListener("click", () => {
      const cut = getActiveCut();
      const firstInCutVocal = TRACK.lines.findIndex((l) => l.kind === "lyric" && isLineInCut(l, cut));
      const fallbackVocal = TRACK.lines.findIndex((l) => l.kind === "lyric");
      const targetIdx = firstInCutVocal >= 0 ? firstInCutVocal : fallbackVocal;
      if (targetIdx >= 0) jumpToLine(targetIdx, true);
    });
    dom.btnPrevLine.addEventListener("click", () => {
      const neighbors = getNeighborIndices(state.activeIndex, getActiveCut());
      const target = neighbors.prevIdx >= 0 ? neighbors.prevIdx : Math.max(0, state.activeIndex);
      jumpToLine(target, state.isPlaying);
    });
    dom.btnNextLine.addEventListener("click", () => {
      const neighbors = getNeighborIndices(state.activeIndex, getActiveCut());
      const target = neighbors.nextIdx >= 0 ? neighbors.nextIdx : Math.max(0, state.activeIndex);
      jumpToLine(target, state.isPlaying);
    });

    dom.lookupSearch.addEventListener("input", () => {
      buildLookupList(dom.lookupSearch.value);
    });

    // Scrub bar interactions relative to active cut
    function scrubFromPointer(clientX) {
      const rect = dom.scrubWrap.getBoundingClientRect();
      const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
      const cut = getActiveCut();
      const t = cut.start + ratio * (cut.end - cut.start);
      state.pausedFullLookup = !state.isPlaying;
      seekEffectiveTime(t);
    }

    dom.scrubWrap.addEventListener("pointerdown", (e) => {
      state.isScrubbing = true;
      dom.scrubWrap.setPointerCapture(e.pointerId);
      scrubFromPointer(e.clientX);
    });

    dom.scrubWrap.addEventListener("pointermove", (e) => {
      const rect = dom.scrubWrap.getBoundingClientRect();
      const ratio = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const cut = getActiveCut();
      const relSec = ratio * (cut.end - cut.start);
      dom.scrubHoverTime.style.left = (ratio * 100).toFixed(2) + "%";
      dom.scrubHoverTime.textContent = formatTime(relSec, true);
      if (state.isScrubbing) scrubFromPointer(e.clientX);
    });

    dom.scrubWrap.addEventListener("pointerup", () => {
      state.isScrubbing = false;
    });

    // Sync offset buttons
    dom.btnOffsetM5.addEventListener("click", () => adjustSyncOffset(-0.5));
    dom.btnOffsetM1.addEventListener("click", () => adjustSyncOffset(-0.1));
    dom.btnOffsetP1.addEventListener("click", () => adjustSyncOffset(0.1));
    dom.btnOffsetP5.addEventListener("click", () => adjustSyncOffset(0.5));
    if (dom.btnTapSync) {
      dom.btnTapSync.addEventListener("click", tapSyncToVocal);
    }
    dom.offsetReadout.addEventListener("click", () => applySyncOffsetValue(0));

    // Playback speed buttons
    document.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.playbackRate = parseFloat(btn.dataset.rate) || 1.0;
        dom.audioPlayer.playbackRate = state.playbackRate;
        document.querySelectorAll("[data-rate]").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.code === "Space") {
        e.preventDefault();
        setPlayState(!state.isPlaying);
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        state.pausedFullLookup = !state.isPlaying;
        seekEffectiveTime(getEffectiveAudioTime() - 2);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        state.pausedFullLookup = !state.isPlaying;
        seekEffectiveTime(getEffectiveAudioTime() + 2);
      } else if (e.code === "ArrowUp") {
        e.preventDefault();
        const neighbors = getNeighborIndices(state.activeIndex, getActiveCut());
        const target = neighbors.prevIdx >= 0 ? neighbors.prevIdx : Math.max(0, state.activeIndex);
        jumpToLine(target, state.isPlaying);
      } else if (e.code === "ArrowDown") {
        e.preventDefault();
        const neighbors = getNeighborIndices(state.activeIndex, getActiveCut());
        const target = neighbors.nextIdx >= 0 ? neighbors.nextIdx : Math.max(0, state.activeIndex);
        jumpToLine(target, state.isPlaying);
      } else if (e.key === "h" || e.key === "H") {
        toggleCleanHud();
      } else if (e.key === "f" || e.key === "F") {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      } else if (e.key === "r" || e.key === "R") {
        state.pausedFullLookup = false;
        seekEffectiveTime(getActiveCut().start);
        setPlayState(true);
      }
    });

    window.addEventListener("resize", resizeCanvas);
  }

  // ---------- Initialize ----------
  function init() {
    const isRenderMode =
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("render") === "1";

    if (!isRenderMode) {
      try {
        const savedOffset = localStorage.getItem("liveLyric_syncOffset_v8");
        if (savedOffset !== null) {
          const parsed = parseFloat(savedOffset);
          if (isFinite(parsed)) {
            state.syncOffset = clamp(Math.round(parsed * 10) / 10, -15, 15);
          }
        }
      } catch (_) {}
    }
    const initSign = state.syncOffset > 0 ? "+" : "";
    dom.offsetReadout.textContent = initSign + state.syncOffset.toFixed(1) + "s";

    initParticles();
    buildScrubTicks();
    buildSectionChips();
    buildScriptView();
    buildLookupList("");
    applyPalette(PALETTES.cyan);
    document.documentElement.style.setProperty("--glow-mult", String(state.glowMult));
    wireControls();

    if (isRenderMode) {
      document.body.classList.add("render-mode");
      state.hasLocalAudio = false;
      state.syncOffset = 0;
      state.isPlaying = true;
      state.isRecording = true;
      state.pausedFullLookup = false;

      window.__renderInit = (cutId) => {
        const found = TRACK.cuts.find((c) => c.id === (cutId || "cut1")) || TRACK.cuts[0];
        state.activeCutId = found.id;
        state.aspectMode = "9:16";
        dom.stageFrame.dataset.aspect = "9:16";
        state.viewMode = "focus";
        dom.stageFrame.dataset.view = "focus";
        state.pausedFullLookup = false;
        state.isPlaying = true;
        state.isRecording = true;
        state.syncOffset = 0;
        state.currentTime = found.start;
        state.activeIndex = -1;
        state.renderedFocusKey = null;
        state.renderedTypingSignature = "";
        state.cam.rx = 0;
        state.cam.ry = 0;
        state.cam.rz = 0;
        state.cam.tz = 28;
        state.cam.px = 0;
        state.cam.py = 0;
        state.cam.vx = 0;
        state.cam.vy = 0;
        state.cam.vz = 0;
        state.cam.vrx = 0;
        state.cam.vry = 0;
        state.cam.vrz = 0;
        state.cam.lastWordCount = 0;
        resizeCanvas();
        window.__renderStep(found.start, 1 / 30);
        return { start: found.start, end: found.end };
      };

      window.__renderStep = (audioSec, dtSec) => {
        const dt = dtSec || 1 / 30;
        state.currentTime = audioSec;
        const t = getEffectiveTime();
        renderFrameState(false);
        renderCanvas(t, dt);
        updateCamera3D(t, dt);
        if (focusNodes.activeCaretEl) {
          focusNodes.activeCaretEl.style.opacity = Math.floor(t * 2.5) % 2 === 0 ? "1" : "0.14";
        }
      };

      window.__renderInit("cut1");
      return;
    }

    loadDefaultUploadedAudio();
    renderFrameState(false);
    requestAnimationFrame(tick);
  }

  init();
})();
