import React, {useCallback, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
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

// Docusaurus prepends baseUrl and the active locale to internal links, so
// this stays relative to the site root.
const DOCS = '/docs';
const REPO = 'https://github.com/ladbaby/TresorOne';

/* ------------------------------------------------------------------ */
/* Data                                                               */
/* ------------------------------------------------------------------ */

/**
 * Copy is wrapped in `<Translate>` so `docusaurus write-translations` picks it
 * up; vendor/product names stay untranslated plain strings.
 */
const PILLS = [
  {
    icon: <IconMonitor size={13} />,
    label: <Translate id="home.pill.desktop">Windows · macOS · Linux</Translate>,
  },
  {
    icon: <IconPhone size={13} />,
    label: <Translate id="home.pill.mobile">iOS · Android</Translate>,
  },
  {
    icon: <IconBolt size={13} />,
    label: <Translate id="home.pill.switch">One-click switch</Translate>,
  },
  {
    icon: <IconGlobe size={13} />,
    label: <Translate id="home.pill.gateways">Local &amp; remote gateways</Translate>,
  },
  {
    icon: <IconTray size={13} />,
    label: <Translate id="home.pill.tray">System tray</Translate>,
  },
];

const STATS = [
  {
    icon: <IconSwap size={16} />,
    value: <Translate id="home.stat.tap.value">1 tap</Translate>,
    label: (
      <Translate id="home.stat.tap.label">to hot-switch the model for any agent or app</Translate>
    ),
  },
  {
    icon: <IconLayers size={16} />,
    value: <Translate id="home.stat.platforms.value">5 platforms</Translate>,
    label: (
      <Translate id="home.stat.platforms.label">Windows · macOS · Linux · iOS · Android</Translate>
    ),
  },
  {
    icon: <IconRefresh size={16} />,
    value: <Translate id="home.stat.providers.value">45+ providers</Translate>,
    label: <Translate id="home.stat.providers.label">in the official provider catalog</Translate>,
  },
  {
    icon: <IconPlug size={16} />,
    value: <Translate id="home.stat.plugins.value">8+ plugins</Translate>,
    label: (
      <Translate id="home.stat.plugins.label">ready-made in the official plugin library</Translate>
    ),
  },
];

const FEATURES = [
  {
    key: 'switch',
    icon: <IconSwap size={20} />,
    title: <Translate id="home.feature.switch.title">Hot-switch models</Translate>,
    body: (
      <Translate id="home.feature.switch.body">
        One tap changes the model behind every app. No restarts, no config edits.
      </Translate>
    ),
  },
  {
    key: 'install',
    icon: <IconDownload size={20} />,
    title: <Translate id="home.feature.install.title">Gateway in one click</Translate>,
    body: (
      <Translate id="home.feature.install.body">
        Sets up a private gateway on your machine and connects to it automatically.
      </Translate>
    ),
  },
  {
    key: 'devices',
    icon: <IconGlobe size={20} />,
    title: <Translate id="home.feature.devices.title">Every device, one gateway</Translate>,
    body: (
      <Translate id="home.feature.devices.body">
        Attach phones and desktops to the same gateway — providers, aliases, and balances stay in
        sync.
      </Translate>
    ),
  },
  {
    key: 'providers',
    icon: <IconSpark size={20} />,
    title: <Translate id="home.feature.providers.title">Any LLM provider</Translate>,
    body: (
      <Translate id="home.feature.providers.body">
        Install providers in one click. Sign in your own ChatGPT or Grok accounts to use their
        subscriptions.
      </Translate>
    ),
  },
  {
    key: 'balance',
    icon: <IconWallet size={20} />,
    title: <Translate id="home.feature.balance.title">Balances &amp; usage windows</Translate>,
    body: (
      <Translate id="home.feature.balance.body">
        See what is left on every account before you run out.
      </Translate>
    ),
  },
  {
    key: 'flow',
    icon: <IconFlow size={20} />,
    title: <Translate id="home.feature.flow.title">Token-flow dashboard</Translate>,
    body: (
      <Translate id="home.feature.flow.body">
        Watch tokens stream from apps to models, with charts and leaderboards over any date range.
      </Translate>
    ),
  },
  {
    key: 'inspect',
    icon: <IconSearch size={20} />,
    title: <Translate id="home.feature.inspect.title">Live traffic inspector</Translate>,
    body: (
      <Translate id="home.feature.inspect.body">
        Stream logs and open any request to read the exact payload your app sent.
      </Translate>
    ),
  },
  {
    key: 'rules',
    icon: <IconPlug size={20} />,
    title: <Translate id="home.feature.rules.title">Rules &amp; plugins</Translate>,
    body: (
      <Translate id="home.feature.rules.body">
        Transform requests and responses with installable plugins — hot-reloaded, no restarts.
      </Translate>
    ),
  },
  {
    key: 'themes',
    icon: <IconPalette size={20} />,
    title: <Translate id="home.feature.themes.title">Themes &amp; comfort</Translate>,
    body: (
      <Translate id="home.feature.themes.body">
        Light, dark, pure black. Palette picker, text size, haptics, launch options.
      </Translate>
    ),
  },
];

const STEPS = [
  {
    key: 'install',
    title: <Translate id="home.step.install.title">Install TresorOne</Translate>,
    body: (
      <Translate id="home.step.install.body">
        Grab the build for your platform — desktop installer or mobile APK.
      </Translate>
    ),
  },
  {
    key: 'gateway',
    title: <Translate id="home.step.gateway.title">Start your gateway</Translate>,
    body: (
      <Translate id="home.step.gateway.body">
        One click sets up a private gateway on this machine — or attach to one you already run on a
        server.
      </Translate>
    ),
  },
  {
    key: 'providers',
    title: <Translate id="home.step.providers.title">Add providers</Translate>,
    body: (
      <Translate id="home.step.providers.body">
        Install from the catalog or fill in host, key, and formats by hand. Fetch Models discovers
        the catalog.
      </Translate>
    ),
  },
  {
    key: 'aliases',
    title: <Translate id="home.step.aliases.title">Define aliases</Translate>,
    body: (
      <Translate id="home.step.aliases.body">
        Map the names your apps send to any backend model — exact or regex, solo or grouped.
      </Translate>
    ),
  },
  {
    key: 'apps',
    title: <Translate id="home.step.apps.title">Point your apps</Translate>,
    body: (
      <Translate id="home.step.apps.body">
        One base URL swap in Claude Code, Codex, OpenCode, and friends. Their config never changes
        again.
      </Translate>
    ),
  },
  {
    key: 'tune',
    title: <Translate id="home.step.tune.title">Switch, watch, tune</Translate>,
    body: (
      <Translate id="home.step.tune.body">
        Hot-switch backends live, watch the token flow, inspect payloads, and check balances — all
        from one window.
      </Translate>
    ),
  },
];

type ProviderEntry = {label: string; mark: string; doc?: string};

type ProviderGroup = {key: string; title: React.ReactNode; items: ProviderEntry[]};

/**
 * The full built-in catalog, mirroring Tresor-providers/index.json.
 * `mark` is the icon-CDN slug (the "-color" suffix is dropped because Mark
 * probes both variants). An empty mark means the catalog ships a placeholder.
 * Entries with a `doc` link to their guide; the rest render as plain chips.
 *
 * `label` values are vendor/product names and stay untranslated; only the
 * group headings are localized (`title`).
 */
const PROVIDER_GROUPS: ProviderGroup[] = [
  {
    key: 'official',
    title: <Translate id="home.providers.group.official">Official vendor APIs</Translate>,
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
    key: 'gateways',
    title: (
      <Translate id="home.providers.group.gateways">
        Gateways, relays, and compatible endpoints
      </Translate>
    ),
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
    key: 'selfHosted',
    title: <Translate id="home.providers.group.selfHosted">Self-hosted runtimes</Translate>,
    items: [
      {label: 'LM Studio', mark: 'lmstudio'},
      {label: 'MLX-Serve', mark: ''},
      {label: 'Ollama', mark: 'ollama'},
      {label: 'oMLX', mark: ''},
    ],
  },
];

const PROVIDER_COUNT = PROVIDER_GROUPS.reduce((n, g) => n + g.items.length, 0);

type AppEntry = {key: string; label: string; doc: string; mark: string};

const APPS: AppEntry[] = [
  {key: 'claudeCode', label: 'Claude Code', doc: 'claude-code', mark: 'claudecode'},
  {key: 'claudeDesktop', label: 'Claude Desktop', doc: 'claude-desktop', mark: 'claude'},
  {key: 'claudeOffice', label: 'Claude for M365', doc: 'claude-office', mark: 'claude'},
  {key: 'codex', label: 'Codex', doc: 'codex', mark: 'codex'},
  {key: 'openCode', label: 'OpenCode', doc: 'opencode', mark: 'opencode'},
  {key: 'openClaw', label: 'OpenClaw', doc: 'openclaw', mark: 'openclaw'},
  {key: 'workBuddy', label: 'WorkBuddy', doc: 'workbuddy', mark: 'workbuddy'},
];

const PLATFORMS = [
  {
    mark: 'windows',
    name: 'Windows',
    note: <Translate id="home.platform.windows.note">Installer &amp; portable</Translate>,
  },
  {
    mark: 'apple',
    name: 'macOS',
    note: <Translate id="home.platform.macos.note">Universal build</Translate>,
  },
  {
    mark: 'linux',
    name: 'Linux',
    note: <Translate id="home.platform.linux.note">AppImage &amp; deb</Translate>,
  },
  {
    mark: 'ios',
    name: 'iOS',
    note: <Translate id="home.platform.ios.note">iPhone &amp; iPad</Translate>,
  },
  {
    mark: 'android',
    name: 'Android',
    note: <Translate id="home.platform.android.note">APK, phone &amp; tablet</Translate>,
  },
];

const ENDPOINT_SNIPPET = `# every app keeps the model names it knows
ANTHROPIC_BASE_URL=http://127.0.0.1:11510
OPENAI_BASE_URL=http://127.0.0.1:11510/v1

# TresorOne shows the exact endpoint to use —
# a fresh local gateway picks a free loopback port.`;

/* ------------------------------------------------------------------ */
/* Small building blocks                                              */
/* ------------------------------------------------------------------ */

function CopyButton({text, label}: {text: string; label: React.ReactNode}) {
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
      {copied ? <Translate id="home.copy.copied">Copied</Translate> : label}
    </button>
  );
}

