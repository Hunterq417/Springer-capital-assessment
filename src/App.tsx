import React, { useState, useMemo, type ReactNode } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  BarChart3, 
  FileText, 
  CreditCard, 
  Search, 
  Bell, 
  Moon, 
  Plus, 
  ArrowUpRight,
  User,
  MoreVertical,
  Activity,
  Box,
  Database
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { transactions, getAggregatedMetrics } from './data';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#f97316'];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const metrics = useMemo(() => getAggregatedMetrics(), []);

  return (
    <div className="flex h-screen w-full bg-[#0a0a0a] text-[#fafafa] font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#262626] bg-[#0d0d0d] flex flex-col transition-all duration-300">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <div className="w-5 h-5 bg-black rounded-sm rotate-45"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl tracking-tighter uppercase leading-none">Silk</span>
            <span className="text-[10px] text-[#737373] font-bold tracking-[0.2em] uppercase">Sales OS</span>
          </div>
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-1">
          <NavItem 
            icon={<LayoutDashboard className="w-4 h-4" />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')}
          />
          <NavItem 
            icon={<BarChart3 className="w-4 h-4" />} 
            label="Analytics" 
            active={activeTab === 'analytics'} 
            onClick={() => setActiveTab('analytics')}
          />
          <NavItem 
            icon={<FileText className="w-4 h-4" />} 
            label="Reports" 
            active={activeTab === 'reports'} 
            onClick={() => setActiveTab('reports')}
          />
          <NavItem 
            icon={<CreditCard className="w-4 h-4" />} 
            label="Sales" 
            active={activeTab === 'sales'} 
            onClick={() => setActiveTab('sales')}
          />
          <NavItem 
            icon={<Settings className="w-4 h-4" />} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
          />
        </nav>

        <div className="p-4 border-t border-[#262626]">
          <div className="bg-[#171717]/50 hover:bg-[#171717] p-3 rounded-xl flex items-center gap-3 border border-[#262626] transition-colors cursor-pointer group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 border border-white/10 group-hover:scale-110 transition-transform"></div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold truncate">Alex Rivera</p>
              <p className="text-[10px] text-[#737373] truncate font-mono">admin@silk-sales.io</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden outline-none relative">
        {/* Header */}
        <header className="h-20 border-b border-[#262626] bg-[#0a0a0a]/80 backdrop-blur-xl flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-6">
            <h2 className="text-xl font-semibold tracking-tight">System Overview</h2>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-bold uppercase tracking-widest leading-none">Healthy</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-[#737373] group-focus-within:text-white transform transition-all group-focus-within:scale-110">
                <Search className="w-4 h-4" />
              </div>
              <input 
                type="text" 
                placeholder="Search resources..."
                className="bg-[#171717]/50 border border-[#262626] rounded-xl py-2 pl-10 pr-4 text-xs focus:bg-[#171717] focus:border-[#737373] focus:ring-0 transition-all w-64 placeholder:text-[#525252]"
              />
            </div>
            
            <div className="flex space-x-1 border-x border-[#262626] px-4 mx-2">
              <HeaderAction icon={<Bell className="w-4 h-4" />} />
              <HeaderAction icon={<Moon className="w-4 h-4" />} />
            </div>

            <button className="flex items-center gap-2 px-4 py-2 bg-[#fafafa] text-black text-xs font-bold rounded-lg hover:bg-neutral-200 active:scale-95 transition-all shadow-lg hover:shadow-white/10">
              <Plus className="w-4 h-4" />
              New Report
            </button>
          </div>
        </header>

        {/* Scrollable Viewport */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-8">
          <div className="max-w-7xl mx-auto space-y-8 pb-12">
            {/* KPI Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <KPICard 
                title="Aggregate Revenue" 
                value={`$${metrics.totalRevenue.toLocaleString()}`} 
                trend="+12.4% vs LY" 
                icon={<Activity className="w-5 h-5 text-indigo-400" />}
                color="indigo"
              />
              <KPICard 
                title="Operational Volume" 
                value={metrics.totalOrders.toString()} 
                trend="+8.2% Growth" 
                icon={<Box className="w-5 h-5 text-purple-400" />}
                color="purple"
              />
              <KPICard 
                title="Resource Capacity" 
                value="94.2%" 
                trend="Healthy" 
                icon={<Database className="w-5 h-5 text-pink-400" />}
                color="pink"
              />
              <KPICard 
                title="Service Identity" 
                value={metrics.uniqueCustomers.toString()} 
                trend="Active Nodes" 
                icon={<User className="w-5 h-5 text-emerald-400" />}
                color="emerald"
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 lg:col-span-8 bg-[#111111] border border-[#262626] rounded-2xl p-8 relative overflow-hidden group shadow-2xl">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
                  <Activity className="w-32 h-32 text-white" />
                </div>
                
                <div className="flex justify-between items-start mb-10 relative z-10">
                  <div>
                    <h3 className="text-sm text-[#737373] font-bold uppercase tracking-[0.2em] mb-2">Revenue performance</h3>
                    <p className="text-4xl font-bold tracking-tight">$128,430 <span className="text-sm text-emerald-500 font-normal ml-2 flex items-center inline-flex bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20"><ArrowUpRight className="w-3 h-3 mr-1" /> Peak</span></p>
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-[#171717] border border-[#262626] p-2 rounded-lg hover:bg-[#262626] transition-all"><BarChart3 className="w-4 h-4 text-[#737373]" /></button>
                    <button className="bg-[#171717] border border-[#262626] p-2 rounded-lg hover:bg-[#262626] transition-all"><MoreVertical className="w-4 h-4 text-[#737373]" /></button>
                  </div>
                </div>

                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={metrics.revenueByDay.slice(-10)}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#262626" />
                      <XAxis 
                        dataKey="date" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#404040', fontSize: 10, fontFamily: 'monospace'}}
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#404040', fontSize: 10, fontFamily: 'monospace'}}
                      />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#171717', border: '1px solid #262626', borderRadius: '12px', fontSize: '12px' }}
                        itemStyle={{ color: '#fafafa' }}
                        cursor={{ stroke: '#6366f1', strokeWidth: 1 }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#6366f1" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorRev)" 
                        animationDuration={1500}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4 bg-[#111111] border border-[#262626] rounded-2xl p-8 shadow-2xl flex flex-col">
                <h3 className="text-sm text-[#737373] font-bold uppercase tracking-[0.2em] mb-6">Aggregate distribution</h3>
                <div className="flex-1 min-h-[250px] relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={metrics.categoryMix}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={8}
                        dataKey="value"
                        stroke="none"
                      >
                        {metrics.categoryMix.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center Text */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-2xl font-bold tracking-tighter text-white">84%</span>
                    <span className="text-[8px] font-bold text-[#737373] uppercase tracking-widest">Efficiency</span>
                  </div>
                </div>
                
                <div className="mt-6 space-y-3">
                  {metrics.categoryMix.map((item, i) => (
                    <div key={item.name} className="flex items-center justify-between group cursor-default">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                        <span className="text-xs font-medium text-[#737373] group-hover:text-white transition-colors">{item.name}</span>
                      </div>
                      <span className="text-xs font-mono text-white opacity-70 group-hover:opacity-100 transition-opacity">${item.value.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Table Section */}
            <section className="bg-[#111111] border border-[#262626] rounded-2xl overflow-hidden shadow-2xl">
              <div className="px-8 py-6 border-b border-[#262626] bg-[#141414] flex justify-between items-center">
                <div>
                  <h3 className="text-sm text-white font-bold uppercase tracking-[0.2em]">Transaction Registry</h3>
                  <p className="text-[10px] text-[#737373] mt-1 font-mono uppercase">Node cluster: US-EAST-1 // Real-time feed</p>
                </div>
                <div className="flex gap-2">
                  <button className="text-[10px] font-bold uppercase tracking-widest text-[#737373] hover:text-white transition-colors border border-[#262626] px-3 py-1.5 rounded-lg active:bg-[#262626]">Filter</button>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 border border-indigo-400/20 px-3 py-1.5 rounded-lg hover:bg-indigo-400/10 active:scale-95 transition-all">Export Logs</button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0d0d0d] text-[#525252]">
                      <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Status</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest whitespace-nowrap">ID Descriptor</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Operational Category</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Temporal Marker</th>
                      <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest whitespace-nowrap text-right">Value Payload</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#262626]">
                    {transactions.slice(0, 10).map((t) => (
                      <tr key={t.id} className="group hover:bg-[#1a1a1a] transition-all duration-300">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                            <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-500">Verified</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="font-mono text-xs text-white opacity-90 tracking-tighter">#TXN-{t.id.padStart(4, '0')}</span>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2">
                             <div className="w-6 h-6 rounded-md bg-[#171717] border border-[#262626] flex items-center justify-center">
                               <Box className="w-3 h-3 text-[#737373]" />
                             </div>
                             <span className="text-xs text-[#737373] group-hover:text-[#fafafa] transition-colors">{t.category}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-xs text-[#525252] font-mono">{t.date}</span>
                        </td>
                        <td className="px-6 py-5 text-right font-mono text-sm font-bold text-white tracking-tighter">
                          ${t.totalAmount.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 group relative overflow-hidden",
        active 
          ? "bg-[#171717] text-white shadow-[0_4px_12px_rgba(0,0,0,0.5)] border border-[#262626]" 
          : "text-[#737373] hover:text-white hover:bg-[#171717]/50"
      )}
    >
      <div className={cn(
        "transition-transform transform",
        active ? "scale-110 text-white" : "group-hover:scale-110",
        label === 'Analytics' && "text-purple-400",
        label === 'Reports' && "text-pink-400",
        label === 'Sales' && "text-indigo-400"
      )}>
        {icon}
      </div>
      <span className="text-sm font-medium tracking-tight">{label}</span>
      {active && (
        <motion.div 
          layoutId="active-nav"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full"
        />
      )}
    </button>
  );
}

function HeaderAction({ icon }: { icon: ReactNode }) {
  return (
    <button className="w-9 h-9 flex items-center justify-center rounded-xl bg-[#0d0d0d] border border-[#262626] text-[#737373] hover:text-white hover:bg-[#171717] transition-all active:scale-95">
      {icon}
    </button>
  );
}

function KPICard({ title, value, trend, icon, color }: { title: string, value: string, trend: string, icon: ReactNode, color: string }) {
  const colorMap: Record<string, string> = {
    indigo: "hover:border-indigo-500/20",
    purple: "hover:border-purple-500/20",
    pink: "hover:border-pink-500/20",
    emerald: "hover:border-emerald-500/20",
  };

  return (
    <div className={cn(
      "bg-[#111111] border border-[#262626] rounded-2xl p-6 transition-all duration-500 hover:shadow-2xl hover:translate-y-[-4px]",
      colorMap[color]
    )}>
      <div className="flex justify-between items-start mb-6">
        <div className="bg-[#171717] p-2 rounded-lg border border-[#262626]">
          {icon}
        </div>
        <span className="text-[10px] font-bold text-emerald-500 tracking-widest uppercase bg-emerald-500/10 px-2 py-0.5 rounded-md leading-none border border-emerald-500/10">
          {trend}
        </span>
      </div>
      <p className="text-xs text-[#737373] font-bold uppercase tracking-[0.2em] mb-1">{title}</p>
      <h3 className="text-3xl font-bold tracking-tighter text-white">{value}</h3>
    </div>
  );
}
