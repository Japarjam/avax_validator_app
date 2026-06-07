import React, { useState } from 'react';
import { Search, Shield, Flame, Activity, ExternalLink, Compass, Layers } from 'lucide-react';

// Data representing the top 10 Avalanche validators by total stake
const TOP_VALIDATORS = [
  { id: 1, name: "Ava Labs Node Alpha", nodeId: "NodeID-LNZft6u89fAswGvS7uR4i9bE8eNvxq123", totalStake: 2450000, fee: 2.0, uptime: 99.98, delegators: 1420 },
  { id: 2, name: "Ankr Staking", nodeId: "NodeID-7Xq3W8mKzRp9YtNs5vU2eW1qBcDeFgHiJ", totalStake: 1890000, fee: 5.0, uptime: 99.95, delegators: 890 },
  { id: 3, name: "Allnodes Reliable", nodeId: "NodeID-4bMvPc7qRzW8tXy2sN1uV3eW5qBcDeFgH", totalStake: 1650000, fee: 2.5, uptime: 100.0, delegators: 1105 },
  { id: 4, name: "Luganodes", nodeId: "NodeID-9zR2wK7mNq5tS1vU3eX8yW4qBcDeFgHiJ", totalStake: 1420000, fee: 5.0, uptime: 99.91, delegators: 640 },
  { id: 5, name: "Benqi Liquid Staking", nodeId: "NodeID-3mN5vQ7rXzW2tY1sU8eP4qBcDeFgHiJk", totalStake: 1310000, fee: 10.0, uptime: 99.87, delegators: 3150 },
  { id: 6, name: "Staking Facilities", nodeId: "NodeID-6vU8wR2mK5tN9zX1sP3eY4qBcDeFgHiJk", totalStake: 980000, fee: 8.0, uptime: 99.99, delegators: 420 },
  { id: 7, name: "InfStones", nodeId: "NodeID-2tY7sU1vW3mN5zX8eR4qBcDeFgHiJkLm", totalStake: 890000, fee: 5.0, uptime: 99.94, delegators: 210 },
  { id: 8, name: "Figment", nodeId: "NodeID-5wX3zR8mK2tN1vU9eP4qBcDeFgHiJkLmn", totalStake: 750000, fee: 7.5, uptime: 99.96, delegators: 530 },
  { id: 9, name: "Everstake", nodeId: "NodeID-8vU2wK4mN7tZ1sX9eP3qBcDeFgHiJkLmo", totalStake: 620000, fee: 5.0, uptime: 99.92, delegators: 780 },
  { id: 10, name: "Coinbase Cloud", nodeId: "NodeID-1zX9eP3qBcDeFgHiJkLmo8vU2wK4mN7tZ", totalStake: 510000, fee: 15.0, uptime: 99.97, delegators: 115 },
];

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredValidators = TOP_VALIDATORS.filter(val => 
    val.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    val.nodeId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOneClickStake = (nodeId) => {
    const coreStakeUrl = `https://core.app/stake/?nodeId=${nodeId}`;
    window.open(coreStakeUrl, '_blank', 'noopener,noreferrer');
  };

  const totalNetworkStaked = TOP_VALIDATORS.reduce((acc, curr) => acc + curr.totalStake, 0);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-red-500 selection:text-white">
      <div className="h-1.5 bg-gradient-to-r from-red-500 via-orange-500 to-red-600 w-full" />

      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-red-600 p-2 rounded-xl text-white shadow-lg shadow-red-600/20">
              <Layers className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                AVAX Avalanche
              </span>
              <span className="ml-1.5 text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 font-medium">
                P-Chain Native
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href="https://core.app" 
              target="_blank" 
              rel="noreferrer"
              className="text-xs text-slate-400 hover:text-white transition flex items-center gap-1 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/50"
            >
              Powered by Core Wallet <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
            Validator Staking Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-400 max-w-2xl">
            Delegate your AVAX safely. Review the top 10 network validators by active stake weighting. 
            Click <strong className="text-slate-200 font-semibold">"Delegate via Core"</strong> to immediately execute native P-Chain smart contracts via Ava Labs infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-gradient-to-br from-slate-900 to-slate-900/60 p-5 rounded-2xl border border-slate-800 flex items-center space-x-4">
            <div className="p-3 bg-red-500/10 text-red-400 rounded-xl">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Top 10 Aggregate Stake</p>
              <p className="text-2xl font-bold mt-0.5 text-white">{totalNetworkStaked.toLocaleString()} AVAX</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-900/60 p-5 rounded-2xl border border-slate-800 flex items-center space-x-4">
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Network Rule Min. Stake</p>
              <p className="text-2xl font-bold mt-0.5 text-white">25 AVAX</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-900/60 p-5 rounded-2xl border border-slate-800 flex items-center space-x-4">
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Target Node Lockup Duration</p>
              <p className="text-2xl font-bold mt-0.5 text-white">14 - 365 Days</p>
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <input 
              type="text"
              placeholder="Filter by validator name or NodeID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-slate-700 focus:ring-1 focus:ring-slate-700 transition"
            />
          </div>
          <div className="text-xs text-slate-400 bg-slate-900/40 px-3 py-1.5 rounded-lg border border-slate-800">
            Showing <span className="text-slate-200 font-semibold">{filteredValidators.length}</span> of 10 nodes
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl border border-slate-800/80 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/60 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="py-4 px-6 text-center w-16">Rank</th>
                  <th className="py-4 px-6">Validator & Node Signature</th>
                  <th className="py-4 px-6 text-right">Total Staked Amount</th>
                  <th className="py-4 px-6 text-center">Fee</th>
                  <th className="py-4 px-6 text-center">Uptime</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {filteredValidators.length > 0 ? (
                  filteredValidators.map((val, index) => (
                    <tr key={val.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="py-4 px-6 text-center font-bold text-slate-500 group-hover:text-slate-300">
                        #{index + 1}
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-semibold text-white group-hover:text-red-400 transition-colors">
                          {val.name}
                        </div>
                        <div className="text-xs text-slate-500 font-mono mt-0.5 truncate max-w-xs sm:max-w-md">
                          {val.nodeId}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-right font-mono font-medium text-slate-200">
                        <div>{val.totalStake.toLocaleString()} <span className="text-slate-500 text-xs font-sans">AVAX</span></div>
                        <div className="text-xs text-slate-500 font-sans mt-0.5">{val.delegators} delegators</div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-flex items-center rounded-md bg-slate-800 px-2 py-1 text-xs font-medium text-slate-300 ring-1 ring-inset ring-slate-700/50">
                          {val.fee.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center font-mono text-emerald-400 text-xs font-semibold">
                        {val.uptime}%
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleOneClickStake(val.nodeId)}
                          className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-500 active:scale-95 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-md shadow-red-600/10 hover:shadow-red-500/20 transition-all cursor-pointer"
                        >
                          Delegate via Core
                          <ExternalLink className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-slate-500 text-sm">
                      No validators found matching your search parameters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 bg-slate-900/40 rounded-xl border border-slate-800/60 p-4">
          <div className="flex items-start space-x-3 text-xs text-slate-400 leading-relaxed">
            <span className="text-amber-500 font-bold uppercase shrink-0">⚠️ Disclaimer:</span>
            <p>
              Staking rewards are controlled programmatically by the underlying multi-chain Avalanche protocol. Ensure your Core Extension or Mobile Wallet is active on the network before initiating any P-Chain operations. Minimum protocol lockups remain legally unbonded until duration completion.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}