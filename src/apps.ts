export type AppStatus = "運用中" | "準備中";

export type KirokuApp = {
  id: string;
  name: string;
  purpose: string;
  status: AppStatus;
  iconPath: string;
  url?: string;
};

const iconBasePath = `${import.meta.env.BASE_URL}icons/`;

export const apps: KirokuApp[] = [
  {
    id: "diary",
    name: "季節日記",
    purpose: "今日を振り返る",
    status: "運用中",
    iconPath: `${iconBasePath}diary-icon.png`,
    url: "https://kirokubox.github.io/diary-app/",
  },
  {
    id: "tasks",
    name: "ゆるたすく",
    purpose: "やることを整える",
    status: "運用中",
    iconPath: `${iconBasePath}tasks-icon.png`,
    url: "https://kirokubox.github.io/task-manager-app/",
  },
  {
    id: "photo-stock",
    name: "写真ストック",
    purpose: "画像をあとで見る",
    status: "準備中",
    iconPath: `${iconBasePath}photo-stock-icon.png`,
  },
  {
    id: "wishlist",
    name: "買いものリスト",
    purpose: "欲しいを一旦置く",
    status: "準備中",
    iconPath: `${iconBasePath}wishlist-icon.png`,
  },
  {
    id: "hitomemo",
    name: "会話ログ",
    purpose: "話したことを残す",
    status: "運用中",
    iconPath: `${iconBasePath}hitomemo-icon.png`,
    url: "https://kirokubox.github.io/hitomemo-app/",
  },
  {
    id: "word-fragments",
    name: "言葉の欠片",
    purpose: "言葉を拾う",
    status: "運用中",
    iconPath: `${iconBasePath}word-fragments-icon.png`,
    url: "https://kirokubox.github.io/word-fragments-app/",
  },
  {
    id: "money",
    name: "オカネメモ",
    purpose: "お金を振り返る",
    status: "準備中",
    iconPath: `${iconBasePath}money-icon.png`,
  },
  {
    id: "work-note",
    name: "仕事ノート",
    purpose: "仕事メモを残す",
    status: "準備中",
    iconPath: `${iconBasePath}work-note-icon.png`,
  },
  {
    id: "ai-prompt-studio",
    name: "AIプロンプト工房",
    purpose: "AI依頼文を残す",
    status: "運用中",
    iconPath: `${iconBasePath}ai-prompt-studio-icon.png`,
    url: "https://kirokubox.github.io/ai-prompt-studio/",
  },
];
