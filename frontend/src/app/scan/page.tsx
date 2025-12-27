"use client";

import { useState } from "react";
import Link from "next/link";

interface ScanResult {
  scan_id: string;
  status: string;
  findings_count: number;
  risk_level: string;
}

export default function ScanPage() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [error, setError] = useState("");

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("http://localhost:8000/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, full_name: fullName || undefined }),
      });

      if (!response.ok) throw new Error("Scan failed");

      const data = await response.json();
      setResult(data);
    } catch {
      setError("Failed to complete scan. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high": return "text-red-500";
      case "medium": return "text-yellow-500";
      case "low": return "text-green-500";
      default: return "text-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-[#0E1117]">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6">
        <Link href="/" className="text-2xl font-bold text-white">
          Ghost<span className="text-[#2F80ED]">Me</span>
        </Link>
      </header>

      <main className="flex flex-col items-center justify-center px-8 py-20">
        <h1 className="text-4xl font-bold text-white mb-4">Free Privacy Scan</h1>
        <p className="text-gray-400 mb-12 text-center max-w-lg">
          Discover where your personal information is exposed online. Enter your details below to start.
        </p>

        {!result ? (
          <form onSubmit={handleScan} className="w-full max-w-md space-y-4">
            <div>
              <label htmlFor="email" className="block text-gray-300 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#2F80ED]"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="fullName" className="block text-gray-300 mb-2">
                Full Name (Optional)
              </label>
              <input
                type="text"
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 bg-[#1a1f2e] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#2F80ED]"
                placeholder="John Doe"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#2F80ED] text-white py-4 rounded-lg font-semibold hover:bg-[#1a6ed8] transition disabled:opacity-50"
            >
              {loading ? "Scanning..." : "Start Free Scan"}
            </button>
          </form>
        ) : (
          <div className="w-full max-w-md bg-[#1a1f2e] p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Scan Complete</h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Status</span>
                <span className="text-green-500 font-semibold">{result.status}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">Exposures Found</span>
                <span className="text-white font-semibold">{result.findings_count}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-400">Risk Level</span>
                <span className={`font-semibold uppercase ${getRiskColor(result.risk_level)}`}>
                  {result.risk_level}
                </span>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <Link
                href={`/dashboard?scan_id=${result.scan_id}`}
                className="block w-full bg-[#2F80ED] text-white py-3 rounded-lg font-semibold text-center hover:bg-[#1a6ed8] transition"
              >
                View Full Report
              </Link>
              <button
                onClick={() => setResult(null)}
                className="block w-full border border-gray-600 text-white py-3 rounded-lg font-semibold text-center hover:bg-gray-800 transition"
              >
                Scan Again
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
