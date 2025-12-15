import Link from 'next/link'
import Image from 'next/image'
import OneSignalInit from './components/OneSignalInit';
import TeamSubscribeButton from './components/TeamSubscribeButton';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002D72] via-[#001d4a] to-[#041E42] relative overflow-hidden">
      <OneSignalInit />
      
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#BF0D3E]/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#002D72]/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Image
              src="/mlb-logo.svg"
              alt="MLB Logo"
              width={120}
              height={70}
              className="drop-shadow-2xl"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            MLB Notifications
          </h1>
          <p className="text-lg text-white/70 max-w-md mx-auto">
            Stay up to date with the latest scores, news, and updates from Major League Baseball.
          </p>
        </div>

        {/* Subscribe Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl mb-12 max-w-md w-full">
          <h2 className="text-xl font-semibold text-white mb-2 text-center">Get MLB Updates</h2>
          <p className="text-white/60 text-center mb-6">
            Subscribe to receive push notifications for breaking news and highlights.
          </p>
          <div className="flex justify-center">
            <TeamSubscribeButton
              teamName="MLB"
              tagKey="mlbnews"
              logoSrc="/mlb-logo.svg"
              buttonColor="#BF0D3E"
              buttonHoverColor="#9a0a32"
            />
          </div>
        </div>

        {/* Team Navigation */}
        <div className="text-center">
          <p className="text-white/50 text-sm uppercase tracking-widest mb-4">Choose Your Team</p>
          <div className="flex flex-col sm:flex-row gap-4">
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
            <Link href="/mets">
              <div className="group flex items-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105">
                <Image
                  src="/mets-logo.svg"
                  alt="Mets"
                  width={40}
                  height={40}
                  className="rounded"
                />
                <span className="text-white font-medium">New York Mets</span>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
