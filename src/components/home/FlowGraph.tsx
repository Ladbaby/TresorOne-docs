/**
 * The token-flow graph, ported from TresorOne's own Dashboard renderer
 * (lib/widgets/token_flow_graph.dart) so the homepage shows the same chart the
 * app draws: gradient ribbons that fade towards the hub and firm up towards
 * the models, bold state bars at the hub and provider stages, ribbons clipped
 * to the hub ring, and the app's label treatment (icon beside the name, muted
 * count beneath, laptop glyphs for client IPs).
 *
 * Hovering a node traces its route; nothing animates while idle.
 */

import React, {useMemo, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {Mark} from '../marks';
import styles from './styles.module.css';

/* ------------------------------------------------------------------ */
/* Data — tokens, mirroring the app's dashboard scale                  */
/* ------------------------------------------------------------------ */

type ClientDef = {id: string; label: string; mark?: string};
type ProviderDef = {id: string; label: string; mark: string};
type ModelDef = {id: string; label: string; provider: string; muted?: boolean};

/** [client id, provider id, model id, tokens in the last 24h] */
type FlowDef = [string, string, string, number];

const CLIENTS: ClientDef[] = [
  {id: 'claudecode', label: 'Claude Code', mark: 'claudecode'},
  {id: 'codex', label: 'Codex', mark: 'codex'},
  {id: 'opencode', label: 'OpenCode', mark: 'opencode'},
  {id: 'openclaw', label: 'OpenClaw', mark: 'openclaw'},
  {id: 'workbuddy', label: 'WorkBuddy', mark: 'workbuddy'},
];

const PROVIDERS: ProviderDef[] = [
  {id: 'anthropic', label: 'Anthropic', mark: 'claude'},
  {id: 'openai', label: 'OpenAI', mark: 'openai'},
  {id: 'deepseek', label: 'DeepSeek', mark: 'deepseek'},
  {id: 'llamacpp', label: 'llama.cpp', mark: ''},
];

const MODELS: ModelDef[] = [
  {id: 'claude-sonnet', label: 'claude-sonnet-5', provider: 'anthropic'},
  {id: 'claude-opus', label: 'claude-opus-4', provider: 'anthropic'},
  {id: 'gpt-4o', label: 'gpt-4o', provider: 'openai'},
  {id: 'deepseek-chat', label: 'deepseek-chat', provider: 'deepseek'},
  {id: 'qwen', label: 'qwen3.6:27b', provider: 'llamacpp'},
  {id: 'gemma', label: 'gemma4:e4b', provider: 'llamacpp'},
];

const FLOWS: FlowDef[] = [
  ['claudecode', 'anthropic', 'claude-sonnet', 6_900_000],
  ['claudecode', 'anthropic', 'claude-opus', 2_400_000],
  ['claudecode', 'deepseek', 'deepseek-chat', 3_500_000],
  ['codex', 'openai', 'gpt-4o', 5_100_000],
  ['codex', 'llamacpp', 'qwen', 2_200_000],
  ['codex', 'deepseek', 'deepseek-chat', 1_100_000],
  ['opencode', 'openai', 'gpt-4o', 1_800_000],
  ['opencode', 'llamacpp', 'gemma', 1_300_000],
  ['openclaw', 'deepseek', 'deepseek-chat', 1_900_000],
  ['openclaw', 'anthropic', 'claude-sonnet', 700_000],
  ['workbuddy', 'openai', 'gpt-4o', 640_000],
];

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */

const W = 1240;
const H = 600;
const CY = 252;
const PPU = 0.0000098; // pixels per token — shared by every column

const X = {
  clientLabel: 148, // right edge of the client name
  clientIcon: 160,
  clientBar: 210, // ribbons start here, flat vertical cut
  hub: 470,
  providerBar: 780,
  providerValue: 766, // right-aligned counts, left of the bar
  providerIcon: 794,
  modelBar: 1000,
  modelIcon: 1012,
  modelLabel: 1040,
};

const GAP = {client: 34, provider: 30, model: 30, hubBand: 5, band: 3};

const HUB_R = 36;
const HUB_CLEARANCE = 2;
const MARK = 18;
const ICON_BOX = 26;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

type Band = {y: number; h: number};

function layout(values: number[], top: number, gap: number): {bands: Band[]; height: number} {
  let cursor = top;
  const bands = values.map((v) => {
    const h = Math.max(v * PPU, 2);
    const band = {y: cursor + gap / 2, h};
    cursor += h + gap;
    return band;
  });
  return {bands, height: cursor - top - (values.length ? gap : 0)};
}

function centered(values: number[], gap: number) {
  const spread = layout(values, 0, gap);
  return layout(values, CY - spread.height / 2, gap);
}

/**
 * Closed ribbon between two vertical cuts. Control points at 45% of the span,
 * exactly as the app's `_strand` — the homepage curve and the app curve are
 * the same curve.
 */
function ribbon(x0: number, y0: number, h0: number, x1: number, y1: number, h1: number): string {
  const c1 = x0 + (x1 - x0) * 0.45;
  const c2 = x1 - (x1 - x0) * 0.45;
  return [
    `M${x0},${y0}`,
    `C${c1},${y0} ${c2},${y1} ${x1},${y1}`,
    `L${x1},${y1 + h1}`,
    `C${c2},${y1 + h1} ${c1},${y0 + h0} ${x0},${y0 + h0}`,
    'Z',
  ].join(' ');
}

function fmt(v: number): string {
  if (v >= 1_000_000) {
    const m = v / 1_000_000;
    return `${m >= 100 ? Math.round(m) : Number(m.toFixed(1))}M`;
  }
  if (v >= 1000) {
    const k = v / 1000;
    return `${k >= 100 ? Math.round(k) : Number(k.toFixed(1))}K`;
  }
  return String(v);
}

function sumFlows(predicate: (f: FlowDef) => boolean): number {
  return FLOWS.filter(predicate).reduce((s, f) => s + f[3], 0);
}

/** Laptop glyph for client IPs, matching Icons.laptop_mac_outlined. */
function Laptop({x, y}: {x: number; y: number}) {
  return (
    <g transform={`translate(${x},${y})`} className={styles.laptop} aria-hidden="true">
      <rect x={1} y={1.5} width={14} height={9.5} rx={1.5} />
      <path d="M0 13.5h16" />
    </g>
  );
}

/**
 * Provider mark in a white rounded square, as the app renders vendor icons on
 * the flow. An empty mark falls back to initials.
 */
function IconBox({name, label, x, y}: {name: string; label: string; x: number; y: number}) {
  const initials = (
    <span className={styles.markFallback} style={{fontSize: 10}}>
      {label.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase()}
    </span>
  );
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={ICON_BOX}
        height={ICON_BOX}
        rx={7}
        className={styles.providerChip}
      />
      <foreignObject
        x={x + (ICON_BOX - MARK) / 2}
        y={y + (ICON_BOX - MARK) / 2}
        width={MARK}
        height={MARK}
        className={styles.markBox}>
        <Mark name={name} size={MARK} fallback={initials} />
      </foreignObject>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

type RibbonDef = {
  key: string;
  d: string;
  kind: 'in' | 'out' | 'link';
  clientId: string;
  providerId: string;
  modelId: string;
};

export default function FlowGraph(): React.ReactElement {
  const logoUrl = useBaseUrl('/img/logo.png');
  const [hover, setHover] = useState<string | null>(null);

  const graph = useMemo(() => {
    const clientTotals = CLIENTS.map((c) => sumFlows((f) => f[0] === c.id));
    const providerTotals = PROVIDERS.map((p) => sumFlows((f) => f[1] === p.id));
    const modelTotals = MODELS.map((m) =>
      m.muted ? sumFlows((f) => f[2] === 'other') : sumFlows((f) => f[2] === m.id),
    );
    const total = clientTotals.reduce((a, b) => a + b, 0);

    const clientLay = centered(clientTotals, GAP.client);
    const providerLay = centered(providerTotals, GAP.provider);
    const modelLay = centered(modelTotals, GAP.model);

    // Shared trunk through the hub: both sides fill exactly the same band, so
    // the conjunction reads as one node — the app's trunkHeight rule.
    const natural = Math.max(
      clientTotals.reduce((a, b) => a + b, 0) * PPU,
      providerTotals.reduce((a, b) => a + b, 0) * PPU,
    );
    const trunkH = Math.min(Math.max(natural, H * 0.5), H - 60);
    const hubIn = centered(clientTotals, GAP.hubBand);
    const hubOut = centered(providerTotals, GAP.hubBand);
    // Re-scale both fans into the shared trunk height.
    const rescale = (bands: Band[], gap: number): Band[] => {
      const sum = bands.reduce((s, b) => s + b.h, 0);
      const usable = trunkH - gap * (bands.length - 1);
      const scale = sum > 0 ? usable / sum : 1;
      let y = CY - trunkH / 2;
      return bands.map((b) => {
        const h = b.h * scale;
        const out = {y, h};
        y += h + gap;
        return out;
      });
    };
    const trunkIn = rescale(hubIn.bands, GAP.hubBand);
    const trunkOut = rescale(hubOut.bands, GAP.hubBand);

    const ribbons: RibbonDef[] = [];

    // clients → hub (grey, fading towards the hub)
    CLIENTS.forEach((c, i) => {
      const node = clientLay.bands[i];
      const band = trunkIn[i];
      ribbons.push({
        key: `ch-${c.id}`,
        kind: 'in',
        clientId: c.id,
        providerId: '',
        modelId: '',
        d: ribbon(X.clientBar, node.y, node.h, X.hub, band.y, band.h),
      });
    });

    // hub → providers (blue, firming up)
    PROVIDERS.forEach((p, i) => {
      const node = providerLay.bands[i];
      const band = trunkOut[i];
      ribbons.push({
        key: `hp-${p.id}`,
        kind: 'out',
        clientId: '',
        providerId: p.id,
        modelId: '',
        d: ribbon(X.hub, band.y, band.h, X.providerBar, node.y, node.h),
      });
    });

    // providers → models: one ribbon per real link, slices packed in order
    const outUsed = new Map<string, number>();
    const inUsed = new Map<string, number>();
    FLOWS.forEach(([cid, pid, mid, v], i) => {
      const pi = PROVIDERS.findIndex((p) => p.id === pid);
      const mi = MODELS.findIndex((m) => (m.muted ? mid === 'other' : m.id === mid));
      if (pi < 0 || mi < 0) return;
      const pBand = providerLay.bands[pi];
      const mBand = modelLay.bands[mi];
      const pTotal = providerTotals[pi];
      const mTotal = modelTotals[mi];
      const pOff = outUsed.get(pid) ?? 0;
      const mOff = inUsed.get(mid) ?? 0;
      const h0 = (pBand.h * v) / pTotal;
      const h1 = (mBand.h * v) / mTotal;
      ribbons.push({
        key: `pm-${i}`,
        kind: 'link',
        clientId: cid,
        providerId: pid,
        modelId: mid,
        d: ribbon(
          X.providerBar,
          pBand.y + (pBand.h * pOff) / pTotal,
          h0,
          X.modelBar,
          mBand.y + (mBand.h * mOff) / mTotal,
          h1,
        ),
      });
      outUsed.set(pid, pOff + v);
      inUsed.set(mid, mOff + v);
    });

    return {
      total,
      trunkH,
      clients: CLIENTS.map((c, i) => ({def: c, value: clientTotals[i], ...clientLay.bands[i]})),
      providers: PROVIDERS.map((p, i) => ({def: p, value: providerTotals[i], ...providerLay.bands[i]})),
      models: MODELS.map((m, i) => ({
        def: m,
        value: modelTotals[i],
        provider: PROVIDERS.find((p) => p.id === m.provider),
        ...modelLay.bands[i],
      })),
      ribbons,
      providerSpan: providerLay.height,
      providerTop: providerLay.bands[0].y,
    };
  }, []);

  /* ---- hover relationships ---- */
  const related = useMemo(() => {
    if (!hover) return null;
    const [kind, id] = hover.split(':');
    if (kind === 'hub') {
      return null; // hub traces everything: no dimming
    }
    const rows = FLOWS.filter((f) =>
      kind === 'client' ? f[0] === id : kind === 'provider' ? f[1] === id : f[2] === id,
    );
    return {
      clients: new Set(rows.map((r) => r[0])),
      providers: new Set(rows.map((r) => r[1])),
      models: new Set(rows.map((r) => r[2])),
    };
  }, [hover]);

  const ribbonClass = (r: RibbonDef): string => {
    const cls = [
      styles.ribbon,
      r.kind === 'in' ? styles.ribbonIn : r.kind === 'out' ? styles.ribbonOut : styles.ribbonLink,
    ];
    if (related) {
      const hit =
        (r.clientId && related.clients.has(r.clientId)) ||
        (r.providerId && related.providers.has(r.providerId)) ||
        (r.modelId && related.models.has(r.modelId));
      // A client trace lights its own links end to end; a provider/model trace
      // lights every ribbon touching it.
      const strict =
        r.kind === 'link' && r.clientId
          ? related.clients.has(r.clientId) &&
            (related.providers.has(r.providerId) || related.models.has(r.modelId))
          : hit;
      cls.push(strict ? styles.ribbonActive : styles.ribbonDim);
    }
    return cls.join(' ');
  };

  const nodeClass = (kind: 'client' | 'provider' | 'model', id: string): string => {
    if (!related) return styles.node;
    const set = kind === 'client' ? related.clients : kind === 'provider' ? related.providers : related.models;
    return [styles.node, set.has(id) ? '' : styles.nodeDim].filter(Boolean).join(' ');
  };

  const bind = (key: string) => ({
    onMouseEnter: () => setHover(key),
    onMouseLeave: () => setHover(null),
  });

  return (
    <div className={styles.graphCard}>
      <div className={styles.graphMeta}>
        <span className={styles.graphMetaLabel}>
          <span className={styles.graphDot} />
          Token flow &mdash; {fmt(graph.total)} tokens in the last 24 hours
        </span>
        <span className={styles.graphHint}>
          <span className={styles.hintPointer}>hover a node to trace its route</span>
          <span className={styles.hintTouch}>swipe to explore &middot; tap a node to trace it</span>
        </span>
      </div>

      <div className={styles.graphScroll}>
        <svg
          className={styles.graphSvg}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-labelledby="t1-flow-title t1-flow-desc">
          <title id="t1-flow-title">TresorOne token flow</title>
          <desc id="t1-flow-desc">
            Five client apps send tokens through TresorOne, which routes them to four
            providers and six models.
          </desc>

          <defs>
            {/* Opacity ramps exactly as the app paints them: inbound grey
                0.35 → 0.10, outbound blue 0.10 → 0.225, links 0.225 → 0.35. */}
            <linearGradient id="t1-grad-in" x1={X.clientBar} y1="0" x2={X.hub} y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" className={styles.stopIn} stopOpacity={0.35} />
              <stop offset="1" className={styles.stopIn} stopOpacity={0.1} />
            </linearGradient>
            <linearGradient id="t1-grad-out" x1={X.hub} y1="0" x2={X.providerBar} y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" className={styles.stopOut} stopOpacity={0.1} />
              <stop offset="1" className={styles.stopOut} stopOpacity={0.225} />
            </linearGradient>
            <linearGradient id="t1-grad-link" x1={X.providerBar} y1="0" x2={X.modelBar} y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" className={styles.stopOut} stopOpacity={0.225} />
              <stop offset="1" className={styles.stopOut} stopOpacity={0.35} />
            </linearGradient>
            {/* Ribbons stop against the hub ring's silhouette, not a straight
                vertical edge — the app clips to the circle for the same reason. */}
            <clipPath id="t1-hub-clip">
              <path
                clipRule="evenodd"
                d={`M0,0 H${W} V${H} H0 Z M${X.hub - HUB_R - HUB_CLEARANCE},${CY} a${HUB_R + HUB_CLEARANCE},${HUB_R + HUB_CLEARANCE} 0 1,0 ${(HUB_R + HUB_CLEARANCE) * 2},0 a${HUB_R + HUB_CLEARANCE},${HUB_R + HUB_CLEARANCE} 0 1,0 -${(HUB_R + HUB_CLEARANCE) * 2},0 Z`}
              />
            </clipPath>
            <clipPath id="t1-logo-clip">
              <circle cx={X.hub} cy={CY} r={HUB_R - 4} />
            </clipPath>
          </defs>

          {/* dashed hairline through the hub */}
          <line x1={X.hub} x2={X.hub} y1={12} y2={H - 44} className={styles.guideLine} />

          {/* ribbons */}
          <g clipPath="url(#t1-hub-clip)">
            {graph.ribbons.map((r) => (
              <path key={r.key} d={r.d} className={ribbonClass(r)} />
            ))}

            {/* state bars: one continuous bold line per stage */}
            <rect
              x={X.hub - 2.5}
              y={CY - graph.trunkH / 2}
              width={5}
              height={graph.trunkH}
              rx={2.5}
              className={styles.stateBar}
            />
            <rect
              x={X.providerBar - 2.5}
              y={graph.providerTop}
              width={5}
              height={graph.providerSpan}
              rx={2.5}
              className={styles.stateBar}
            />
          </g>

          {/* clients: brand mark + name, muted count beneath */}
          <g>
            {graph.clients.map((n) => (
              <g key={n.def.id} className={nodeClass('client', n.def.id)} {...bind(`client:${n.def.id}`)}>
                <text x={X.clientLabel} y={n.y + n.h / 2 - 1} textAnchor="end" className={styles.clientName}>
                  {n.def.label}
                </text>
                <text x={X.clientLabel} y={n.y + n.h / 2 + 15} textAnchor="end" className={styles.nodeValue}>
                  {fmt(n.value)}
                </text>
                {n.def.mark ? (
                  <foreignObject
                    x={X.clientIcon}
                    y={n.y + n.h / 2 - 9}
                    width={MARK}
                    height={MARK}
                    className={styles.markBox}>
                    <Mark name={n.def.mark} size={MARK} fallback={<Laptop x={0} y={0} />} />
                  </foreignObject>
                ) : (
                  <Laptop x={X.clientIcon} y={n.y + n.h / 2 - 8} />
                )}
                {/* generous invisible hit area */}
                <rect x={30} y={n.y - 8} width={X.clientBar - 30} height={n.h + 16} fill="transparent" />
              </g>
            ))}
          </g>

          {/* hub: the TresorOne mark in a ring */}
          <g className={styles.node} {...bind('hub')}>
            <circle cx={X.hub} cy={CY} r={HUB_R + 8} className={styles.hubHalo} />
            <circle cx={X.hub} cy={CY} r={HUB_R} className={styles.hubDisc} />
            <image
              href={logoUrl}
              x={X.hub - (HUB_R - 4)}
              y={CY - (HUB_R - 4)}
              width={(HUB_R - 4) * 2}
              height={(HUB_R - 4) * 2}
              clipPath="url(#t1-logo-clip)"
              preserveAspectRatio="xMidYMid slice"
            />
            <circle cx={X.hub} cy={CY} r={HUB_R} className={styles.hubRing} />
            <text x={X.hub} y={CY + graph.trunkH / 2 + 22} textAnchor="middle" className={styles.nodeValue}>
              {fmt(graph.total)}
            </text>
          </g>

          {/* providers: count left of the bar, icon in a white box right of it */}
          <g>
            {graph.providers.map((p) => (
              <g key={p.def.id} className={nodeClass('provider', p.def.id)} {...bind(`provider:${p.def.id}`)}>
                <text x={X.providerValue} y={p.y + p.h / 2 + 4} textAnchor="end" className={styles.nodeValue}>
                  {fmt(p.value)}
                </text>
                <IconBox
                  name={p.def.mark}
                  label={p.def.label}
                  x={X.providerIcon}
                  y={p.y + p.h / 2 - ICON_BOX / 2}
                />
                <rect x={X.providerValue - 70} y={p.y - 6} width={110 + ICON_BOX} height={p.h + 12} fill="transparent" />
              </g>
            ))}
          </g>

          {/* models: icon box, name, muted count beneath */}
          <g>
            {graph.models.map((m) =>
              m.def.muted ? (
                <g key={m.def.id} className={nodeClass('model', 'other')} {...bind('model:other')}>
                  <text x={X.modelIcon} y={m.y + m.h / 2 + 4} className={styles.otherName}>
                    Other
                  </text>
                  <text x={X.modelIcon + 46} y={m.y + m.h / 2 + 4} className={styles.nodeValue}>
                    {fmt(m.value)}
                  </text>
                  <rect x={X.modelIcon - 6} y={m.y - 6} width={140} height={m.h + 12} fill="transparent" />
                </g>
              ) : (
                <g key={m.def.id} className={nodeClass('model', m.def.id)} {...bind(`model:${m.def.id}`)}>
                  <IconBox
                    name={m.provider?.mark ?? ''}
                    label={m.provider?.label ?? m.def.label}
                    x={X.modelIcon}
                    y={m.y + m.h / 2 - ICON_BOX / 2}
                  />
                  <text x={X.modelLabel} y={m.y + m.h / 2 - 1} className={styles.modelName}>
                    {m.def.label}
                  </text>
                  <text x={X.modelLabel} y={m.y + m.h / 2 + 15} className={styles.nodeValue}>
                    {fmt(m.value)}
                  </text>
                  <rect x={X.modelIcon - 6} y={m.y - 8} width={W - X.modelIcon - 10} height={Math.max(m.h + 16, 34)} fill="transparent" />
                </g>
              ),
            )}
          </g>

          {/* axis */}
          <g className={styles.axis}>
            <text x={X.clientBar - 60} y={H - 14}>Clients</text>
            <text x={X.hub} y={H - 14}>TresorOne</text>
            <text x={X.providerBar + 20} y={H - 14}>Providers</text>
            <text x={X.modelBar + 60} y={H - 14}>Models</text>
          </g>
        </svg>
      </div>
    </div>
  );
}