import { useState, useEffect } from "react";

const FILE_PATH = "/files/document.docx";
const FILE_NAME = "document.docx";

function WordIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="4" y="2" width="56" height="60" rx="6" fill="#2B579A" />
      <rect x="14" y="12" width="40" height="44" rx="3" fill="white" />
      <text
        x="34"
        y="42"
        textAnchor="middle"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="22"
        fill="#2B579A"
      >
        W
      </text>
    </svg>
  );
}

function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function FileTextIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

export default function App() {
  const [downloaded, setDownloaded] = useState(false);
  const [fileAvailable, setFileAvailable] = useState<boolean | null>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    fetch(FILE_PATH, { method: "HEAD" })
      .then((res) => {
        setFileAvailable(res.ok && !res.headers.get("content-type")?.includes("text/html"));
      })
      .catch(() => {
        setFileAvailable(false);
      });
  }, []);

  const handleDownload = () => {
    if (!fileAvailable) return;
    const link = document.createElement("a");
    link.href = FILE_PATH;
    link.download = FILE_NAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center p-4"
      style={{
        fontFamily: "'Inter', sans-serif",
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
      }}
    >
      {/* Decorative background blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -top-40 -left-40 h-96 w-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)" }}
        />
        <div
          className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full opacity-15 blur-3xl"
          style={{ background: "radial-gradient(circle, #fff 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 w-full max-w-lg">
        {/* Main card */}
        <div
          className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl"
          style={{
            boxShadow:
              "0 32px 64px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.1) inset",
          }}
        >
          {/* Top accent bar */}
          <div
            className="h-1.5"
            style={{
              background:
                "linear-gradient(90deg, #2B579A 0%, #5BA4E6 50%, #2B579A 100%)",
            }}
          />

          <div className="p-8 sm:p-10">
            {/* Icon */}
            <div className="mb-8 flex justify-center">
              <div
                className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/20 bg-white/20 shadow-lg backdrop-blur-sm transition-transform duration-300"
                style={{
                  transform: hovering ? "scale(1.05) rotate(-2deg)" : "scale(1)",
                }}
              >
                <WordIcon className="h-14 w-14 drop-shadow-md" />
              </div>
            </div>

            {/* Title */}
            <h1 className="mb-3 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Скачать документ
            </h1>

            <p className="mb-8 text-center text-base leading-relaxed text-white/70 sm:text-lg">
              Нажмите кнопку ниже, чтобы скачать файл в формате Microsoft Word
              (.docx)
            </p>

            {/* File info card */}
            <div className="mb-8 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#2B579A]/20">
                  <FileTextIcon className="h-6 w-6 text-blue-200" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">
                    {FILE_NAME}
                  </p>
                  <p className="mt-0.5 text-xs text-white/50">
                    Документ Microsoft Word
                  </p>
                </div>
                {fileAvailable === true && (
                  <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Доступен
                  </span>
                )}
                {fileAvailable === false && (
                  <span className="flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-medium text-amber-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    Не найден
                  </span>
                )}
                {fileAvailable === null && (
                  <span className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/50">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white/50" />
                    Проверка...
                  </span>
                )}
              </div>
            </div>

            {/* Download button */}
            <button
              onClick={handleDownload}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              disabled={!fileAvailable}
              className={`group relative flex w-full items-center justify-center gap-3 rounded-2xl px-8 py-4 text-lg font-semibold shadow-lg transition-all duration-300 ${
                downloaded
                  ? "bg-emerald-500 text-white shadow-emerald-500/30"
                  : fileAvailable
                    ? "bg-white text-[#2B579A] shadow-white/20 hover:shadow-white/40 hover:scale-[1.02] active:scale-[0.98]"
                    : "cursor-not-allowed bg-white/20 text-white/40"
              }`}
            >
              {downloaded ? (
                <>
                  <CheckIcon className="h-6 w-6" />
                  Скачивание началось!
                </>
              ) : (
                <>
                  <DownloadIcon
                    className={`h-6 w-6 transition-transform duration-300 ${
                      fileAvailable
                        ? "group-hover:translate-y-0.5"
                        : ""
                    }`}
                  />
                  Скачать файл
                </>
              )}
            </button>

            {/* Helper text */}
            {fileAvailable === false && (
              <p className="mt-4 text-center text-sm text-amber-300/80">
                Файл ещё не размещён. Поместите{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs font-mono">
                  document.docx
                </code>{" "}
                в папку{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs font-mono">
                  public/files/
                </code>
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-white/30">
          Файл формата .docx • Совместим с Microsoft Word, Google Docs,
          LibreOffice
        </p>
      </div>
    </div>
  );
}
