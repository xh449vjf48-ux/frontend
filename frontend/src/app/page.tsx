import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0E1117]">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6">
        <div className="text-2xl font-bold text-white">
          Ghost<span className="text-[#2F80ED]">Me</span>
        </div>
        <nav className="flex gap-6">
          <Link href="/login" className="text-gray-300 hover:text-white transition">
            Login
          </Link>
          <Link
            href="/register"
            className="bg-[#2F80ED] text-white px-4 py-2 rounded-lg hover:bg-[#1a6ed8] transition"
          >
            Sign Up
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 max-w-4xl">
          Take Back Control of Your
          <span className="text-[#2F80ED]"> Digital Footprint</span>
        </h1>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl">
          Discover where your personal data is exposed online and remove it from data brokers,
          people search sites, and the dark web.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/scan"
            className="bg-[#2F80ED] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#1a6ed8] transition"
          >
            Start Free Scan
          </Link>
          <Link
            href="#how-it-works"
            className="border border-gray-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition"
          >
            Learn More
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-12 mt-20">
          <div className="text-center">
            <div className="text-4xl font-bold text-[#2F80ED]">500+</div>
            <div className="text-gray-400">Data Sources Scanned</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#2F80ED]">98%</div>
            <div className="text-gray-400">Removal Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-[#2F80ED]">24/7</div>
            <div className="text-gray-400">Continuous Monitoring</div>
          </div>
        </div>
      </main>

      {/* How It Works */}
      <section id="how-it-works" className="px-8 py-20 bg-[#0A1F44]">
        <h2 className="text-3xl font-bold text-white text-center mb-12">How It Works</h2>
        <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
          <div className="bg-[#0E1117] p-8 rounded-xl w-80">
            <div className="text-4xl mb-4">1</div>
            <h3 className="text-xl font-semibold text-white mb-2">Scan</h3>
            <p className="text-gray-400">
              Enter your email to discover where your personal information appears online.
            </p>
          </div>
          <div className="bg-[#0E1117] p-8 rounded-xl w-80">
            <div className="text-4xl mb-4">2</div>
            <h3 className="text-xl font-semibold text-white mb-2">Review</h3>
            <p className="text-gray-400">
              See a detailed report of all exposures and their risk levels.
            </p>
          </div>
          <div className="bg-[#0E1117] p-8 rounded-xl w-80">
            <div className="text-4xl mb-4">3</div>
            <h3 className="text-xl font-semibold text-white mb-2">Remove</h3>
            <p className="text-gray-400">
              We handle the removal process with data brokers on your behalf.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-8 text-center text-gray-500">
        <p>&copy; 2024 GhostMe. All rights reserved.</p>
      </footer>
    </div>
  );
}
