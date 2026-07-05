import { useMemo, useState } from "react";
import { apps, type KirokuApp } from "./apps";
import {
  formatLastOpened,
  formatLastOpenedCompact,
  readLastOpened,
  saveLastOpened,
} from "./storage";

function App() {
  const [lastOpened, setLastOpened] = useState(readLastOpened);
  const activeCount = useMemo(() => apps.filter((app) => app.status === "運用中").length, []);

  function handleOpen(app: KirokuApp) {
    if (app.status !== "運用中" || !app.url) {
      return;
    }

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
          <p className="lead">日々の記録アプリを、ひと目で見渡して開く入口。</p>
        </div>
        <div className="summary" aria-label="アプリ数">
          <span>{activeCount}</span>
          <small>運用中</small>
        </div>
      </section>

      <section className="app-grid" aria-label="アプリ一覧">
        {apps.map((app) => {
          const isReady = app.status === "運用中";
          const lastOpenedText = isReady ? formatLastOpened(lastOpened[app.id]) : "まだ開いていません";
          const compactLastOpenedText = isReady
            ? formatLastOpenedCompact(lastOpened[app.id])
            : "未起動";

          return (
            <button
              className={`app-card ${isReady ? "is-ready" : "is-pending"}`}
              type="button"
              key={app.id}
              onClick={() => handleOpen(app)}
              disabled={!isReady}
              aria-label={`${app.name} ${app.status}`}
            >
              <span className="icon-badge">
                <img src={app.iconPath} alt="" aria-hidden="true" />
              </span>
              <span className="card-copy">
                <span className="card-title">{app.name}</span>
                <span className="card-purpose">{app.purpose}</span>
              </span>
              <span className="card-meta">
                <span className="status">{app.status}</span>
                <span className="last-opened">
                  <span className="last-opened-full">{lastOpenedText}</span>
                  <span className="last-opened-compact">{compactLastOpenedText}</span>
                </span>
              </span>
            </button>
          );
        })}
      </section>
    </main>
  );
}

export default App;
