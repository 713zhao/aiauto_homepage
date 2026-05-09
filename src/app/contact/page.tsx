import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MessageCircle, Send, Video, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/fade-in";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex flex-col hover:opacity-80 transition-opacity">
            <div className="flex items-center gap-2">
              <img src="/flowbot.svg" alt="FlowBot Logo" className="w-8 h-8" />
              <span className="font-bold text-xl tracking-tight">FlowBot</span>
            </div>
            <span className="text-[9px] text-gray-400 tracking-[0.2em] font-medium mt-0.5 ml-10">AUTOMATE. ASSIST. GROW.</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" className="text-gray-300 hover:text-white">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-black to-black -z-10"></div>
        <FadeIn direction="up" className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Ready to automate your business? Reach out to us on any of the platforms below.
          </p>
        </FadeIn>
      </section>

      {/* Contact Grid */}
      <section className="pb-32 relative z-10">
        <FadeIn direction="up" delay={0.2} className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Email */}
            <Card className="bg-black/40 border-white/10 hover:border-blue-500/50 hover:bg-white/[0.02] transition-all group">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-blue-500/20">
                  <Mail className="w-7 h-7 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                <p className="text-gray-400 mb-4 text-sm">Drop us a line anytime.</p>
                <a href="mailto:713.zhao@gmail.com" className="text-blue-400 hover:text-blue-300 font-medium">
                  713.zhao@gmail.com
                </a>
              </CardContent>
            </Card>

            {/* Phone */}
            <Card className="bg-black/40 border-white/10 hover:border-emerald-500/50 hover:bg-white/[0.02] transition-all group">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-emerald-500/20">
                  <Phone className="w-7 h-7 text-emerald-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Phone</h3>
                <p className="text-gray-400 mb-4 text-sm">Call us directly.</p>
                <a href="tel:+6593287628" className="text-emerald-400 hover:text-emerald-300 font-medium">
                  +65 9328 7628
                </a>
              </CardContent>
            </Card>

            {/* WhatsApp */}
            <Card className="bg-black/40 border-white/10 hover:border-green-500/50 hover:bg-white/[0.02] transition-all group">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-green-500/20">
                  <MessageCircle className="w-7 h-7 text-green-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">WhatsApp</h3>
                <p className="text-gray-400 mb-4 text-sm">Chat with us instantly.</p>
                <a href="https://wa.me/6593287628" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-green-300 font-medium">
                  +65 9328 7628
                </a>
              </CardContent>
            </Card>

            {/* Telegram */}
            <Card className="bg-black/40 border-white/10 hover:border-cyan-500/50 hover:bg-white/[0.02] transition-all group">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-cyan-500/20">
                  <Send className="w-7 h-7 text-cyan-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Telegram</h3>
                <p className="text-gray-400 mb-4 text-sm">Connect with our bot.</p>
                <a href="https://t.me/+6593287628" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 font-medium">
                  +65 9328 7628
                </a>
              </CardContent>
            </Card>

            {/* Twitter / X */}
            <Card className="bg-black/40 border-white/10 hover:border-gray-300/50 hover:bg-white/[0.02] transition-all group">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-white/20">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Twitter / X</h3>
                <p className="text-gray-400 mb-4 text-sm">Follow our updates.</p>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white font-medium">
                  @FlowBot
                </a>
              </CardContent>
            </Card>

            {/* Facebook */}
            <Card className="bg-black/40 border-white/10 hover:border-blue-600/50 hover:bg-white/[0.02] transition-all group">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-blue-600/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-blue-600/20">
                  <svg className="w-7 h-7 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Facebook</h3>
                <p className="text-gray-400 mb-4 text-sm">Join our community.</p>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 font-medium">
                  FlowBot Official
                </a>
              </CardContent>
            </Card>

            {/* TikTok */}
            <Card className="bg-black/40 border-white/10 hover:border-pink-500/50 hover:bg-white/[0.02] transition-all group lg:col-start-2">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-pink-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform group-hover:bg-pink-500/20">
                  <Video className="w-7 h-7 text-pink-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">TikTok</h3>
                <p className="text-gray-400 mb-4 text-sm">Watch our tutorials.</p>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-pink-400 hover:text-pink-300 font-medium">
                  @flowbot_ai
                </a>
              </CardContent>
            </Card>

          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <img src="/flowbot.svg" alt="FlowBot Logo" className="w-8 h-8" />
                <span className="font-bold text-xl tracking-tight text-white">FlowBot</span>
              </div>
              <span className="text-[9px] text-gray-500 tracking-[0.2em] font-medium mt-0.5 ml-10">AUTOMATE. ASSIST. GROW.</span>
            </div>
            <div className="text-sm text-gray-600">
              © {new Date().getFullYear()} FlowBot. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}