function SectionHead({
  eyebrow,
  icon,
  title,
  sub,
}: {
  eyebrow: React.ReactNode;
  icon: React.ReactNode;
  title: React.ReactNode;
  sub?: React.ReactNode;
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
    <Layout
      title={translate({
        id: 'home.meta.title',
        message: 'Every model. Every app. One tap away.',
      })}
      description={siteConfig.tagline as string}>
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
                <Translate id="home.hero.title.before">Every model. Every app.</Translate>{' '}
                <span>
                  <Translate id="home.hero.title.highlight">One tap away.</Translate>
                </span>
              </h1>

              <p className={styles.heroSub}>
                <Translate id="home.hero.subtitle">
                  TresorOne is your personal LLM gateway with a native app on every device. Your apps
                  talk to it; it routes each request to whichever provider and model you choose — and
                  you switch that choice live, watch tokens flow, and keep an eye on your balances.
                </Translate>
              </p>

              <div className={styles.heroActions}>
                <Link
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  href={`${DOCS}/user/getting-started/installation`}>
                  <Translate id="home.hero.getStarted">Get started</Translate>
                  <IconArrowRight size={16} />
                </Link>
                <Link className={`${styles.btn} ${styles.btnGhost}`} href={REPO}>
                  <IconGithub size={16} />
                  <Translate id="home.hero.star">Star on GitHub</Translate>
                </Link>
              </div>

              <div className={styles.pills}>
                {PILLS.map((p, i) => (
                  <span className={styles.pill} key={i}>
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
              <Translate id="home.graph.caption">
                This is what TresorOne does: every app on every device sends requests to one place,
                and TresorOne routes them to the provider and model you picked — translating API
                formats on the way. Hover any node to trace its route.
              </Translate>
            </p>

            <div className={styles.stats}>
              {STATS.map((s, i) => (
                <div className={styles.stat} key={i}>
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
              eyebrow={<Translate id="home.demo.eyebrow">Try it</Translate>}
              icon={<IconSwap size={13} />}
              title={
                <Translate id="home.demo.title">Switching a model is literally one tap</Translate>
              }
              sub={
                <Translate id="home.demo.sub">
                  A live demo of the Aliases screen. Your app keeps asking for claude-sonnet — click
                  a card and watch the request land somewhere else.
                </Translate>
              }
            />
            <div className={styles.mockWrap}>
              <AppMock />
            </div>
            <p className={styles.mockHint}>
              <Translate id="home.demo.hint">
                No app restarts, no config edits — the next request just goes to the new backend.
              </Translate>
            </p>
          </div>
        </section>

        {/* ------------------------------------------------ features */}
        <section className={styles.section}>
          <div className={styles.shell}>
            <SectionHead
              eyebrow={<Translate id="home.features.eyebrow">Capabilities</Translate>}
              icon={<IconBolt size={13} />}
              title={
                <Translate id="home.features.title">
                  Everything you need to run your own LLM gateway
                </Translate>
              }
              sub={
                <Translate id="home.features.sub">
                  Routing, accounts, observability, and customization — in one app, on any screen.
                </Translate>
              }
            />
            <div className={styles.features}>
              {FEATURES.map((f) => (
                <div className={styles.card} key={f.key}>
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
              eyebrow={<Translate id="home.workflow.eyebrow">Workflow</Translate>}
              icon={<IconRoute size={13} />}
              title={
                <Translate id="home.workflow.title">
                  From install to hot-switch in six steps
                </Translate>
              }
              sub={
                <Translate id="home.workflow.sub">
                  No terminal required at any point. The only file you edit is your app's base URL —
                  once.
                </Translate>
              }
            />

            <div className={styles.split}>
              <div className={styles.panel}>
                <h3 className={styles.panelTitle}>
                  <IconRoute size={16} />
                  <Translate id="home.workflow.pathTitle">The path</Translate>
                </h3>
                <p className={styles.panelSub}>
                  <Translate id="home.workflow.pathSub">
                    Each step is a screen in the app, and every screen works the same on desktop and
                    mobile.
                  </Translate>
                </p>
                <ol className={styles.steps}>
                  {STEPS.map((s, i) => (
                    <li className={styles.step} key={s.key}>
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
                  <Translate id="home.workflow.endpointTitle">One endpoint, every app</Translate>
                </h3>
                <p className={styles.panelSub}>
                  <Translate id="home.workflow.endpointSub">
                    Your apps keep their model names and their config. TresorOne tells you exactly
                    which endpoint to paste, then resolves everything behind it.
                  </Translate>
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
                  <CopyButton
                    text={ENDPOINT_SNIPPET}
                    label={
                      <Translate id="home.workflow.copyEndpoint">Copy endpoint example</Translate>
                    }
                  />
                </div>

                <h3 className={styles.panelTitle} style={{marginTop: '26px'}}>
                  <IconShield size={16} />
                  <Translate id="home.workflow.gatewayTitle">Your gateway, your choice</Translate>
                </h3>
                <p className={styles.panelSub}>
                  <Translate id="home.workflow.gatewaySub">
                    Run a private gateway right on this machine, or attach to one anywhere — a home
                    server, a VPS, a teammate's box. Every device shares the same providers, aliases,
                    and balances. Switch freely; your saved connections and theme come along.
                  </Translate>
                </p>
                <div className={styles.chips}>
                  <Link className={styles.chip} href={`${DOCS}/user/getting-started/connection-modes`}>
                    <IconGlobe size={13} />
                    <Translate id="home.workflow.connectionModes">Connection modes</Translate>
                  </Link>
                  <Link className={styles.chip} href={`${DOCS}/user/reference/settings`}>
                    <IconKey size={13} />
                    <Translate id="home.workflow.settingsCore">Settings &amp; gateway core</Translate>
                  </Link>
                  <Link className={styles.chip} href={`${DOCS}/user/reference/stats`}>
                    <IconChart size={13} />
                    <Translate id="home.workflow.dashboardTour">Dashboard tour</Translate>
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
              eyebrow={<Translate id="home.coverage.eyebrow">Coverage</Translate>}
              icon={<IconGlobe size={13} />}
              title={
                <Translate id="home.coverage.title">Providers and apps, already wired up</Translate>
              }
              sub={
                <Translate id="home.coverage.sub">
                  Step-by-step guides for every major vendor and every popular coding agent — written
                  for TresorOne, with no CLI detours.
                </Translate>
              }
            />
            <div className={styles.panel} style={{marginBottom: '20px'}}>
              <h3 className={styles.panelTitle}>
                <IconLayers size={16} />
                <Translate id="home.coverage.addLlms">Add LLMs</Translate>
                <span className={styles.countBadge}>
                  <Translate id="home.coverage.providerCount" values={{count: PROVIDER_COUNT}}>
                    {'{count} providers'}
                  </Translate>
                </span>
              </h3>
              <p className={styles.panelSub}>
                <Translate id="home.coverage.providersSub">
                  The full built-in catalog — install any entry with one click. Highlighted entries
                  have a step-by-step guide for keys, coding-plan endpoints, and OAuth sign-in.
                </Translate>
              </p>
              {PROVIDER_GROUPS.map((group) => (
                <div className={styles.chipGroup} key={group.key}>
                  <div className={styles.chipGroupLabel}>
                    {group.title}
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
                <Translate id="home.coverage.configureApps">Configure LLM apps</Translate>
                <span className={styles.countBadge}>
                  <Translate id="home.coverage.appCount" values={{count: APPS.length}}>
                    {'{count} guides'}
                  </Translate>
                </span>
              </h3>
              <p className={styles.panelSub}>
                <Translate id="home.coverage.appsSub">
                  Keep the client experience, swap the model underneath — one base-URL edit, then
                  hot-switch from TresorOne forever after.
                </Translate>
              </p>
              <div className={styles.chips}>
                {APPS.map((a) => (
                  <Link className={styles.chip} key={a.key} href={`${DOCS}/user/llm-apps/${a.doc}`}>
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
              eyebrow={<Translate id="home.platforms.eyebrow">Everywhere</Translate>}
              icon={<IconMonitor size={13} />}
              title={<Translate id="home.platforms.title">One codebase, five platforms</Translate>}
              sub={
                <Translate id="home.platforms.sub">
                  A master-detail workspace on wide screens, a focused bottom-nav app on phones — the
                  same features either way.
                </Translate>
              }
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
              <h2 className={styles.ctaTitle}>
                <Translate id="home.cta.title">Your models. Your keys. Your rules.</Translate>
              </h2>
              <p className={styles.ctaSub}>
                <Translate id="home.cta.sub">
                  Install TresorOne, start your gateway, and point your apps at one endpoint. From
                  then on, switching a model is a tap — on any screen you happen to be holding.
                </Translate>
              </p>
              <div className={styles.ctaActions}>
                <Link
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  href={`${DOCS}/user/getting-started/installation`}>
                  <Translate id="home.cta.install">Read the installation guide</Translate>
                  <IconArrowRight size={16} />
                </Link>
                <Link className={`${styles.btn} ${styles.btnGhost}`} href={`${DOCS}/user/getting-started/intro`}>
                  <IconSpark size={16} />
                  <Translate id="home.cta.howItWorks">How it works</Translate>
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
