"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface Finding {
  id: string;
  source: string;
  data_type: string;
  risk: string;
}

interface ScanData {
  scan_id: string;
  email: string;
  full_name: string | null;
  status: string;
  findings_count: number;
  risk_level: string;
  findings: Finding[];
}

function DashboardContent() {
  const searchParams = useSearchParams();
  const scanId = searchParams.get("scan_id");

  const [scanData, setScanData] = useState<ScanData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedFindings, setSelectedFindings] = useState<string[]>([]);
  const [removalRequested, setRemovalRequested] = useState(false);

  useEffect(() => {
    const fetchScanData = async () => {
      if (!scanId) {
        setError("No scan ID provided");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`http://localhost:8000/scan/${scanId}`);
        if (!response.ok) throw new Error("Failed to fetch scan data");
        const data = await response.json();
        setScanData(data);
      } catch {
        setError("Failed to load scan results");
      } finally {
        setLoading(false);
      }
    };

    fetchScanData();
  }, [scanId]);

  const toggleFinding = (id: string) => {
    setSelectedFindings((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    if (scanData) {
      setSelectedFindings(scanData.findings.map((f) => f.id));
    }
  };

  const requestRemoval = async () => {
    if (!scanId || selectedFindings.length === 0) return;

    try {
      const response = await fetch("http://localhost:8000/removal-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scan_id: scanId, finding_ids: selectedFindings }),
      });

      if (!response.ok) throw new Error("Failed to submit removal request");
      setRemovalRequested(true);
    } catch {
      setError("Failed to submit removal request");
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high": return "bg-red-500/20 text-red-400 border-red-500/30";
      case "medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "low": return "bg-green-500/20 text-green-400 border-green-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0E1117] flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0E1117] flex flex-col items-center justify-center">
        <div className="text-red-500 mb-4">{error}</div>
        <Link href="/scan" className="text-[#2F80ED] hover:underline">
          Start a new scan
        </Link>
      </div>
    );
  }

  if (removalRequested) {
    return (
      <div className="min-h-screen bg-[#0E1117] flex flex-col items-center justify-center px-8">
        <div className="text-6xl mb-6">✓</div>
        <h1 className="text-3xl font-bold text-white mb-4">Removal Request Submitted</h1>
        <p className="text-gray-400 text-center max-w-md mb-8">
          We&apos;ve received your request to remove {selectedFindings.length} exposures.
          We&apos;ll process this within 24-48 hours.
        </p>
        <Link
          href="/"
          className="bg-[#2F80ED] text-white px-6 py-3 rounded-lg hover:bg-[#1a6ed8] transition"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0E1117]">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-800">
        <Link href="/" className="text-2xl font-bold text-white">
          Ghost<span className="text-[#2F80ED]">Me</span>
        </Link>
        <Link href="/scan" className="text-[#2F80ED] hover:underline">
          New Scan
        </Link>
      </header>

      <main className="px-8 py-12 max-w-6xl mx-auto">
        {/* Summary */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-white mb-2">Scan Results</h1>
          <p className="text-gray-400">Scanned: {scanData?.email}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#1a1f2e] p-6 rounded-xl">
            <div className="text-gray-400 text-sm mb-1">Total Exposures</div>
            <div className="text-4xl font-bold text-white">{scanData?.findings_count}</div>
          </div>
          <div className="bg-[#1a1f2e] p-6 rounded-xl">
            <div className="text-gray-400 text-sm mb-1">Risk Level</div>
            <div className={`text-4xl font-bold uppercase ${scanData?.risk_level === "high" ? "text-red-500" : scanData?.risk_level === "medium" ? "text-yellow-500" : "text-green-500"}`}>
              {scanData?.risk_level}
            </div>
          </div>
          <div className="bg-[#1a1f2e] p-6 rounded-xl">
            <div className="text-gray-400 text-sm mb-1">Status</div>
            <div className="text-4xl font-bold text-green-500">{scanData?.status}</div>
          </div>
        </div>

        {/* Findings */}
        <div className="bg-[#1a1f2e] rounded-xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-white">Findings</h2>
            <button onClick={selectAll} className="text-[#2F80ED] hover:underline text-sm">
              Select All
            </button>
          </div>

          <div className="space-y-3">
            {scanData?.findings.map((finding) => (
              <div
                key={finding.id}
                className={`flex items-center gap-4 p-4 rounded-lg border ${selectedFindings.includes(finding.id) ? "border-[#2F80ED] bg-[#2F80ED]/10" : "border-gray-700"} cursor-pointer transition`}
                onClick={() => toggleFinding(finding.id)}
              >
                <input
                  type="checkbox"
                  checked={selectedFindings.includes(finding.id)}
                  onChange={() => toggleFinding(finding.id)}
                  className="w-5 h-5 accent-[#2F80ED]"
                />
                <div className="flex-1">
                  <div className="text-white font-medium">{finding.source}</div>
                  <div className="text-gray-400 text-sm">Data type: {finding.data_type}</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs border ${getRiskColor(finding.risk)}`}>
                  {finding.risk}
                </span>
              </div>
            ))}
          </div>

          {selectedFindings.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-700 flex justify-between items-center">
              <span className="text-gray-400">
                {selectedFindings.length} exposure{selectedFindings.length > 1 ? "s" : ""} selected
              </span>
              <button
                onClick={requestRemoval}
                className="bg-[#2F80ED] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#1a6ed8] transition"
              >
                Request Removal
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0E1117] flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
