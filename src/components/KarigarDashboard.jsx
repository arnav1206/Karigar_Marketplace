import React, { useState } from 'react';
import { 
  Store, 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Sparkles, 
  PlusCircle, 
  IndianRupee, 
  Clock, 
  CheckCircle2, 
  Truck, 
  ShieldCheck, 
  Award,
  ArrowUpRight,
  Package,
  Activity,
  BarChart3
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
    <div className="py-8 min-h-screen">
      <div className="container mx-auto px-4">
        
        {/* Top Karigar Profile Bar */}
        <div className="glass-card p-6 rounded-2xl border border-slate-800 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop&q=80" 
                alt="Artisan Avatar" 
                className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500/40"
              />
              <div className="absolute -bottom-1 -right-1 p-1 bg-amber-500 text-slate-950 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-serif font-bold text-white">Master Rameshwar's Dhokra Studio</h2>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[10px] font-bold">
                  PMV-2026-CH-9941
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">Bastar, Chhattisgarh • Master Lost-Wax Metal Casting Guild</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-300">
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live & Accepting Orders
                </span>
                <span>•</span>
                <span className="text-slate-400">Response time: &lt;15 mins</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={onOpenAICatalog}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>AI Instant Catalog Generator</span>
            </button>
          </div>
        </div>

        {/* Analytics Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-5 rounded-2xl border border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
              <span>Gross Earnings (Escrow & Paid)</span>
              <IndianRupee className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold text-white font-mono">
              ₹{totalEarnings.toLocaleString()}
            </div>
            <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +34% vs last month
            </div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
              <span>Active Orders</span>
              <ShoppingBag className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold text-white font-mono">
              {orderList.length}
            </div>
            <div className="text-[10px] text-amber-300 mt-1">2 due this week</div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
              <span>AI Catalog Impressions</span>
              <Activity className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold text-white font-mono">
              12,480
            </div>
            <div className="text-[10px] text-emerald-400 mt-1">Pan-India Reach (Tier 1 & Exports)</div>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-slate-800/80">
            <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
              <span>Artisan Rating</span>
              <Award className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-extrabold text-white font-mono">
              4.95 / 5.0
            </div>
            <div className="text-[10px] text-slate-400 mt-1">100% 5-Star Reviews</div>
          </div>
        </div>

        {/* Operating Layer Tabs */}
        <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Orders & Custom Requests ({orderList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("insights")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
              activeTab === 'insights'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Demand & City Insights</span>
          </button>
        </div>

        {/* Tab 1: Orders Pipeline */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {orderList.map((order) => (
              <div
                key={order.id}
                className="glass-card p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20">
                      {order.id}
                    </span>
                    <h4 className="font-serif font-bold text-white text-base">
                      {order.productTitle}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Escrow:</span>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>

                {/* Specs Box */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-300">
                  <span className="text-amber-400 font-semibold">Custom Specifications:</span> {order.customSpecs}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-800/80 text-xs">
                  <div className="flex items-center gap-4 text-slate-400">
                    <span>Buyer: <strong className="text-slate-200">{order.customerName}</strong> ({order.city})</span>
                    <span>Deadline: <strong className="text-amber-300">{order.deadline}</strong></span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-base font-extrabold text-white flex items-center">
                      <IndianRupee className="w-4 h-4 text-amber-400" />{order.price.toLocaleString()}
                    </div>

                    {/* Status Changer */}
                    <select
                      value={order.status}
                      onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-amber-300 font-semibold focus:outline-none"
                    >
                      <option value="In Crafting">In Crafting</option>
                      <option value="Ready for Dispatch">Ready for Dispatch</option>
                      <option value="Shipped / In Transit">Shipped / In Transit</option>
                      <option value="Delivered">Delivered & Paid</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Demand Insights & City Heatmap */}
        {activeTab === "insights" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="font-serif font-bold text-lg text-white">Top Demand Hubs for Dhokra Art</h3>
              <p className="text-xs text-slate-400">AI analysis of search volume and corporate commissioning requests.</p>
              
              <div className="space-y-3">
                {[
                  { city: "Bengaluru (Tech Park Decor)", share: "38%", volume: "High" },
                  { city: "South Delhi & NCR (Architectural)", share: "29%", volume: "Very High" },
                  { city: "Mumbai & Pune (Heritage Gifting)", share: "21%", volume: "Medium" },
                  { city: "International (USA / UK Exports)", share: "12%", volume: "Growing" }
                ].map((item, i) => (
                  <div key={i} className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-200">{item.city}</span>
                      <span className="text-amber-400 font-mono font-bold">{item.share}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full" style={{ width: item.share }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
              <h3 className="font-serif font-bold text-lg text-white">PM Vishwakarma Benefits Active</h3>
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-950/60 rounded-xl border border-emerald-500/20 text-emerald-300">
                  <div className="font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> ₹15,000 Toolkit Incentive Disbursed
                  </div>
                  <p className="text-slate-400 mt-1">Upgraded rotary furnace & casting tools verified by district trade officer.</p>
                </div>

                <div className="p-3 bg-slate-950/60 rounded-xl border border-amber-500/20 text-amber-300">
                  <div className="font-bold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" /> 5% Concessional Credit Line Approved
                  </div>
                  <p className="text-slate-400 mt-1">Collateral-free enterprise credit of ₹1,00,000 ready for raw material bulk stocking.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}