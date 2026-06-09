export function Privacy() {
  return (
    <main className="max-w-4xl mx-auto px-6 md:px-8 py-24 w-full flex-1">
      <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-neutral-900 border border-neutral-800 text-neutral-400 font-mono text-xs font-bold mb-8 uppercase tracking-widest">
        <div className="w-2 h-2 bg-neutral-500"></div>
        DATA.PROTOCOL // IMMUTABLE
      </div>
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-16 border-b border-neutral-900 pb-8">
        Privacy Policy
      </h1>

      <div className="space-y-12 text-neutral-400 font-mono text-sm leading-relaxed">
        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">01. Zero-Touch Architecture</h2>
          <p>
            Our core operating principle is "Data Minimal." AUTOMATION.SOLVE hardware collects strictly operational telemetry: voltage, fluid levels, thermal drift, and operational states. We do not aggregate personally identifiable consumer data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">02. Telemetry Transmission</h2>
          <p>
            Sensor strings transmit end-to-end encrypted packet hashes via LTE-M and Sub-Ghz channels. Metadata is immediately separated from node location identities inside the central intake gateway.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">03. Audit Trails & Logs</h2>
          <p>
            Compliance log files (e.g., GateLog NFC scans) map physical proximity identifiers to authenticated facility operators. These records are isolated under AES-256 layer encryption and strictly reserved for your internal compliance and regulatory use.
          </p>
        </section>
        
        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">04. Third-Party Integrations</h2>
          <p>
            We do not syndicate, sell, or broker infrastructure data to external brokers. When bridging SiteSentinel to external enterprise platforms (e.g., Supabase, SCADA integrations), you dictate the authentication bounds via dedicated API keys.
          </p>
        </section>
      </div>
    </main>
  );
}
