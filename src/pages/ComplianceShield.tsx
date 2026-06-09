export function ComplianceShield() {
  return (
    <main className="max-w-4xl mx-auto px-6 md:px-8 py-24 w-full flex-1">
      <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-orange-500/10 border border-orange-500/30 text-orange-500 font-mono text-xs font-bold mb-8 uppercase tracking-widest">
        <div className="w-2 h-2 bg-orange-500 animate-pulse"></div>
        SYS.POSTURE // REGULATORY
      </div>
      <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white mb-16 border-b border-neutral-900 pb-8">
        Compliance Shield
      </h1>

      <div className="space-y-12 text-neutral-400 font-mono text-sm leading-relaxed">
        <section>
          <p className="text-lg font-bold text-white border-l-2 border-orange-500 pl-4 py-2 uppercase tracking-wider bg-neutral-900/50">
            Compliance Shield is our default risk-reduction and audit-ready framework backing every deployed sensor kit.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">01. EPA & State-Level Reporting</h2>
          <p>
            All logged metrics regarding fluid allocations, well drawdowns, and thermal stabilities are formatted for immediate ingestion by regulatory bodies. The Compliance Vault securely stores rolling 36-month verification chains to satisfy unannounced inspector audits.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">02. Incident Immutable Audits</h2>
          <p>
            In the event of infrastructure rupture or critical boundary breaches, our logging gateways snapshot system variables prior to failure. This non-repudiable timeline serves liability mitigation and expedites insurance claim verifications.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold font-sans text-white uppercase tracking-wider mb-4 text-orange-500">03. Active Operator Mandates</h2>
          <p>
            The framework actively tracks manual operations (e.g. NFC physical gate scans, parameter calibrations). If physical compliance gaps occur alongside mechanical faults, the system generates targeted operator violation alerts for internal hierarchy management.
          </p>
        </section>
      </div>
    </main>
  );
}
