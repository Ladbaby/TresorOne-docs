import React, {useCallback, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';

import AppMock from '../components/home/AppMock';
import FlowGraph from '../components/home/FlowGraph';
import {Mark} from '../components/marks';
import styles from '../components/home/styles.module.css';
import {
  IconArrowRight,
  IconBolt,
  IconChart,
  IconDownload,
  IconFlow,
  IconGithub,
  IconGlobe,
  IconKey,
  IconLayers,
  IconMonitor,
  IconPalette,
  IconPhone,
  IconPlug,
  IconRefresh,
  IconRoute,
  IconSearch,
  IconShield,
  IconSpark,
  IconSwap,
  IconTag,
  IconTerminal,
  IconTray,
  IconWallet,
} from '../components/home/Icons';

const DOCS = '/TresorOne-docs/docs';
const REPO = 'https://github.com/ladbaby/TresorOne';

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */

const PILLS = [
  {icon: <IconMonitor size={13} />, label: 'Windows · macOS · Linux'},
  {icon: <IconPhone size={13} />, label: 'iOS · Android'},
  {icon: <IconBolt size={13} />, label: 'One-click switch'},
  {icon: <IconGlobe size={13} />, label: 'Local & remote gateways'},
  {icon: <IconTray size={13} />, label: 'System tray'},
];

const STATS = [
  {icon: <IconSwap size={16} />, value: '1 tap', label: 'to hot-switch the model for any agent or app'},
  {icon: <IconLayers size={16} />, value: '5 platforms', label: 'Windows · macOS · Linux · iOS · Android'},
  {icon: <IconRefresh size={16} />, value: '45+ providers', label: 'in the official provider catalog'},
  {icon: <IconPlug size={16} />, value: '8+ plugins', label: 'ready-made in the official plugin library'},
];

const FEATURES = [
  {
    icon: <IconSwap size={20} />,
    title: 'Hot-switch models',
    body: 'One tap changes the model behind every app. No restarts, no config edits.',
  },
  {
    icon: <IconDownload size={20} />,
    title: 'Gateway in one click',
    body: 'Sets up a private gateway on your machine and connects to it automatically.',
  },
  {
    icon: <IconGlobe size={20} />,
    title: 'Every device, one gateway',
    body: 'Attach phones and desktops to the same gateway — providers, aliases, and balances stay in sync.',
  },
  {
    icon: <IconSpark size={20} />,
    title: 'Any LLM provider',
    body: 'Install providers in one click. Sign in your own ChatGPT or Grok accounts to use their subscriptions.',
  },
  {
    icon: <IconWallet size={20} />,
    title: 'Balances & usage windows',
    body: 'See what is left on every account before you run out.',
  },
  {
    icon: <IconFlow size={20} />,
    title: 'Token-flow dashboard',
    body: 'Watch tokens stream from apps to models, with charts and leaderboards over any date range.',
  },
  {
    icon: <IconSearch size={20} />,
    title: 'Live traffic inspector',
    body: 'Stream logs and open any request to read the exact payload your app sent.',
  },
  {
    icon: <IconPlug size={20} />,
    title: 'Rules & plugins',
    body: 'Transform requests and responses with installable plugins — hot-reloaded, no restarts.',
  },
  {
    icon: <IconPalette size={20} />,
    title: 'Themes & comfort',
    body: 'Light, dark, pure black. Palette picker, text size, haptics, launch options.',
  },
];

const STEPS = [
  {title: 'Install TresorOne', body: 'Grab the build for your platform — desktop installer or mobile APK.'},
  {title: 'Start your gateway', body: 'One click sets up a private gateway on this machine — or attach to one you already run on a server.'},
  {title: 'Add providers', body: 'Install from the catalog or fill in host, key, and formats by hand. Fetch Models discovers the catalog.'},
  {title: 'Define aliases', body: 'Map the names your apps send to any backend model — exact or regex, solo or grouped.'},
  {title: 'Point your apps', body: 'One base URL swap in Claude Code, Codex, OpenCode, and friends. Their config never changes again.'},
  {title: 'Switch, watch, tune', body: 'Hot-switch backends live, watch the token flow, inspect payloads, and check balances — all from one window.'},
];

type ProviderEntry = {label: string; mark: string; doc?: string};

type ProviderGroup = {label: string; items: ProviderEntry[]};

/**
 * The full built-in catalog, mirroring Tresor-providers/index.json.
 * `mark` is the icon-CDN slug (the "-color" suffix is dropped because Mark
 * probes both variants). An empty mark means the catalog ships a placeholder.
 * Entries with a `doc` link to their guide; the rest render as plain chips.
 */
const PROVIDER_GROUPS: ProviderGroup[] = [
  {
    label: 'Official vendor APIs',
    items: [
      {label: 'Alibaba Qwen', mark: 'qwen', doc: 'alibaba'},
      {label: 'Anthropic Claude API', mark: 'claude', doc: 'anthropic'},
      {label: 'Baidu Qianfan', mark: 'baiducloud'},
      {label: 'DeepSeek', mark: 'deepseek', doc: 'deepseek'},
      {label: 'Google Gemini API', mark: 'gemini', doc: 'google'},
      {label: 'Huawei Cloud MaaS', mark: 'huaweicloud'},
      {label: 'LongCat', mark: 'longcat'},
      {label: 'MiniMax', mark: 'minimax', doc: 'minimax'},
      {label: 'Mistral', mark: 'mistral'},
      {label: 'Moonshot Kimi', mark: 'kimi', doc: 'moonshot'},
      {label: 'OpenAI ChatGPT API', mark: 'openai', doc: 'openai'},
      {label: 'OpenAI ChatGPT subscription', mark: 'openai', doc: 'openai'},
      {label: 'StepFun', mark: 'stepfun'},
      {label: 'Tencent TokenHub', mark: 'tencentcloud', doc: 'tencent'},
      {label: 'Volcengine Ark', mark: 'volcengine'},
      {label: 'xAI Grok API', mark: 'grok', doc: 'xai'},
      {label: 'xAI Grok subscription', mark: 'grok', doc: 'xai'},
      // The catalog's own slug is `xiaomimimo`, but that mark is a wordmark
      // and unreadable at chip size; simple-icons has the Mi glyph instead.
      {label: 'Xiaomi MiMo', mark: 'xiaomi', doc: 'xiaomi'},
      {label: 'Z.ai GLM', mark: 'zai', doc: 'zai'},
    ],
  },
  {
    label: 'Gateways, relays, and compatible endpoints',
    items: [
      {label: '302.AI', mark: 'ai302'},
      {label: 'AiHubMix', mark: 'aihubmix'},
      {label: 'Amazon Bedrock', mark: 'bedrock'},
      {label: 'Amazon Bedrock (Mantle)', mark: 'bedrock'},
      {label: 'CherryIN', mark: 'cherrystudio'},
      {label: 'ClinePass', mark: 'cline'},
      {label: 'Command Code', mark: 'commandcode'},
      {label: 'Fireworks', mark: 'fireworks'},
      {label: 'Groq', mark: 'groq'},
      {label: 'Kilo Gateway', mark: 'kilocode'},
      {label: 'ModelScope', mark: 'modelscope'},
      {label: 'Nous Portal', mark: 'nousresearch'},
      {label: 'NVIDIA NIM', mark: 'nvidia', doc: 'nvidia'},
      {label: 'Ollama Cloud', mark: 'ollama'},
      {label: 'OpenAI-compatible endpoint', mark: 'openai'},
      {label: 'OpenCode Go', mark: 'opencode', doc: 'opencode'},
      {label: 'OpenCode Zen', mark: 'opencode', doc: 'opencode'},
      {label: 'OpenRouter', mark: 'openrouter'},
      {label: 'PipeLLM', mark: ''},
      {label: 'SiliconFlow', mark: 'siliconcloud'},
      {label: 'Together AI', mark: 'together'},
      {label: 'yylx', mark: ''},
    ],
  },
  {
    label: 'Self-hosted runtimes',
    items: [
      {label: 'LM Studio', mark: 'lmstudio'},
      {label: 'MLX-Serve', mark: ''},
      {label: 'Ollama', mark: 'ollama'},
      {label: 'oMLX', mark: ''},
    ],
  },
];

const PROVIDER_COUNT = PROVIDER_GROUPS.reduce((n, g) => n + g.items.length, 0);

type AppEntry = {label: string; doc: string; mark: string};

const APPS: AppEntry[] = [
  {label: 'Claude Code', doc: 'claude-code', mark: 'claudecode'},
  {label: 'Claude Desktop', doc: 'claude-desktop', mark: 'claude'},
  {label: 'Claude for M365', doc: 'claude-office', mark: 'claude'},
  {label: 'Codex', doc: 'codex', mark: 'codex'},
  {label: 'OpenCode', doc: 'opencode', mark: 'opencode'},
  {label: 'OpenClaw', doc: 'openclaw', mark: 'openclaw'},
  {label: 'WorkBuddy', doc: 'workbuddy', mark: 'workbuddy'},
];

const PLATFORMS = [
  {mark: 'windows', name: 'Windows', note: 'Installer & portable'},
  {mark: 'apple', name: 'macOS', note: 'Universal build'},
  {mark: 'linux', name: 'Linux', note: 'AppImage & deb'},
  {mark: 'ios', name: 'iOS', note: 'iPhone & iPad'},
  {mark: 'android', name: 'Android', note: 'APK, phone & tablet'},
];

const ENDPOINT_SNIPPET = `# every app keeps the model names it knows
ANTHROPIC_BASE_URL=http://127.0.0.1:11510
OPENAI_BASE_URL=http://127.0.0.1:11510/v1

# TresorOne shows the exact endpoint to use —
# a fresh local gateway picks a free loopback port.`;

/* ------------------------------------------------------------------ */
/* Small building blocks                                              */
/* ------------------------------------------------------------------ */

function CopyButton({text, label}: {text: string; label: string}) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(() => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(done);
    } else {
      done();
    }
  }, [text]);

  return (
    <button type="button" className={styles.copyBtn} onClick={copy} data-copied={copied}>
      {copied ? 'Copied' : label}
    </button>
  );
}

