"use client";

import { useState, useCallback, useEffect } from "react";

const ACCENT_COLORS = [
  { name: "Indigo", value: "#6366f1" },
  { name: "Rose", value: "#f43f5e" },
  { name: "Emerald", value: "#10b981" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Sky", value: "#0ea5e9" },
  { name: "Violet", value: "#8b5cf6" },
  { name: "Pink", value: "#ec4899" },
  { name: "Teal", value: "#14b8a6" },
];

export default function Home() {
  const [title, setTitle] = useState("My Awesome Project");
  const [description, setDescription] = useState(
    "A beautiful open graph image generator"
  );
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [accent, setAccent] = useState("#6366f1");
  const [copied, setCopied] = useState(false);

  const buildUrl = useCallback(() => {
    const params = new URLSearchParams();
    if (title) params.set("title", title);
    if (description) params.set("description", description);
    params.set("theme", theme);
    params.set("accent", accent);
    return `/api/og?${params.toString()}`;
  }, [title, description, theme, accent]);

  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const buildFullUrl = useCallback(
    () => (origin ? `${origin}${buildUrl()}` : ""),
    [origin, buildUrl]
  );

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(buildFullUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [buildFullUrl]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            OG Image Generator
          </h1>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Generate beautiful Open Graph images for your projects. Customize
            the title, description, theme, and accent color, then copy the URL.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h2 className="text-lg font-semibold mb-5 text-gray-200">
                Configuration
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter your title"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter a description"
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Theme
                  </label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setTheme("light")}
                      className={`flex-1 px-4 py-3 rounded-xl font-medium transition ${
                        theme === "light"
                          ? "bg-white text-gray-900 shadow-lg"
                          : "bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600"
                      }`}
                    >
                      Light
                    </button>
                    <button
                      onClick={() => setTheme("dark")}
                      className={`flex-1 px-4 py-3 rounded-xl font-medium transition ${
                        theme === "dark"
                          ? "bg-gray-700 text-white shadow-lg"
                          : "bg-gray-800 text-gray-400 border border-gray-700 hover:border-gray-600"
                      }`}
                    >
                      Dark
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Accent Color
                  </label>
                  <div className="grid grid-cols-4 gap-3">
                    {ACCENT_COLORS.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => setAccent(color.value)}
                        className={`flex flex-col items-center gap-2 px-3 py-3 rounded-xl transition ${
                          accent === color.value
                            ? "bg-gray-800 ring-2 ring-offset-2 ring-offset-gray-900"
                            : "bg-gray-800/50 hover:bg-gray-800"
                        }`}
                        style={
                          accent === color.value
                            ? ({ "--tw-ring-color": color.value } as React.CSSProperties)
                            : undefined
                        }
                      >
                        <div
                          className="w-8 h-8 rounded-full shadow-inner"
                          style={{ backgroundColor: color.value }}
                        />
                        <span className="text-xs text-gray-400">
                          {color.name}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <label className="text-sm text-gray-500">Custom:</label>
                    <input
                      type="color"
                      value={accent}
                      onChange={(e) => setAccent(e.target.value)}
                      className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <input
                      type="text"
                      value={accent}
                      onChange={(e) => setAccent(e.target.value)}
                      className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300 font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h2 className="text-lg font-semibold mb-3 text-gray-200">
                Generated URL
              </h2>
              <div className="bg-gray-800 rounded-xl p-4 font-mono text-sm text-gray-400 break-all">
                {buildUrl()}
              </div>
              <button
                onClick={handleCopy}
                className="mt-4 w-full px-4 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-xl transition shadow-lg shadow-indigo-600/20"
              >
                {copied ? "Copied!" : "Copy Full URL"}
              </button>
            </div>

            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h2 className="text-lg font-semibold mb-3 text-gray-200">
                Usage
              </h2>
              <pre className="bg-gray-800 rounded-xl p-4 font-mono text-sm text-gray-400 overflow-x-auto">
                {`<meta property="og:image" content="${buildFullUrl() || "{your-domain}/api/og?..."}" />`}
              </pre>
            </div>
          </div>

          <div className="lg:sticky lg:top-8 lg:self-start">
            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
              <h2 className="text-lg font-semibold mb-4 text-gray-200">
                Preview
              </h2>
              <div className="rounded-xl overflow-hidden border border-gray-700 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={buildUrl()}
                  alt="OG Image Preview"
                  className="w-full"
                  key={buildUrl()}
                />
              </div>
              <p className="mt-3 text-sm text-gray-500 text-center">
                1200 x 630px
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
