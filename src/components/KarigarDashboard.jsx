import React, { useState } from 'react';
import { 
  Store, 
  TrendingUp, 
  ShoppingBag, 
  Sparkles, 
  IndianRupee, 
  CheckCircle2, 
  ShieldCheck, 
  Award, 
  Package, 
  BarChart3, 
  Hammer 
} from 'lucide-react';
import { DEMO_ORDERS } from '../data/mockData';

export default function KarigarDashboard({ onOpenAICatalog, orders = DEMO_ORDERS }) {
  const [activeTab, setActiveTab] = useState("orders");
  const [orderList, setOrderList] = useState(orders);

  const handleUpdateStatus = (orderId, newStatus) => {
    setOrderList(orderList.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  const totalEarnings = orderList.reduce((acc, curr) => acc + curr.price, 48200);

  return (
    <div className="py-10 min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Master Forgemaster Profile Header */}
        <div className="rugged-panel p-6 rounded-lg mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop&q=80" 
                alt="Artisan Avatar" 
                className="w-16 h-16 rounded-lg object-cover border-2 border-[#C99A45] sepia-[0.2]"
              />
              <div className="absolute -bottom-1 -right-1 p-1 bg-[#BC5434] text-[#FFE6B0] rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-serif font-black text-[#F5EEDB]">Master Rameshwar's Dhokra Foundry</h2>
                <span className="px-2 py-0.5 rounded bg-[#BC5434]/20 text-[#E88A6E] border border-[#BC5434]/50 text-[10px] font-mono font-bold">
                  PMV-2026-CH-9941
                </span>
              </div>
              <p className="text-xs font-serif text-[#C4B394] mt-0.5">Bastar, Chhattisgarh • Master Lost-Wax Metal Casting Guild</p>
              <div className="flex items-center gap-3 mt-2 text-xs font-mono text-[#A8967D]">
                <span className="flex items-center gap-1 text-[#3E7366] font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#3E7366] animate-pulse" /> Foundry Firing & Taking Commissions
                </span>
                <span>•</span>
                <span>Response: &lt;15 mins</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={onOpenAICatalog}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-gradient-to-r from-[#C99A45] via-[#DDB158] to-[#9E732B] hover:brightness-110 text-[#120D08] font-serif font-black text-xs shadow-lg transition"
            >
              <Sparkles className="w-4 h-4 fill-[#120D08]" />
              <span>Launch AI Forge</span>
            </button>
          </div>
        </div>

        {/* Tactile Workshop Ledger Gauges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="brass-plaque p-5 rounded-lg border-2 border-[#8C682A]">
            <div className="flex items-center justify-between text-[#8C7A65] text-xs font-mono mb-1">
              <span>Gross Ledger (Vault & Paid)</span>
              <IndianRupee className="w-4 h-4 text-[#C99A45]" />
            </div>
            <div className="text-2xl font-black text-[#F5E1B5] font-mono">
              ₹{totalEarnings.toLocaleString()}
            </div>
            <div className="text-[10px] font-mono text-[#3E7366] mt-1 flex items-center gap-1 font-bold">
              <TrendingUp className="w-3 h-3" /> +34% vs last moon cycle
            </div>
          </div>

          <div className="brass-plaque p-5 rounded-lg border-2 border-[#8C682A]">
            <div className="flex items-center justify-between text-[#8C7A65] text-xs font-mono mb-1">
              <span>Active Forgings</span>
              <ShoppingBag className="w-4 h-4 text-[#C99A45]" />
            </div>
            <div className="text-2xl font-black text-[#F5E1B5] font-mono">
              {orderList.length}
            </div>
            <div className="text-[10px] font-mono text-[#DDB158] mt-1">2 due this week</div>
          </div>

          <div className="brass-plaque p-5 rounded-lg border-2 border-[#8C682A]">
            <div className="flex items-center justify-between text-[#8C7A65] text-xs font-mono mb-1">
              <span>Nationwide Impressions</span>
              <Store className="w-4 h-4 text-[#C99A45]" />
            </div>
            <div className="text-2xl font-black text-[#F5E1B5] font-mono">
              12,480
            </div>
            <div className="text-[10px] font-mono text-[#3E7366] mt-1">Direct from Delhi, BLR & Exports</div>
          </div>

          <div className="brass-plaque p-5 rounded-lg border-2 border-[#8C682A]">
            <div className="flex items-center justify-between text-[#8C7A65] text-xs font-mono mb-1">
              <span>Guild Honor Rating</span>
              <Award className="w-4 h-4 text-[#C99A45]" />
            </div>
            <div className="text-2xl font-black text-[#F5E1B5] font-mono">
              4.95 / 5.0
            </div>
            <div className="text-[10px] font-mono text-[#C4B394] mt-1">100% 5-Star Patron Feedback</div>
          </div>
        </div>

        {/* Tabs: Workshop Ledger vs Demand Map */}
        <div className="flex items-center gap-2 mb-6 border-b-2 border-[#382C1E] pb-2">
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 rounded text-xs font-serif font-bold transition flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'bg-[#C99A45] text-[#120D08] shadow'
                : 'text-[#A8967D] hover:text-[#F5EEDB]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Active Commission Ledger ({orderList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("insights")}
            className={`px-4 py-2 rounded text-xs font-serif font-bold transition flex items-center gap-2 ${
              activeTab === 'insights'
                ? 'bg-[#C99A45] text-[#120D08] shadow'
                : 'text-[#A8967D] hover:text-[#F5EEDB]'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>National Demand Surveyor</span>
          </button>
        </div>

        {/* Tab 1: Workshop Orders */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {orderList.map((order) => (
              <div
                key={order.id}
                className="rugged-card p-5 rounded-lg border-2 border-[#382C1E] space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#DDB158] bg-[#2A1F13] px-2 py-1 rounded border border-[#5C452C]">
                      {order.id}
                    </span>
                    <h4 className="font-serif font-bold text-[#F5EEDB] text-base">
                      {order.productTitle}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#8C7A65]">Escrow:</span>
                    <span className="text-xs font-mono font-bold text-[#3E7366] bg-[#3E7366]/20 px-2.5 py-0.5 rounded border border-[#3E7366]/40">
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>

                <div className="parchment-sheet p-3 rounded text-xs font-serif">
                  <span className="text-[#BC5434] font-bold font-mono">Bespoke Specifications:</span> {order.customSpecs}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#332517] text-xs font-mono">
                  <div className="flex items-center gap-4 text-[#A8967D]">
                    <span>Patron: <strong className="text-[#F5EEDB] font-serif">{order.customerName}</strong> ({order.city})</span>
                    <span>Due: <strong className="text-[#DDB158]">{order.deadline}</strong></span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-base font-black text-[#F5EEDB] flex items-center font-mono">
                      <IndianRupee className="w-4 h-4 text-[#C99A45]" />{order.price.toLocaleString()}
                    </div>

                    <select
                      value={order.status}
                      onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                      className="bg-[#241B12] border-2 border-[#5C452C] rounded px-2.5 py-1 text-xs text-[#DDB158] font-serif font-bold focus:outline-none"
                    >
                      <option value="In Kiln & Foundry">In Kiln & Foundry</option>
                      <option value="Ready at Workshop">Ready at Workshop</option>
                      <option value="Dispatched via Guild">Dispatched via Guild</option>
                      <option value="Delivered">Delivered & Settled</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: National Demand Survey */}
        {activeTab === "insights" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rugged-card p-6 rounded-lg border-2 border-[#382C1E] space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#F5EEDB]">Primary Demand Hubs (Dhokra Casting)</h3>
              <p className="text-xs font-mono text-[#8C7A65]">AI analysis of patron search inquiries and architectural commissions.</p>
              
              <div className="space-y-3">
                {[
                  { city: "Bengaluru (Tech Park Architectural Relics)", share: "38%", volume: "High" },
                  { city: "South Delhi & NCR (Imperial Living Decor)", share: "29%", volume: "Very High" },
                  { city: "Mumbai & Pune (Heritage Festive Gifting)", share: "21%", volume: "Medium" },
                  { city: "International (USA / UK Exports)", share: "12%", volume: "Growing" }
                ].map((item, i) => (
                  <div key={i} className="p-3 bg-[#140F0A] rounded border border-[#2D2115]">
                    <div className="flex justify-between text-xs font-serif mb-1">
                      <span className="font-bold text-[#E0CDB2]">{item.city}</span>
                      <span className="text-[#C99A45] font-mono font-bold">{item.share}</span>
                    </div>
                    <div className="w-full h-2 bg-[#221B13] rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#C99A45] to-[#BC5434] rounded-full" style={{ width: item.share }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rugged-card p-6 rounded-lg border-2 border-[#382C1E] space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#F5EEDB]">PM Vishwakarma Sovereign Benefits</h3>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-[#181C17] rounded border border-[#3E7366]/40 text-[#5C9E8E]">
                  <div className="font-serif font-bold flex items-center gap-1.5 text-[#A5D6A7]">
                    <CheckCircle2 className="w-4 h-4 text-[#3E7366]" /> ₹15,000 Upgraded Toolkit Grant Disbursed
                  </div>
                  <p className="text-[#8C9E8C] mt-1 font-sans">Modernized rotary crucible & wax-filament extruders certified by trade officer.</p>
                </div>

                <div className="p-3 bg-[#241A12] rounded border border-[#C99A45]/40 text-[#DDB158]">
                  <div className="font-serif font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#C99A45]" /> 5% Concessional Credit Vault Approved
                  </div>
                  <p className="text-[#A8967D] mt-1 font-sans">Collateral-free liquidity of ₹1,00,000 unlocked for brass bulk procurement.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}