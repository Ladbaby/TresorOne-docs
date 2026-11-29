/**
 * A stylised, interactive mock of TresorOne's Aliases tab.
 *
 * Clicking an option card activates it — the same hot-switch gesture the real
 * app performs — and the "wire preview" underneath re-targets the request to
 * the newly active backend. This is a demo, not a screenshot: no daemon is
 * contacted, and the numbers are illustrative.
 */

import React, {useState} from 'react';
import {Mark} from '../marks';
import styles from './styles.module.css';
import {IconSwap, IconBolt, IconChart, IconTag, IconSearch, IconPalette} from './Icons';

type Option = {
  id: string;
  provider: string;
  mark: string;
  model: string;
  note: string;
  balance?: string;
};

const OPTIONS: Option[] = [
  {
    id: 'anthropic',
    provider: 'Anthropic',
    mark: 'claude',
    model: 'claude-sonnet-5',
    note: 'Official API',
    balance: '$18.42',
  },
  {
    id: 'deepseek',
    provider: 'DeepSeek',
    mark: 'deepseek',
    model: 'deepseek-flash',
    note: 'Official API',
    balance: '¥32.60',
  },
  {
    id: 'zai',
    provider: 'Z.ai',
    mark: 'zai',
    model: 'glm-5.3',
    note: 'Coding Plan',
    balance: '82% left',
  },
  {
    id: 'moonshot',
    provider: 'Moonshot',
    mark: 'kimi',
    model: 'kimi-k3.1-pro',
    note: 'Official API',
    balance: '¥9.10',
  },
];

const NAV = [
  {id: 'dashboard', label: 'Dashboard', icon: <IconChart size={14} />},
  {id: 'providers', label: 'Providers', icon: <IconBolt size={14} />},
  {id: 'aliases', label: 'Aliases', icon: <IconTag size={14} />},
  {id: 'rules', label: 'Rules', icon: <IconSwap size={14} />},
  {id: 'logs', label: 'Logs', icon: <IconSearch size={14} />},
  {id: 'settings', label: 'Settings', icon: <IconPalette size={14} />},
];

export default function AppMock(): React.ReactElement {
  const [active, setActive] = useState(OPTIONS[0].id);
  const current = OPTIONS.find((o) => o.id === active) as Option;

  return (
    <div className={styles.mock}>
      {/* title bar */}
      <div className={styles.mockBar}>
        <span className={styles.mockDot} data-c="r" />
        <span className={styles.mockDot} data-c="y" />
        <span className={styles.mockDot} data-c="g" />
        <span className={styles.mockTitle}>TresorOne</span>
        <span className={styles.mockConn}>
          <span className={styles.liveDot} />
          Connected
        </span>
      </div>

      <div className={styles.mockBody}>
        {/* nav rail */}
        <nav className={styles.mockNav} aria-label="App sections (decorative)">
          {NAV.map((n) => (
            <span
              key={n.id}
              className={styles.mockNavItem}
              data-active={n.id === 'aliases' ? 'true' : undefined}>
              {n.icon}
              <span className={styles.mockNavLabel}>{n.label}</span>
            </span>
          ))}
        </nav>

        {/* aliases pane */}
        <div className={styles.mockPane}>
          <div className={styles.mockGroupHead}>
            <div>
              <div className={styles.mockGroupTitle}>claude-sonnet</div>
              <div className={styles.mockGroupSub}>
                Regex&nbsp;<code className={styles.inlineCode}>claude-sonnet.*</code>
                &nbsp;· Routing: Default · Priority 1
              </div>
            </div>
            <span className={styles.mockSwitch}>
              <IconSwap size={13} />
              tap a card to switch
            </span>
          </div>

          <div className={styles.mockCards} role="radiogroup" aria-label="Active backend">
            {OPTIONS.map((o) => {
              const isActive = o.id === active;
              return (
                <button
                  key={o.id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  className={styles.mockCard}
                  data-active={isActive ? 'true' : undefined}
                  onClick={() => setActive(o.id)}>
                  <span className={styles.mockCardTop}>
                    <Mark name={o.mark} size={18} className={styles.mockMark} />
                    <span className={styles.mockProvider}>{o.provider}</span>
                    <span className={styles.mockRadio} data-on={isActive ? 'true' : undefined} />
                  </span>
                  <span className={styles.mockModel}>{o.model}</span>
                  <span className={styles.mockCardFoot}>
                    <span className={styles.mockNote}>{o.note}</span>
                    {o.balance ? <span className={styles.mockBalance}>{o.balance}</span> : null}
                  </span>
                </button>
              );
            })}
          </div>

          {/* wire preview — left to right: app → TresorOne → provider */}
          <div className={styles.mockWire} aria-live="polite">
            <div className={styles.wireBox}>
              <span className={styles.wireTag}>app asks</span>
              <code className={styles.wireCode}>
                {'{"model": '}
                <span className={styles.wireHi}>"claude-sonnet"</span>
                {', …}'}
              </code>
            </div>
            <div className={styles.wireLink} aria-hidden="true">
              <span className={styles.wireHub}>TresorOne</span>
              <span className={styles.wireTrack} />
            </div>
            <div className={styles.wireBox}>
              <span className={styles.wireTag} data-out="true">provider gets</span>
              <code className={styles.wireCode} key={current.id}>
                <Mark name={current.mark} size={13} />
                {current.provider} · {'{"model": '}
                <span className={styles.wireHi}>"{current.model}"</span>
                {', …}'}
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}