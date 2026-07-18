import { useMemo, useState } from "react";
import { apps, type AppSection, type KirokuApp } from "./apps";
import {
  formatLastOpened,
  formatLastOpenedCompact,
  readLastOpened,
  saveLastOpened,
} from "./storage";

const sections: Array<{ id: AppSection; title: string; description: string }> = [
  { id: "use", title: "すぐ使う", description: "いまの生活で使っている3つ" },
  { id: "trial", title: "試して判断する", description: "スマホで使える形に整えて試す" },
  { id: "later", title: "まだ使わない", description: "準備中・参照専用・構想段階" },
];

function App() {
  const [lastOpened, setLastOpened] = useState(readLastOpened);
  const activeCount = useMemo(
    () => apps.filter((app) => app.url && !["参照専用", "構想"].includes(app.usageStatus)).length,
    [],
  );

  function handleOpen(app: KirokuApp) {
    if (!app.url) return;

    setLastOpened(saveLastOpened(app.id));
    window.open(app.url, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="app-shell" aria-label="キロク箱">
      <section className="hero">
        <div className="hero-copy">
          <img
            className="brand-icon"
            src={`${import.meta.env.BASE_URL}icons/kirokubox-icon.png`}
            alt=""
            aria-hidden="true"
          />
          <p className="eyebrow">personal web apps</p>
          <h1>キロク箱</h1>
          <p className="lead">使うものを上に。試すものと構想は分けて置く。</p>
        </div>
        <div className="summary" aria-label={`現在使えるアプリ ${activeCount}個`}>
          <span>{activeCount}</span>
          <small>現役・試用</small>
        </div>
      </section>

      <div className="section-list">
        {sections.map((section) => {
          const sectionApps = apps.filter((app) => app.section === section.id);
          return (
            <section className={`app-section section-${section.id}`} key={section.id}>
              <header className="section-heading">
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </header>
              <div className="app-grid" aria-label={section.title}>
                {sectionApps.map((app) => {
                  const isOpenable = Boolean(app.url);
                  const lastOpenedText = isOpenable
                    ? formatLastOpened(lastOpened[app.id])
                    : "公開後に記録";
                  const compactLastOpenedText = isOpenable
                    ? formatLastOpenedCompact(lastOpened[app.id])
                    : "未公開";

                  return (
                    <button
                      className={`app-card ${isOpenable ? "is-ready" : "is-pending"} status-${app.usageStatus}`}
                      type="button"
                      key={app.id}
                      onClick={() => handleOpen(app)}
                      disabled={!isOpenable}
                      aria-label={`${app.name} ${app.technicalStatus} ${app.usageStatus}`}
                    >
                      <span className="icon-badge">
                        <img src={app.iconPath} alt="" aria-hidden="true" />
                      </span>
                      <span className="card-copy">
                        <span className="card-title">{app.name}</span>
                        <span className="card-purpose">{app.purpose}</span>
                      </span>
                      <span className="card-meta">
                        <span className="status-row">
                          <span className="status technical-status">{app.technicalStatus}</span>
                          <span className="status usage-status">{app.usageStatus}</span>
                        </span>
                        <span className="last-opened">
                          <span className="last-opened-full">{lastOpenedText}</span>
                          <span className="last-opened-compact">{compactLastOpenedText}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}

export default App;
