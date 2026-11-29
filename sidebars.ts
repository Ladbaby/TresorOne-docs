import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  // User Guide sidebar
  userSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'user/getting-started/intro',
        'user/getting-started/installation',
      ],
    },
    {
      type: 'category',
      label: 'Add LLMs',
      collapsed: false,
      items: [
        'user/providers/alibaba',
        'user/providers/anthropic',
        'user/providers/deepseek',
        'user/providers/google',
        'user/providers/minimax',
        'user/providers/moonshot',
        'user/providers/nvidia',
        'user/providers/openai',
        'user/providers/tencent',
        'user/providers/xai',
        'user/providers/xiaomi',
        'user/providers/zai',
      ],
    },
    {
      type: 'category',
      label: 'Configure LLM Apps',
      collapsed: false,
      items: [
        'user/llm-apps/claude-code',
        'user/llm-apps/claude-desktop',
        'user/llm-apps/claude-office',
        'user/llm-apps/codex',
        'user/llm-apps/opencode',
        'user/llm-apps/openclaw',
        'user/llm-apps/workbuddy',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsed: false,
      items: [
        'user/getting-started/connection-modes',
        {
          type: 'doc',
          id: 'user/reference/stats',
          label: 'Dashboard',
        },
        {
          type: 'doc',
          id: 'user/reference/downstreams',
          label: 'Providers',
        },
        'user/reference/aliases',
        'user/reference/rules',
        'user/reference/plugins',
        'user/reference/logs',
        'user/reference/settings',
        'user/reference/about',
      ],
    },
  ],
};

export default sidebars;