function SectionHead({
  eyebrow,
  icon,
  title,
  sub,
}: {
  eyebrow: string;
  icon: React.ReactNode;
  title: string;
  sub?: string;
}) {
  return (
    <div className={styles.sectionHead}>
      <span className={styles.eyebrow}>
        {icon}
        {eyebrow}
      </span>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {sub ? <p className={styles.sectionSub}>{sub}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

function HomePage() {
  const {siteConfig} = useDocusaurusContext();
  const logoUrl = useBaseUrl('/img/logo.png');

  return (
    <Layout title="Every model. Every app. One tap away." description={siteConfig.tagline as string}>
      <div className={styles.page}>
        {/* layered background (static — the motion lives in the flow graph) */}
        <div className={styles.bg} aria-hidden="true">
          <div className={styles.bgAurora} />
          <div className={styles.bgGrid} />
          <div className={styles.bgHorizon} />
        </div>

        {/* ------------------------------------------------ hero */}
        <section className={styles.hero}>
          <div className={styles.shell}>
            <div className={styles.heroInner}>
              <div className={styles.logoTile}>
                <img className={styles.logo} src={logoUrl} alt="TresorOne" width={68} height={68} />
              </div>

              <h1 className={styles.heroTitle}>
                Every model. Every app. <span>One tap away.</span>
              </h1>

              <p className={styles.heroSub}>
                TresorOne is your personal LLM gateway with a native app on every device. Your
                apps talk to it; it routes each request to whichever provider and model you
                choose — and you switch that choice live, watch tokens flow, and keep an eye on
                your balances.
              </p>

              <div className={styles.heroActions}>
                <Link className={`${styles.btn} ${styles.btnPrimary}`} href={`${DOCS}/user/getting-started/installation`}>
                  Get started
                  <IconArrowRight size={16} />
                </Link>
                <Link className={`${styles.btn} ${styles.btnGhost}`} href={REPO}>
                  <IconGithub size={16} />
                  Star on GitHub
                </Link>
              </div>

              <div className={styles.pills}>
                {PILLS.map((p) => (
                  <span className={styles.pill} key={p.label}>
                    {p.icon}
                    {p.label}
                  </span>
                ))}
              </div>
            </div>

            {/* the concept, at a glance: clients → TresorOne → providers → models */}
            <div className={styles.graphWrap}>
              <FlowGraph />
            </div>
            <p className={styles.graphCaption}>
              This is what TresorOne does: every app on every device sends requests to one place,
              and TresorOne routes them to the provider and model you picked — translating API
              formats on the way. Hover any node to trace its route.
            </p>

            <div className={styles.stats}>
              {STATS.map((s) => (
                <div className={styles.stat} key={s.value + s.label}>
                  <div className={styles.statHead}>
                    <span className={styles.statIcon}>{s.icon}</span>
                    <span className={styles.statValue}>{s.value}</span>
                  </div>
                  <div className={styles.statLabel}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ live demo */}
        <section className={styles.section}>
          <div className={styles.shell}>
            <SectionHead
              eyebrow="Try it"
              icon={<IconSwap size={13} />}
              title="Switching a model is literally one tap"
              sub="A live demo of the Aliases screen. Your app keeps asking for claude-sonnet — click a card and watch the request land somewhere else."
            />
            <div className={styles.mockWrap}>
              <AppMock />
            </div>
            <p className={styles.mockHint}>
              No app restarts, no config edits — the next request just goes to the new backend.
            </p>
          </div>
        </section>

        {/* ------------------------------------------------ features */}
        <section className={styles.section}>
          <div className={styles.shell}>
            <SectionHead
              eyebrow="Capabilities"
              icon={<IconBolt size={13} />}
              title="Everything you need to run your own LLM gateway"
              sub="Routing, accounts, observability, and customization — in one app, on any screen."
            />
            <div className={styles.features}>
              {FEATURES.map((f) => (
                <div className={styles.card} key={f.title}>
                  <span className={styles.cardIcon}>{f.icon}</span>
                  <div className={styles.cardTitle}>{f.title}</div>
                  <p className={styles.cardBody}>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ workflow */}
        <section className={styles.section}>
          <div className={styles.shell}>
            <SectionHead
              eyebrow="Workflow"
              icon={<IconRoute size={13} />}
              title="From install to hot-switch in six steps"
              sub="No terminal required at any point. The only file you edit is your app's base URL — once."
            />

            <div className={styles.split}>
              <div className={styles.panel}>
                <h3 className={styles.panelTitle}>
                  <IconRoute size={16} />
                  The path
                </h3>
                <p className={styles.panelSub}>
                  Each step is a screen in the app, and every screen works the same on desktop and
                  mobile.
                </p>
                <ol className={styles.steps}>
                  {STEPS.map((s, i) => (
                    <li className={styles.step} key={s.title}>
                      <span className={styles.stepNum}>{i + 1}</span>
                      <span className={styles.stepBody}>
                        <strong>{s.title}</strong>
                        <span>{s.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.panel}>
                <h3 className={styles.panelTitle}>
                  <IconTerminal size={16} />
                  One endpoint, every app
                </h3>
                <p className={styles.panelSub}>
                  Your apps keep their model names and their config. TresorOne tells you exactly
                  which endpoint to paste, then resolves everything behind it.
                </p>
                <pre className={styles.code}>
                  <span className={styles.c}>{'# every app keeps the model names it knows'}</span>
                  {'\n'}
                  <span className={styles.k}>ANTHROPIC_BASE_URL</span>
                  {'='}
                  <span className={styles.s}>http://127.0.0.1:11510</span>
                  {'\n'}
                  <span className={styles.k}>OPENAI_BASE_URL</span>
                  {'='}
                  <span className={styles.s}>http://127.0.0.1:11510/v1</span>
                  {'\n\n'}
                  <span className={styles.c}>{'# TresorOne shows the exact endpoint to use —'}</span>
                  {'\n'}
                  <span className={styles.c}>{'# a fresh local gateway picks a free loopback port.'}</span>
                </pre>
                <div className={styles.copyRow}>
                  <CopyButton text={ENDPOINT_SNIPPET} label="Copy endpoint example" />
                </div>

                <h3 className={styles.panelTitle} style={{marginTop: '26px'}}>
                  <IconShield size={16} />
                  Your gateway, your choice
                </h3>
                <p className={styles.panelSub}>
                  Run a private gateway right on this machine, or attach to one anywhere — a home
                  server, a VPS, a teammate's box. Every device shares the same providers,
                  aliases, and balances. Switch freely; your saved connections and theme come
                  along.
                </p>
                <div className={styles.chips}>
                  <Link className={styles.chip} href={`${DOCS}/user/getting-started/connection-modes`}>
                    <IconGlobe size={13} />
                    Connection modes
                  </Link>
                  <Link className={styles.chip} href={`${DOCS}/user/reference/settings`}>
                    <IconKey size={13} />
                    Settings &amp; gateway core
                  </Link>
                  <Link className={styles.chip} href={`${DOCS}/user/reference/stats`}>
                    <IconChart size={13} />
                    Dashboard tour
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ coverage */}
        <section className={styles.section}>
          <div className={styles.shell}>
            <SectionHead
              eyebrow="Coverage"
              icon={<IconGlobe size={13} />}
              title="Providers and apps, already wired up"
              sub="Step-by-step guides for every major vendor and every popular coding agent — written for TresorOne, with no CLI detours."
            />
            <div className={styles.panel} style={{marginBottom: '20px'}}>
              <h3 className={styles.panelTitle}>
                <IconLayers size={16} />
                Add LLMs
                <span className={styles.countBadge}>{PROVIDER_COUNT} providers</span>
              </h3>
              <p className={styles.panelSub}>
                The full built-in catalog — install any entry with one click. Highlighted entries
                have a step-by-step guide for keys, coding-plan endpoints, and OAuth sign-in.
              </p>
              {PROVIDER_GROUPS.map((group) => (
                <div className={styles.chipGroup} key={group.label}>
                  <div className={styles.chipGroupLabel}>
                    {group.label}
                    <span className={styles.chipGroupCount}>{group.items.length}</span>
                  </div>
                  <div className={styles.chips}>
                    {group.items.map((p) => {
                      const content = (
                        <>
                          {p.mark ? <Mark name={p.mark} size={14} className={styles.chipMark} /> : null}
                          {p.label}
                        </>
                      );
                      return p.doc ? (
                        <Link className={styles.chip} key={p.label} href={`${DOCS}/user/providers/${p.doc}`}>
                          {content}
                        </Link>
                      ) : (
                        <span className={styles.chip} key={p.label}>
                          {content}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>
                <IconPlug size={16} />
                Configure LLM apps
                <span className={styles.countBadge}>{APPS.length} guides</span>
              </h3>
              <p className={styles.panelSub}>
                Keep the client experience, swap the model underneath — one base-URL edit, then
                hot-switch from TresorOne forever after.
              </p>
              <div className={styles.chips}>
                {APPS.map((a) => (
                  <Link className={styles.chip} key={a.label} href={`${DOCS}/user/llm-apps/${a.doc}`}>
                    <Mark name={a.mark} size={14} className={styles.chipMark} />
                    {a.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ platforms */}
        <section className={styles.section}>
          <div className={styles.shell}>
            <SectionHead
              eyebrow="Everywhere"
              icon={<IconMonitor size={13} />}
              title="One codebase, five platforms"
              sub="A master-detail workspace on wide screens, a focused bottom-nav app on phones — the same features either way."
            />
            <div className={styles.platforms}>
              {PLATFORMS.map((p) => (
                <div className={styles.platform} key={p.name}>
                  <Mark name={p.mark} size={26} className={styles.platformMark} />
                  <span className={styles.platformName}>{p.name}</span>
                  <span className={styles.platformNote}>{p.note}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ cta */}
        <section className={styles.section} style={{paddingTop: 0}}>
          <div className={styles.shell}>
            <div className={styles.cta}>
              <h2 className={styles.ctaTitle}>Your models. Your keys. Your rules.</h2>
              <p className={styles.ctaSub}>
                Install TresorOne, start your gateway, and point your apps at one endpoint. From then
                on, switching a model is a tap — on any screen you happen to be holding.
              </p>
              <div className={styles.ctaActions}>
                <Link
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  href={`${DOCS}/user/getting-started/installation`}>
                  Read the installation guide
                  <IconArrowRight size={16} />
                </Link>
                <Link className={`${styles.btn} ${styles.btnGhost}`} href={`${DOCS}/user/getting-started/intro`}>
                  <IconSpark size={16} />
                  How it works
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default function Home() {
  return <HomePage />;
}