import { Hero } from '../components/Hero';
import { SolutionCard } from '../components/SolutionCard';
import { solutionsData } from '../data';
import { Shield, Activity, Power, Waves, ThermometerSun, Map, Smartphone, CheckCircle2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HomeProps {
  onOpenModal: (id: string) => void;
}

export function Home({ onOpenModal }: HomeProps) {
  return (
    <main className="flex-1 w-full relative bg-[#050505]">
      <Hero />
      
      {/* 3. Problem/benefit section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 w-full relative border-b border-neutral-900">
        <div className="max-w-3xl mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 text-white uppercase tracking-tighter">Catch the problem before the drive-out.</h2>
          <p className="text-neutral-400 font-sans text-lg">
            Stop losing hours checking on distant infrastructure. Get immediate alerts when things go wrong, and verified peace of mind when they're right.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[
            { title: "Know when water is low", icon: Waves, status: "LEVEL NORMAL", color: "text-blue-500", border: "border-blue-500/30" },
            { title: "Detect pump trouble early", icon: Activity, status: "VIBRATION HIGH", color: "text-orange-500", border: "border-orange-500/30" },
            { title: "Watch barn climate", icon: ThermometerSun, status: "TEMP IN RANGE", color: "text-green-500", border: "border-green-500/30" },
            { title: "Find fence faults faster", icon: Power, status: "VOLTAGE DROP", color: "text-red-500", border: "border-red-500/30" },
            { title: "Verify gates & field checks", icon: Shield, status: "SECURE", color: "text-neutral-300", border: "border-neutral-600/30" },
            { title: "Monitor all sites centrally", icon: Map, status: "SYNCED", color: "text-orange-500", border: "border-orange-500/30" }
          ].map((benefit, i) => (
            <div key={i} className="bg-[#0a0a0a] border border-neutral-800 p-6 flex flex-col justify-between group hover:border-neutral-600 transition-colors">
              <div>
                <benefit.icon className={`w-6 h-6 mb-4 ${benefit.color}`} />
                <h3 className="font-bold text-lg text-white mb-2">{benefit.title}</h3>
              </div>
              <div className={`mt-6 inline-flex items-center gap-2 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest border ${benefit.border} ${benefit.color} bg-black/50 self-start`}>
                <div className={`w-1.5 h-1.5 rounded-full bg-current ${i % 2 !== 0 ? 'animate-pulse' : ''}`}></div>
                {benefit.status}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Hardware kits section */}
      <section id="suite" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 w-full relative bg-[#050505]">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div className="max-w-2xl border-l-4 border-orange-500 pl-4 md:pl-6">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-white uppercase tracking-tighter">Hardware Kits.</h2>
            <p className="text-neutral-400 font-sans text-lg">
              Rugged, field-ready monitoring modules. Select a kit below to view exactly what's included and how to install it.
            </p>
          </div>
          <div className="font-mono text-xs text-neutral-500 uppercase tracking-widest flex items-center gap-2">
            <div className="w-8 h-px bg-neutral-700"></div>
            Showing all {Object.values(solutionsData).length} kits
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {Object.values(solutionsData).map((solution) => (
            <SolutionCard 
              key={solution.id} 
              solution={solution} 
              onClick={onOpenModal} 
            />
          ))}
        </div>
      </section>

      {/* 5. How it works section */}
      <section id="how-it-works" className="w-full bg-[#0a0a0a] border-y border-neutral-900 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-white uppercase tracking-tighter">Online in minutes.</h2>
            <p className="text-neutral-400 font-sans text-lg">
              We built our hardware for farmers, not IT departments. Most kits install with basic tools and no wiring experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-px bg-neutral-800 border-t border-dashed border-neutral-700"></div>
            
            {[
              { step: "01", title: "Install the Kit", desc: "Mount the sensor and plug in or power on the battery. Our robust casings handle weather and livestock." },
              { step: "02", title: "Connect the Site", desc: "Each kit links instantly to our long-range cellular hubs. No Wi-Fi required at the monitoring point." },
              { step: "03", title: "Get Alerts Anywhere", desc: "Set your thresholds in the mobile dashboard. Receive texts or push notifications the second things go out of bounds." }
            ].map((item, i) => (
              <div key={i} className="relative z-10 bg-[#0a0a0a] md:bg-transparent flex flex-col items-center md:items-start text-center md:text-left">
                <div className="w-16 h-16 bg-neutral-900 border-2 border-orange-500 text-orange-500 font-black text-2xl flex items-center justify-center mb-6 shadow-[4px_4px_0_0_rgba(249,115,22,1)]">
                  {item.step}
                </div>
                <h3 className="font-bold text-xl text-white mb-3 uppercase tracking-tight">{item.title}</h3>
                <p className="text-neutral-400 font-sans leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dashboard section */}
      <section id="dashboard" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 w-full relative">
        <div className="lg:grid lg:grid-cols-2 gap-12 items-center">
          <div className="mb-12 lg:mb-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono text-[10px] font-bold mb-6 uppercase tracking-widest">
              <Smartphone className="w-3 h-3" /> COMMAND CENTER
            </div>
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-white uppercase tracking-tighter">Your entire operation on one screen.</h2>
            <p className="text-neutral-400 font-sans text-lg mb-8 leading-relaxed">
              Don't log into five different apps to check your farm. SiteSentinel aggregates pump health, water levels, fence voltage, and gate access into a single, exception-based monitoring dashboard.
            </p>
            
            <ul className="space-y-4 font-mono text-sm">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-neutral-300">Exception-first monitoring (only alerts you when needed)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-neutral-300">Instant mobile push notifications & SMS</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                <span className="text-neutral-300">Simple threshold rules and automation triggers</span>
              </li>
            </ul>
          </div>
          
          <div className="border border-neutral-800 bg-[#050505] p-2 relative shadow-2xl">
            <div className="border border-neutral-800 bg-[#0a0a0a] flex flex-col h-[400px]">
              <div className="border-b border-neutral-800 p-3 flex justify-between items-center bg-black">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-neutral-700"></div>
                  <div className="w-2 h-2 rounded-full bg-neutral-700"></div>
                  <div className="w-2 h-2 rounded-full bg-neutral-700"></div>
                </div>
                <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">SiteSentinel Mobile Dash</div>
                <div className="w-12"></div>
              </div>
              <div className="flex-1 p-4 flex gap-4">
                <div className="w-1/3 border-r border-neutral-800 pr-4 flex flex-col gap-2">
                  <div className="p-2 border border-orange-500/30 bg-orange-500/10 text-orange-500 font-mono text-[10px] uppercase">
                    North Pump House [!]
                  </div>
                  <div className="p-2 border border-neutral-800 text-neutral-400 font-mono text-[10px] uppercase">
                    Main Tank (OK)
                  </div>
                  <div className="p-2 border border-neutral-800 text-neutral-400 font-mono text-[10px] uppercase">
                    Coop Climate (OK)
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="font-mono text-xs text-orange-500 uppercase tracking-widest mb-1">Vibration Alert</div>
                      <div className="font-bold text-white text-lg">North Pump House</div>
                    </div>
                    <div className="px-2 py-1 bg-orange-500 text-black font-mono text-[10px] font-bold">2 MIN AGO</div>
                  </div>
                  <div className="flex-1 border border-neutral-800 bg-black flex items-end p-4 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center opacity-30">
                      <svg viewBox="0 0 100 40" className="w-full h-24 stroke-orange-500 fill-none" preserveAspectRatio="none">
                        <path d="M0,20 Q10,20 20,10 T40,20 T60,5 T80,30 T100,20" strokeWidth="2" />
                      </svg>
                    </div>
                    <div className="relative z-10 w-full flex justify-between text-neutral-500 font-mono text-[9px]">
                      <span>-24h</span>
                      <span>Now</span>
                    </div>
                  </div>
                  <button className="w-full mt-4 bg-white text-black font-mono text-xs py-2 uppercase font-bold hover:bg-neutral-200">
                    Acknowledge Alert
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Use cases section */}
      <section id="use-cases" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 w-full relative border-t border-neutral-900">
        <h2 className="text-3xl md:text-4xl font-black mb-10 text-white uppercase tracking-tighter text-center">Built for real operational problems.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { tag: "Livestock Water", title: "Never let troughs run dry", text: "Receive alerts when water levels drop unexpectedly due to leaks or broken float valves." },
            { tag: "Pump Health", title: "Catch failing bearings", text: "Vibration and heat sensors detect motor degradation before the pump burns out completely." },
            { tag: "Barn Climate", title: "Prevent heat stress", text: "Monitor poultry houses and barns. Trigger backup fans if primary ventilation fails." },
            { tag: "Perimeter", title: "Verify electric fences", text: "Get an SMS the moment your fence voltage drops below effective levels." },
            { tag: "Access", title: "Audit remote gates", text: "Know exactly when contractors or employees checked physical boundary gates." },
            { tag: "Storage", title: "Protect grain & feed", text: "Track deep-bin temperature and moisture to prevent costly spoilage." }
          ].map((useCase, i) => (
            <div key={i} className="bg-[#0a0a0a] border border-neutral-800 p-6 hover:border-orange-500/50 transition-colors cursor-pointer group">
              <div className="font-mono text-[10px] text-orange-500 uppercase tracking-widest mb-3">USE CASE // {useCase.tag}</div>
              <h3 className="font-bold text-white text-lg mb-2">{useCase.title}</h3>
              <p className="text-neutral-400 font-sans text-sm leading-relaxed mb-4">{useCase.text}</p>
              <div className="flex items-center text-xs font-mono text-neutral-500 group-hover:text-white transition-colors uppercase">
                Explore solution <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Social proof / trust section */}
      <section id="trust" className="w-full bg-[#0a0a0a] border-y border-neutral-900 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black mb-6 text-white uppercase tracking-tighter">Trusted in harsh conditions.</h2>
              <p className="text-neutral-400 font-sans text-lg mb-8 leading-relaxed">
                Our equipment is currently monitoring thousands of acres across extreme climates—from freezing northern ranches to sweltering southern poultry farms.
              </p>
              
              <div className="grid grid-cols-2 gap-6 font-mono">
                <div className="border-l-2 border-orange-500 pl-4">
                  <div className="text-3xl font-black text-white">99.9%</div>
                  <div className="text-xs text-neutral-500 uppercase mt-1">Uptime SLA</div>
                </div>
                <div className="border-l-2 border-orange-500 pl-4">
                  <div className="text-3xl font-black text-white">IP67</div>
                  <div className="text-xs text-neutral-500 uppercase mt-1">Weather Rating</div>
                </div>
              </div>
            </div>

            <div className="bg-[#050505] border border-neutral-800 p-6 md:p-8 relative">
              <div className="absolute -top-3 -left-3 text-4xl text-neutral-800 font-serif">"</div>
              <p className="text-lg md:text-xl text-neutral-300 font-sans leading-relaxed relative z-10 italic">
                We used to drive an hour each way just to check the north well pump. Installing PulseGuard took 10 minutes, and now we know exactly what's happening from the kitchen table. It paid for itself in saved fuel the first month.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center font-bold text-neutral-400 font-mono">JD</div>
                <div>
                  <div className="font-bold text-white uppercase text-sm">J. Davis</div>
                  <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">Cattle Ranch Operator</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SEO content strip */}
      <section id="seo" className="max-w-7xl mx-auto px-4 md:px-8 py-16 w-full relative">
        <div className="max-w-4xl">
          <h2 className="text-xl font-bold text-white mb-4">About Remote Farm & Ranch Monitoring Systems</h2>
          <p className="text-neutral-400 text-sm leading-relaxed mb-6">
            Managing a large property requires constant vigilance. Traditional farming relies on manual inspections, costing valuable time and fuel. <strong>AUTOMATION.SOLVE</strong> provides rugged, reliable remote farm monitoring solutions designed specifically for rural infrastructure. Whether you need a <Link to="/remote-water-monitoring" className="text-orange-500 hover:underline">livestock water monitoring system</Link> to ensure tanks are full, <a href="#suite" className="text-orange-500 hover:underline">remote pump monitoring</a> to track electrical health, or <a href="#suite" className="text-orange-500 hover:underline">electric fence monitoring</a> to maintain perimeter security, our DIY kits offer real-time alerts directly to your phone. We also offer specialized solutions for <a href="#suite" className="text-orange-500 hover:underline">freeze alerts</a> and <a href="#suite" className="text-orange-500 hover:underline">leak detection</a>. By catching issues like well pump short-cycling or barn temperature fluctuations early, operators can protect critical assets and eliminate unnecessary drive-outs.
          </p>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-32 w-full relative border-t border-neutral-900 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-12 h-12 bg-orange-500/10 border border-orange-500/30 text-orange-500 flex items-center justify-center mx-auto mb-8 shadow-[0_0_16px_rgba(249,115,22,0.15)]">
             <Activity className="w-6 h-6" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-6 text-white uppercase tracking-tighter">Ready to stop guessing?</h2>
          <p className="text-neutral-400 font-sans text-lg mb-10 leading-relaxed">
            Equip your property with industrial-grade monitoring today. No complicated wiring, just reliable alerts when you need them.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6 font-mono">
            <a href="#suite" className="px-8 py-4 font-mono uppercase tracking-widest bg-orange-500 text-black border-2 border-orange-500 font-bold text-sm hover:bg-transparent hover:text-orange-500 transition-all shadow-[4px_4px_0_0_rgba(249,115,22,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] w-full sm:w-auto">
              [ View Hardware Kits ]
            </a>
            <a href="mailto:contact@automationsolve.com" className="px-8 py-4 font-mono uppercase tracking-widest bg-transparent text-white border-2 border-neutral-700 hover:border-white transition-all text-sm font-bold w-full sm:w-auto">
              Contact Sales
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
