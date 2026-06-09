import { Link } from 'react-router-dom';

export function InsightsPump() {
  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
      {/* SEO Breadcrumbs / Header area */}
      <div className="mb-12 border-l-4 border-orange-500 pl-6">
        <div className="inline-flex items-center gap-3 px-3 py-1 bg-orange-500/10 border border-orange-500/30 text-orange-500 font-mono text-[10px] font-bold mb-6 uppercase tracking-widest">
          FIELD GUIDE // DIAGNOSTICS
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tighter text-white uppercase">
          How to Stop Your Well Pump from Short Cycling (And Save Your Motor)
        </h1>
        <div className="flex items-center gap-4 text-xs font-mono font-bold text-neutral-500 uppercase">
          <span>By: John // Systems Specialist</span>
          <span>•</span>
          <span>4 Min Read</span>
        </div>
      </div>

      <article className="max-w-none font-mono text-neutral-400">
        <p className="text-lg md:text-xl text-neutral-300 mb-8 leading-relaxed">
          If your well pump is clicking on and off every few seconds, you have a problem. In the industry, we call this "short cycling."
        </p>

        <p className="mb-8">
          It’s annoying to listen to, but the real issue is what it’s doing to your motor. Every time a heavy pump starts up, it draws a massive spike of electricity. Doing that over and over generates huge amounts of heat. If you don't catch it early, short cycling will literally cook your pump motor from the inside out. Let's break down why this happens and how to fix it before you're stuck paying for a $2,000 replacement.
        </p>

        <h2 className="text-2xl font-black text-white uppercase tracking-tighter mt-12 mb-6">What Causes a Well Pump to Short Cycle?</h2>
        <p className="mb-6">Most of the time, the pump itself isn't the problem. The issue is usually the equipment managing the water pressure. Here are the three most common culprits:</p>
        
        <ul className="mb-8 space-y-4">
          <li><strong>1. A Waterlogged Pressure Tank:</strong> Your pressure tank has a rubber bladder inside filled with air. This air acts like a shock absorber. If that bladder tears, the tank fills entirely with water. Because water doesn't compress, the pressure spikes instantly, shutting the pump off. A second later, the pressure drops, and the pump kicks right back on.</li>
          <li><strong>2. A Bad Pressure Switch:</strong> The small gray box near your pressure tank tells the pump when to turn on and off. If the contacts inside get corroded or welded shut by electrical arcing, it sends erratic signals to the pump.</li>
          <li><strong>3. A Hidden Water Leak:</strong> If there is a massive leak in your underground pipe or a stuck toilet flapper valve, the pump will constantly turn on to replace the lost water.</li>
        </ul>

        <h2 className="text-2xl font-black text-white uppercase tracking-tighter mt-12 mb-6">How to Test Your Pressure Tank (The 5-Minute Check)</h2>
        <p className="mb-6">You don't need to be an electrician to check your pressure tank. Try this simple test:</p>
        <ul className="mb-10 space-y-2 list-disc list-inside bg-[#0a0a0a] border border-neutral-800 p-6 md:p-8 font-mono text-sm shadow-[6px_6px_0_0_rgba(249,115,22,0.1)]">
          <li>Turn off the power to your well pump at the breaker.</li>
          <li>Open a faucet until no more water comes out. This empties the tank.</li>
          <li>Find the air valve on top of the pressure tank (it looks just like a car tire valve).</li>
          <li>Use a standard tire pressure gauge to check the PSI.</li>
          <li className="mt-4 pt-4 border-t border-neutral-800 text-orange-500 font-bold list-none">
            {'>'} RESULT: It should read 2 PSI lower than your pump's "cut-in" pressure (usually around 28 or 38 PSI). If water shoots out of the valve when you check it, your bladder is ruptured, and the tank must be replaced.
          </li>
        </ul>

        <h2 className="text-2xl font-black text-white uppercase tracking-tighter mt-12 mb-6">The Hidden Cost of Ignoring the Problem</h2>
        <p className="mb-6">Letting a pump short cycle doesn't just risk a breakdown; it quietly inflates your power bill.</p>
        
        <div className="overflow-x-auto mb-12">
          <table className="w-full text-left font-mono text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-neutral-800 text-white">
                <th className="py-4 pr-6 uppercase tracking-widest">Problem</th>
                <th className="py-4 pr-6 uppercase tracking-widest hidden sm:table-cell">Symptoms</th>
                <th className="py-4 uppercase tracking-widest text-orange-500">Estimated Cost if Ignored</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800 text-neutral-400">
              <tr className="hover:bg-neutral-900/50 transition-colors">
                <td className="py-4 pr-6 font-bold text-neutral-300">Waterlogged Tank</td>
                <td className="py-4 pr-6 hidden sm:table-cell">Rapid clicking, flickering lights</td>
                <td className="py-4 font-bold text-orange-500">$1,500 - $2,500 (Pump replacement)</td>
              </tr>
              <tr className="hover:bg-neutral-900/50 transition-colors">
                <td className="py-4 pr-6 font-bold text-neutral-300">Corroded Switch</td>
                <td className="py-4 pr-6 hidden sm:table-cell">Pump won't turn on/off</td>
                <td className="py-4 font-bold text-orange-500">$50 (Switch) + Wasted Power</td>
              </tr>
              <tr className="hover:bg-neutral-900/50 transition-colors">
                <td className="py-4 pr-6 font-bold text-neutral-300">Underground Leak</td>
                <td className="py-4 pr-6 hidden sm:table-cell">Pump runs constantly, soft yard spots</td>
                <td className="py-4 font-bold text-orange-500">Hundreds in wasted utility bills</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-black text-white uppercase tracking-tighter mt-12 mb-6">The Hardware Fix: Catch It Before It Breaks</h2>
        <p className="mb-6">
          You can't stare at your pressure switch all day. You need a system that monitors the pump's electrical heartbeat for you. This is exactly why we put together the <strong>PulseGuard</strong> kit.
        </p>
        <p className="mb-8">
          PulseGuard doesn't require cutting pipes or calling an electrician. You simply clip its sensor around the main power wire in your breaker box. It learns your pump's normal rhythm. If the pump starts short cycling or drawing too much power, PulseGuard immediately sends a text message to your phone. You get the alert <em>before</em> the motor burns out, giving you time to swap a $50 pressure switch instead of a $2,000 deep well pump.
        </p>

        <div className="bg-orange-500/10 border border-orange-500/30 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <h4 className="text-orange-500 font-bold uppercase tracking-widest mb-2">PulseGuard DIY Kit</h4>
            <p className="text-neutral-400 text-xs">Monitor your pump non-invasively. Real-time SMS alerts.</p>
          </div>
          <Link to="/" className="px-6 py-3 bg-orange-500 text-black font-bold uppercase tracking-widest text-xs hover:bg-transparent hover:text-orange-500 border-2 border-orange-500 transition-all whitespace-nowrap">
            [ View Hardware Fix ]
          </Link>
        </div>

        <h2 className="text-2xl font-black text-white uppercase tracking-tighter mt-12 mb-6">The Diagnostic Bridge: Calculate Your Risk</h2>
        <p className="mb-6">
          Not sure how much a failing pump is costing you in electricity right now? We put together a simple, free tool for homesteaders and farm managers. Plug in your pump horsepower and estimated run times to see your true hidden costs.
        </p>
        
        <a 
          href="https://solve.ruralutilitycost.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 bg-transparent text-white border-2 border-neutral-700 hover:border-white transition-all font-bold uppercase tracking-widest text-xs"
        >
          [ Run Pump Cost Calculator ]
        </a>
      </article>
    </main>
  );
}
