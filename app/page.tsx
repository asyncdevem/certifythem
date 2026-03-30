import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="container mx-auto px-4 py-6 border-b border-neutral-200 dark:border-neutral-800">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#39894c] to-[#2d6e3c] rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#39894c] to-[#2d6e3c] bg-clip-text text-transparent">
              CertifyThem
            </span>
          </div>
          <div className="flex gap-4">
            <Link
              href="/search"
              className="px-4 py-2 text-neutral-700 hover:text-[#39894c] dark:text-neutral-300 dark:hover:text-[#39894c] transition-colors font-medium"
            >
              Search Certificate
            </Link>
            <Link
              href="/admin/login"
              className="px-6 py-2 bg-[#39894c] text-white rounded-lg hover:bg-[#2d6e3c] transition-all shadow-md hover:shadow-lg font-medium"
            >
              Admin Login
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center animate-fade-in-left">
        <div className="inline-block mb-4 px-4 py-2 bg-[#39894c]/10 dark:bg-[#39894c]/20 rounded-full">
          <span className="text-[#39894c] dark:text-[#4aa55f] text-sm font-semibold">
            ✨ Himmatkaar - Empowering Excellence
          </span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-6">
          Certificate Issuance
          <br />
          <span className="bg-gradient-to-r from-[#39894c] via-[#4aa55f] to-[#39894c] bg-clip-text text-transparent">
            Made Simple
          </span>
        </h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Automate certificate generation, enable instant verification via QR codes,
          and provide self-service certificate retrieval for your events.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/search"
            className="px-8 py-4 bg-[#39894c] text-white rounded-lg text-lg font-semibold hover:bg-[#2d6e3c] transition-all shadow-lg hover:shadow-xl hover:scale-105"
          >
            Find Your Certificate
          </Link>
          <Link
            href="/admin/login"
            className="px-8 py-4 border-2 border-[#39894c] text-[#39894c] dark:text-[#4aa55f] rounded-lg text-lg font-semibold hover:bg-[#39894c]/10 dark:hover:bg-[#39894c]/20 transition-all"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-neutral-900 dark:text-white mb-4">
          Why Choose CertifyThem?
        </h2>
        <p className="text-center text-neutral-600 dark:text-neutral-400 mb-12 max-w-2xl mx-auto">
          Powerful features designed to streamline your certificate management workflow
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="group bg-white dark:bg-neutral-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-neutral-200 dark:border-neutral-800 hover:border-[#39894c]/50 dark:hover:border-[#39894c]/50">
            <div className="w-14 h-14 bg-gradient-to-br from-[#39894c] to-[#2d6e3c] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
              Instant Generation
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              Upload participant data and generate hundreds of certificates in seconds with our automated system.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group bg-white dark:bg-neutral-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-neutral-200 dark:border-neutral-800 hover:border-[#39894c]/50 dark:hover:border-[#39894c]/50">
            <div className="w-14 h-14 bg-gradient-to-br from-[#4aa55f] to-[#39894c] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
              QR Verification
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              Every certificate includes a QR code for instant authenticity verification. Scan and verify in seconds.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group bg-white dark:bg-neutral-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-neutral-200 dark:border-neutral-800 hover:border-[#39894c]/50 dark:hover:border-[#39894c]/50">
            <div className="w-14 h-14 bg-gradient-to-br from-[#5bb96e] to-[#39894c] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
              Easy Search
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">
              Participants can find and download their certificates instantly using CNIC or email. No login required.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-neutral-50 dark:bg-neutral-900/50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-neutral-900 dark:text-white mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* For Admins */}
            <div className="animate-fade-in-left">
              <h3 className="text-2xl font-semibold text-[#39894c] dark:text-[#4aa55f] mb-6">
                For Organizers
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#39894c] text-white rounded-full flex items-center justify-center font-semibold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white">Create Event</h4>
                    <p className="text-neutral-600 dark:text-neutral-300">Set up your event with title, date, and description</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#39894c] text-white rounded-full flex items-center justify-center font-semibold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white">Upload Participants</h4>
                    <p className="text-neutral-600 dark:text-neutral-300">Bulk upload via CSV or add manually</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#39894c] text-white rounded-full flex items-center justify-center font-semibold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white">Generate Certificates</h4>
                    <p className="text-neutral-600 dark:text-neutral-300">Automatic generation with QR codes</p>
                  </div>
                </div>
              </div>
            </div>

            {/* For Users */}
            <div className="animate-fade-in-right">
              <h3 className="text-2xl font-semibold text-[#4aa55f] dark:text-[#5bb96e] mb-6">
                For Participants
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#4aa55f] text-white rounded-full flex items-center justify-center font-semibold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white">Search Certificate</h4>
                    <p className="text-neutral-600 dark:text-neutral-300">Enter your CNIC or email address</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#4aa55f] text-white rounded-full flex items-center justify-center font-semibold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white">Preview & Download</h4>
                    <p className="text-neutral-600 dark:text-neutral-300">View and download your certificate as PDF</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-[#4aa55f] text-white rounded-full flex items-center justify-center font-semibold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white">Verify Authenticity</h4>
                    <p className="text-neutral-600 dark:text-neutral-300">Scan QR code to verify certificate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
          Ready to Get Started?
        </h2>
        <p className="text-xl text-neutral-600 dark:text-neutral-300 mb-8 max-w-2xl mx-auto">
          Join organizations using CertifyThem to streamline their certificate management.
        </p>
        <Link
          href="/search"
          className="inline-block px-8 py-4 bg-[#39894c] text-white rounded-lg text-lg font-semibold hover:bg-[#2d6e3c] transition-all shadow-lg hover:shadow-xl hover:scale-105"
        >
          Search Your Certificate
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-[#151d17] dark:bg-[#0c120f] text-white py-12 border-t border-neutral-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-[#39894c] to-[#4aa55f] bg-clip-text text-transparent mb-4">
                CertifyThem
              </h3>
              <p className="text-neutral-400">
                Himmatkaar - Empowering organizations with automated certificate management.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[#4aa55f]">Quick Links</h4>
              <ul className="space-y-2 text-neutral-400">
                <li><Link href="/search" className="hover:text-[#39894c] transition-colors">Search Certificate</Link></li>
                <li><Link href="/admin/login" className="hover:text-[#39894c] transition-colors">Admin Login</Link></li>
                <li><Link href="/verify" className="hover:text-[#39894c] transition-colors">Verify Certificate</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[#4aa55f]">Support</h4>
              <ul className="space-y-2 text-neutral-400">
                <li><a href="#" className="hover:text-[#39894c] transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-[#39894c] transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-[#39894c] transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-400">
            <p>&copy; 2026 CertifyThem - Himmatkaar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
