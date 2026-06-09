export function Terms() {
  return (
    <main className="max-w-4xl mx-auto px-6 md:px-8 py-24 w-full flex-1">
      <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono text-xs font-bold mb-8 uppercase tracking-widest">
        <div className="w-2 h-2 bg-neutral-500"></div>
        LEGAL.SYS // STANDARD
      </div>
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-16 border-b border-neutral-900 pb-8">
        Terms of Service
      </h1>

      <div className="space-y-12 text-neutral-400 font-mono text-sm leading-relaxed">
        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">01. Service Provision</h2>
          <p>
            AUTOMATION.SOLVE provides industrial-grade hardware telemetry and data synchronization services. By deploying our hardware modules, you agree to an active Compliance Shield sub-agreement.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">02. Hardware Deployment & Self-Installation</h2>
          <p>
            Our A+ Suite kits are engineered for DIY, low-touch installation. You assume responsibility for physical placement and adhere to all local electrical and safety codes. We accept no liability for incidents arising from improper connection to high-voltage or pressurized mains.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">03. Telemetry & Uptime SLA</h2>
          <p>
            We guarantee 99.9% uptime for cloud processing under nominal cellular coverage. Interruptions resulting from localized rural grid outages or sub-tier ISP failures fall outside structural Service Level Agreements.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">04. Limitation of Liability</h2>
          <p>
            Sensors and alerting mechanisms provide auxiliary monitoring, not absolute prevention. AUTOMATION.SOLVE is not liable for structural damage, crop loss, or mechanical failure occurring despite real-time alerts. Always employ physical safety cut-offs.
          </p>
        </section>
      </div>
    </main>
  );
}
