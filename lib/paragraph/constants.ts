export interface ParagraphPostConfig {
  key: string;
  id: string;
  url: string;
  author: string;
  tags: string[];
}

export const PARAGRAPH_POSTS: ParagraphPostConfig[] = [
  {
    key: "RECOUP_2026",
    id: "JPd97vsPc118HjFwEUux",
    url: "/blog/recoup-in-2026",
    author: "Recoupable Team",
    tags: ["roadmap", "2026"],
  },
  {
    key: "SANDBOX_FOR_RECORD_LABELS",
    id: "k12WiMLKQlt4hVtK5zOA",
    url: "/blog/sandbox-for-record-labels",
    author: "Recoupable Team",
    tags: ["engineering", "ai"],
  },
  {
    key: "OPEN_LABELS",
    id: "OtnUfbEiWEwz6y5Ee4ks",
    url: "/blog/open-labels",
    author: "sweetman",
    tags: ["sandboxes", "recoup", "labels", "agents", "vercel"],
  },
  {
    key: "INSTALL_MARKETPLACE_CLAUDE_DESKTOP",
    id: "dqsem6sqIVt1wEDNYepW",
    url: "/blog/install-marketplace-claude-desktop",
    author: "",
    tags: ["tutorial", "claude", "marketplace", "skills", "plugins"],
  },
  {
    key: "BRING_YOUR_OWN_AGENT",
    id: "ayIfLZbPNnS4CoMbbdm8",
    url: "/blog/bring-your-own-agent",
    author: "sweetman",
    tags: ["recoup", "byoa", "agents", "cowork", "codex"],
  },
];

// Derived lookup by key for individual pages
export const PARAGRAPH_POST_IDS = Object.fromEntries(
  PARAGRAPH_POSTS.map((post) => [post.key, post.id])
) as Record<string, string>;
