import Link from "next/link";
import Image from "next/image";
import OneSignalInit from "../components/OneSignalInit";
import TeamSubscribeButton from "../components/TeamSubscribeButton";

export default function Mets() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002D72] via-[#001d4a] to-[#0a1628] relative overflow-hidden">
      <OneSignalInit />
      
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#FF5910]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#002D72]/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#FF5910]/10 rounded-full blur-3xl"></div>
        
        {/* Horizontal grid pattern - spans full width */}
        <div className="absolute inset-0 opacity-[0.08]" style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent 0px,
            transparent 28px,
            #FF5910 28px,
            #FF5910 30px
          ),
          repeating-linear-gradient(
            90deg,
            transparent 0px,
            transparent 28px,
            #FF5910 28px,
            #FF5910 30px
          )`
        }}></div>
      </div>

      {/* Back Navigation */}
      <nav className="relative z-10 p-6">
        <Link href="/" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to MLB
        </Link>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center px-6 py-8 min-h-[calc(100vh-88px)]">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
              <Image
                src="/mets-logo.svg"
                alt="Mets Logo"
                width={100}
                height={100}
                className="drop-shadow-2xl rounded"
              />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Mets Fan Zone
          </h1>
          <p className="text-lg text-white/70 max-w-md mx-auto">
            Get the latest Mets news, game scores, and exclusive updates delivered directly to your device.
          </p>
        </div>

        {/* Subscribe Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl mb-12 max-w-md w-full">
          <h2 className="text-xl font-semibold text-white mb-2 text-center">Subscribe to Mets News</h2>
          <p className="text-white/60 text-center mb-6">
            Never miss a home run, trade, or breaking story.
          </p>
          <div className="flex justify-center">
            <TeamSubscribeButton
              teamName="Mets"
              tagKey="metsnews"
              logoSrc="/mets-logo.svg"
              buttonColor="#FF5910"
              buttonHoverColor="#cc470d"
            />
          </div>
        </div>

        {/* Team Navigation */}
        <div className="text-center">
          <p className="text-white/50 text-sm uppercase tracking-widest mb-4">Explore Other Teams</p>
          <Link href="/yankees">
            <div className="group flex items-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105">
              <Image
                src="/yankees-logo.svg"
                alt="Yankees"
                width={40}
                height={40}
                className="rounded"
              />
              <span className="text-white font-medium">New York Yankees</span>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
