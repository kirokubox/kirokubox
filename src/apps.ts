export type TechnicalStatus = "PWA" | "Pages公開" | "ローカル開発" | "構想";
export type UsageStatus = "継続利用" | "試用中" | "未試用" | "参照専用" | "構想";
export type AppSection = "use" | "trial" | "later";

export type KirokuApp = {
  id: string;
  name: string;
  purpose: string;
  technicalStatus: TechnicalStatus;
  usageStatus: UsageStatus;
  section: AppSection;
  iconPath: string;
  url?: string;
};

const iconBasePath = `${import.meta.env.BASE_URL}icons/`;

export const apps: KirokuApp[] = [
  {
    id: "diary",
    name: "季節日記",
    purpose: "今日を振り返る",
    technicalStatus: "PWA",
    usageStatus: "継続利用",
    section: "use",
    iconPath: `${iconBasePath}diary-icon.png`,
    url: "https://kirokubox.github.io/diary-app/",
  },
  {
    id: "kazoe-cho",
    name: "かぞえ帳",
    purpose: "いつから・いくつを記録",
    technicalStatus: "PWA",
    usageStatus: "継続利用",
    section: "use",
    iconPath: `${iconBasePath}kazoe-cho-icon.png`,
    url: "https://kirokubox.github.io/kazoe-cho/",
  },
  {
    id: "wishlist",
    name: "買いものリスト",
    purpose: "欲しいを一旦置く",
    technicalStatus: "PWA",
    usageStatus: "試用中",
    section: "use",
    iconPath: `${iconBasePath}wishlist-icon.png`,
    url: "https://kirokubox.github.io/wishlist-app/",
  },
  {
    id: "ai-prompt-studio",
    name: "AIプロンプト工房",
    purpose: "AI依頼文を残す",
    technicalStatus: "Pages公開",
    usageStatus: "未試用",
    section: "trial",
    iconPath: `${iconBasePath}ai-prompt-studio-icon.png`,
    url: "https://kirokubox.github.io/ai-prompt-studio/",
  },
  {
    id: "hitomemo",
    name: "会話ログ",
    purpose: "話したことを残す",
    technicalStatus: "Pages公開",
    usageStatus: "未試用",
    section: "trial",
    iconPath: `${iconBasePath}hitomemo-icon.png`,
    url: "https://kirokubox.github.io/hitomemo-app/",
  },
  {
    id: "word-fragments",
    name: "言葉の欠片",
    purpose: "言葉を拾う",
    technicalStatus: "Pages公開",
    usageStatus: "未試用",
    section: "trial",
    iconPath: `${iconBasePath}word-fragments-icon.png`,
    url: "https://kirokubox.github.io/word-fragments-app/",
  },
  {
    id: "photo-stock",
    name: "写真ストック",
    purpose: "画像をあとで見る",
    technicalStatus: "ローカル開発",
    usageStatus: "未試用",
    section: "later",
    iconPath: `${iconBasePath}photo-stock-icon.png`,
  },
  {
    id: "tasks",
    name: "ゆるたすく",
    purpose: "過去の記録を見る",
    technicalStatus: "PWA",
    usageStatus: "参照専用",
    section: "later",
    iconPath: `${iconBasePath}tasks-icon.png`,
    url: "https://kirokubox.github.io/task-manager-app/",
  },
  {
    id: "money",
    name: "オカネメモ",
    purpose: "お金を振り返る構想",
    technicalStatus: "構想",
    usageStatus: "構想",
    section: "later",
    iconPath: `${iconBasePath}money-icon.png`,
  },
  {
    id: "work-note",
    name: "仕事ノート",
    purpose: "仕事メモの構想",
    technicalStatus: "構想",
    usageStatus: "構想",
    section: "later",
    iconPath: `${iconBasePath}work-note-icon.png`,
  },
];
