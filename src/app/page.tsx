import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bot, CalendarCheck, Zap, MessageCircle, Clock, LineChart, Globe, Star, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ChatWidget } from "@/components/chat-widget";
import { FadeIn } from "@/components/fade-in";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <img src="/flowbot.svg" alt="FlowBot Logo" className="w-8 h-8" />
              <span className="font-bold text-xl tracking-tight">FlowBot</span>
            </div>
            <span className="text-[9px] text-gray-400 tracking-[0.2em] font-medium mt-0.5 ml-10">AUTOMATE. ASSIST. GROW.</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <Link href="#services" className="hover:text-white transition-colors">Services</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="#faq" className="hover:text-white transition-colors">FAQ</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/contact">
              <Button variant="ghost" className="hidden md:inline-flex text-gray-300 hover:text-white">Contact</Button>
            </Link>
            <Link href="/contact">
              <Button className="bg-white text-black hover:bg-gray-200 rounded-full font-medium">Book Demo</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/40 via-black to-black -z-10"></div>
        <FadeIn direction="up" className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
            Enterprise AI Solutions
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            AI Automation For <br className="hidden md:block" /> Modern Businesses
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Automate customer support, bookings, and workflows with AI-powered WhatsApp and Telegram systems.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="lg" className="h-12 px-8 bg-white text-black hover:bg-gray-200 rounded-full text-base font-medium w-full">
                Book a Demo
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="h-12 px-8 rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white text-base w-full">
                Contact Us
              </Button>
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 border-t border-white/5">
        <FadeIn direction="up" className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Intelligent Services</h2>
            <p className="text-gray-400">Powerful automation tools tailored for your business needs.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-colors group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6 text-blue-500" />
                </div>
                <CardTitle className="text-xl text-white">AI Chatbot System</CardTitle>
                <CardDescription className="text-gray-400">Omnichannel support</CardDescription>
              </CardHeader>
              <CardContent className="text-gray-300">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> WhatsApp integration</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Telegram integration</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Automated replies</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Customer support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-colors group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <CalendarCheck className="w-6 h-6 text-purple-500" />
                </div>
                <CardTitle className="text-xl text-white">AI Booking System</CardTitle>
                <CardDescription className="text-gray-400">Streamlined scheduling</CardDescription>
              </CardHeader>
              <CardContent className="text-gray-300">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Appointment scheduling</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Smart reminders</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Workflow automation</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500" /> Payment support</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-black/40 border-white/10 hover:border-white/20 transition-colors group">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Bot className="w-6 h-6 text-emerald-500" />
                </div>
                <CardTitle className="text-xl text-white">Personal AI Assistant</CardTitle>
                <CardDescription className="text-gray-400">Internal operations</CardDescription>
              </CardHeader>
              <CardContent className="text-gray-300">
                <ul className="space-y-2">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Internal company assistant</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Knowledge search</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> AI workflow assistant</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Productivity automation</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </FadeIn>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 border-t border-white/5 bg-white/[0.02]">
        <FadeIn direction="up" className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose FlowBot</h2>
            <p className="text-gray-400">Built for scale, designed for performance.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <Clock className="w-8 h-8 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">24/7 AI Support</h3>
              <p className="text-sm text-gray-400">Never miss a customer inquiry</p>
            </div>
            <div>
              <Zap className="w-8 h-8 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Fast Deployment</h3>
              <p className="text-sm text-gray-400">Go live in days, not months</p>
            </div>
            <div>
              <Bot className="w-8 h-8 text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Custom AI</h3>
              <p className="text-sm text-gray-400">Tailored to your exact workflow</p>
            </div>
            <div>
              <LineChart className="w-8 h-8 text-emerald-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Reduce Work</h3>
              <p className="text-sm text-gray-400">Automate repetitive manual tasks</p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 border-t border-white/5">
        <FadeIn direction="up" className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-400">Scale your automation as your business grows.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-black/40 border-white/10 flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl text-white">Starter</CardTitle>
                <CardDescription className="text-gray-400">Perfect for small businesses</CardDescription>
                <div className="text-4xl font-bold text-white mt-4">$299<span className="text-lg text-gray-500 font-normal">/mo</span></div>
              </CardHeader>
              <CardContent className="flex-1 text-gray-300">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-gray-500" /> Basic AI Chatbot</li>
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-gray-500" /> WhatsApp Integration</li>
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-gray-500" /> 1,000 Messages/mo</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-white/10 text-white hover:bg-white/20">Get Started</Button>
              </CardFooter>
            </Card>

            <div className="relative scale-105 z-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-20 whitespace-nowrap">RECOMMENDED</div>
              <Card className="bg-blue-950/20 border-blue-500/50 flex flex-col h-full shadow-2xl shadow-blue-900/20">
                <CardHeader>
                  <CardTitle className="text-xl text-white">Business</CardTitle>
                  <CardDescription className="text-gray-300">For growing teams</CardDescription>
                  <div className="text-4xl font-bold text-white mt-4">$799<span className="text-lg text-gray-400 font-normal">/mo</span></div>
                </CardHeader>
                <CardContent className="flex-1 text-gray-200">
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-blue-400" /> Advanced AI Workflows</li>
                    <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-blue-400" /> Omni-channel Support</li>
                    <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-blue-400" /> Automated Bookings</li>
                    <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-blue-400" /> 10,000 Messages/mo</li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Start Free Trial</Button>
                </CardFooter>
              </Card>
            </div>

            <Card className="bg-black/40 border-white/10 flex flex-col">
              <CardHeader>
                <CardTitle className="text-xl text-white">Enterprise</CardTitle>
                <CardDescription className="text-gray-400">Custom scale solutions</CardDescription>
                <div className="text-4xl font-bold text-white mt-4">Custom</div>
              </CardHeader>
              <CardContent className="flex-1 text-gray-300">
                <ul className="space-y-3">
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-gray-500" /> Custom LLM Training</li>
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-gray-500" /> Dedicated Support</li>
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-gray-500" /> Unlimited Volume</li>
                  <li className="flex items-center gap-2"><Zap className="w-4 h-4 text-gray-500" /> SLA Guarantee</li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-white/10 text-white hover:bg-white/20">Contact Sales</Button>
              </CardFooter>
            </Card>
          </div>
        </FadeIn>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 border-t border-white/5">
        <FadeIn direction="up" className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-white/10">
              <AccordionTrigger className="text-left text-white hover:text-blue-400">What platforms are supported?</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                We natively support WhatsApp, Telegram, and standard web chat interfaces. We can also integrate with your custom applications via our API.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-white/10">
              <AccordionTrigger className="text-left text-white hover:text-blue-400">Can AI integrate with WhatsApp?</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                Yes! We provide official WhatsApp Business API integration, allowing our AI to communicate directly with your customers on WhatsApp safely and reliably.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-white/10">
              <AccordionTrigger className="text-left text-white hover:text-blue-400">Do you support custom workflows?</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                Absolutely. Our system is designed to connect with your existing tools (CRM, scheduling, payment gateways) to create end-to-end automated workflows.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-white/10">
              <AccordionTrigger className="text-left text-white hover:text-blue-400">How long is deployment?</AccordionTrigger>
              <AccordionContent className="text-gray-400">
                Standard deployments take 1-2 weeks. Custom enterprise integrations may take 3-6 weeks depending on complexity and data requirements.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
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
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
            <div className="text-sm text-gray-600">
              © {new Date().getFullYear()} FlowBot. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Chat Button */}
      <ChatWidget />
    </div>
  );
}
