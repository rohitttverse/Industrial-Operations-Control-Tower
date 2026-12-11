import { useState } from 'react'
import {
  LayoutDashboard,
  Factory,
  Wrench,
  Package,
  Truck,
  Settings,
  Bell,
  Search,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  CircleDot,
  Activity,
  Thermometer,
  Gauge,
  Calendar,
  RefreshCw,
  Menu,
  X,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import './App.css'

const PRODUCTION_TREND = [
  { shift: 'Mon A', actual: 2240, target: 2300 },
  { shift: 'Mon B', actual: 2180, target: 2300 },
  { shift: 'Tue A', actual: 2360, target: 2300 },
  { shift: 'Tue B', actual: 2290, target: 2300 },
  { shift: 'Wed A', actual: 2410, target: 2350 },
  { shift: 'Wed B', actual: 2320, target: 2350 },
  { shift: 'Thu A', actual: 2380, target: 2350 },
  { shift: 'Thu B', actual: 2240, target: 2350 },
]

const DOWNTIME_BY_REASON = [
  { reason: 'Mechanical', hours: 4.2, color: '#1a5fa8' },
  { reason: 'Electrical', hours: 2.8, color: '#e85d2a' },
  { reason: 'Planned Maint.', hours: 2.1, color: '#5b8fc9' },
  { reason: 'Material Shortage', hours: 1.5, color: '#d98a00' },
  { reason: 'Operational', hours: 0.9, color: '#7a8fa3' },
]

const DOWNTIME_PIE = [
  { name: 'Running', value: 92.4, color: '#1f9d63' },
  { name: 'Planned Stop', value: 4.4, color: '#5b8fc9' },
  { name: 'Unplanned', value: 3.2, color: '#dc3a3a' },
]

const MACHINES = [
  { id: 'BF-01', name: 'Blast Furnace 1', line: 'Iron Making', status: 'Running', uptime: 98.2, temp: '1,420°C', load: 94 },
  { id: 'BF-02', name: 'Blast Furnace 2', line: 'Iron Making', status: 'Running', uptime: 96.8, temp: '1,405°C', load: 91 },
  { id: 'BOF-01', name: 'Basic Oxygen Furnace', line: 'Steel Making', status: 'Running', uptime: 95.1, temp: '1,650°C', load: 88 },
  { id: 'CCM-02', name: 'Continuous Caster 2', line: 'Casting', status: 'Maintenance', uptime: 84.5, temp: '—', load: 0 },
  { id: 'HRM-01', name: 'Hot Rolling Mill', line: 'Rolling', status: 'Running', uptime: 97.4, temp: '1,180°C', load: 92 },
  { id: 'CRM-01', name: 'Cold Rolling Mill', line: 'Rolling', status: 'Alert', uptime: 89.3, temp: '220°C', load: 76 },
]

const ORDERS = [
  { id: 'SO-24091', customer: 'Tata Motors', product: 'HR Coils', qty: '1,200 T', due: '11 Dec 2026', status: 'In Production', priority: 'High' },
  { id: 'SO-24088', customer: 'Larsen & Toubro', product: 'TMT Bars', qty: '850 T', due: '11 Dec 2026', status: 'Ready', priority: 'High' },
  { id: 'SO-24085', customer: 'Mahindra Auto', product: 'CR Sheets', qty: '640 T', due: '12 Dec 2026', status: 'In Production', priority: 'Medium' },
  { id: 'SO-24082', customer: 'BHEL', product: 'Plates', qty: '2,100 T', due: '13 Dec 2026', status: 'Planned', priority: 'Medium' },
  { id: 'SO-24079', customer: 'Reliance Infra', product: 'Structural Steel', qty: '1,500 T', due: '14 Dec 2026', status: 'In Production', priority: 'Low' },
]

const DISPATCHES = [
  { id: 'DP-8812', order: 'SO-24088', destination: 'Mumbai, MH', vehicle: 'MH-04-AB-2214', eta: 'Today, 18:30', status: 'Loading' },
  { id: 'DP-8811', order: 'SO-24073', destination: 'Pune, MH', vehicle: 'MH-12-CD-9081', eta: 'Today, 14:00', status: 'In Transit' },
  { id: 'DP-8810', order: 'SO-24069', destination: 'Ahmedabad, GJ', vehicle: 'GJ-01-EF-3342', eta: 'Today, 20:45', status: 'Dispatched' },
  { id: 'DP-8809', order: 'SO-24065', destination: 'Chennai, TN', vehicle: 'TN-09-GH-7710', eta: 'Tomorrow, 09:00', status: 'Scheduled' },
  { id: 'DP-8808', order: 'SO-24061', destination: 'Delhi, NCR', vehicle: 'HR-55-JK-1209', eta: 'Delivered', status: 'Delivered' },
]

const ALERTS = [
  { severity: 'high', message: 'CRM-01 vibration above threshold (7.8 mm/s). Inspection recommended.', area: 'Cold Rolling Mill', time: '10 min ago' },
  { severity: 'medium', message: 'CCM-02 scheduled maintenance window ends in 2 hours.', area: 'Continuous Caster 2', time: '25 min ago' },
  { severity: 'low', message: 'Iron ore stock below reorder level. Procurement notified.', area: 'Raw Material Yard', time: '1 hr ago' },
  { severity: 'info', message: 'Dispatch DP-8811 cleared gate and is in transit to Pune.', area: 'Dispatch Bay', time: '1.5 hr ago' },
]

const INVENTORY = [
  { material: 'Iron Ore', stock: 42500, capacity: 60000, unit: 'T', reorder: 20000, status: 'Adequate' },
  { material: 'Coking Coal', stock: 18200, capacity: 30000, unit: 'T', reorder: 10000, status: 'Adequate' },
  { material: 'Limestone', stock: 6800, capacity: 15000, unit: 'T', reorder: 5000, status: 'Low' },
  { material: 'HR Coils (Finished)', stock: 12400, capacity: 20000, unit: 'T', reorder: 4000, status: 'Healthy' },
  { material: 'TMT Bars (Finished)', stock: 8600, capacity: 15000, unit: 'T', reorder: 3000, status: 'Healthy' },
  { material: 'Scrap Steel', stock: 3100, capacity: 10000, unit: 'T', reorder: 2500, status: 'Low' },
]

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'production', label: 'Production', icon: Factory },
  { id: 'downtime', label: 'Downtime', icon: Wrench },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'dispatch', label: 'Orders & Dispatch', icon: Truck },
]

function StatusBadge({ status }) {
  const map = {
    Running: 'badge-green',
    Healthy: 'badge-green',
    Adequate: 'badge-green',
    Delivered: 'badge-green',
    'In Transit': 'badge-blue',
    Dispatched: 'badge-blue',
    'In Production': 'badge-blue',
    Loading: 'badge-amber',
    Scheduled: 'badge-amber',
    Planned: 'badge-amber',
    Maintenance: 'badge-amber',
    Low: 'badge-amber',
    Ready: 'badge-teal',
    Alert: 'badge-red',
    Delayed: 'badge-red',
    Critical: 'badge-red',
  }
  return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>
}

function PriorityDot({ priority }) {
  const color = priority === 'High' ? '#dc3a3a' : priority === 'Medium' ? '#d98a00' : '#7a9ab8'
  return (
    <span className="priority">
      <span className="priority-dot" style={{ background: color }} />
      {priority}
    </span>
  )
}

function SeverityIcon({ severity }) {
  if (severity === 'high') return <XCircle size={18} className="sev-icon sev-high" />
  if (severity === 'medium') return <AlertTriangle size={18} className="sev-icon sev-medium" />
  if (severity === 'low') return <CircleDot size={18} className="sev-icon sev-low" />
  return <CheckCircle2 size={18} className="sev-icon sev-info" />
}

function KpiCard({ label, value, unit, change, changeLabel, trend, icon: Icon, tone }) {
  return (
    <div className="kpi-card">
      <div className="kpi-top">
        <div className={`kpi-icon kpi-icon-${tone}`}>
          <Icon size={20} />
        </div>
        <span className={`kpi-trend trend-${trend}`}>
          {trend === 'up' && <TrendingUp size={14} />}
          {trend === 'down' && <TrendingDown size={14} />}
          {trend === 'flat' && <Minus size={14} />}
          {change}
        </span>
      </div>
      <div className="kpi-value">
        {value}
        {unit && <span className="kpi-unit">{unit}</span>}
      </div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-sub">{changeLabel}</div>
    </div>
  )
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="section-header">
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        {payload.map((entry) => (
          <p key={entry.name} style={{ color: entry.color }} className="chart-tooltip-row">
            <span className="chart-tooltip-dot" style={{ background: entry.color }} />
            {entry.name}: <strong>{entry.value}</strong>
          </p>
        ))}
      </div>
    )
  }
  return null
}

function Overview({ plant }) {
  return (
    <>
      <div className="kpi-grid">
        <KpiCard label="Hot Metal Production" value="18,420" unit="T" change="+2.4%" changeLabel="vs. yesterday (17,990 T)" trend="up" icon={Factory} tone="blue" />
        <KpiCard label="Plant Utilization" value="92.4" unit="%" change="+1.1 pts" changeLabel="above weekly average" trend="up" icon={Gauge} tone="green" />
        <KpiCard label="Unplanned Downtime" value="3.2" unit="hrs" change="-18%" changeLabel="vs. last week (3.9 hrs)" trend="up" icon={Wrench} tone="orange" />
        <KpiCard label="Raw Material Inventory" value="76" unit="%" change="-4%" changeLabel="iron ore below reorder soon" trend="down" icon={Package} tone="amber" />
        <KpiCard label="Orders Fulfilled" value="128" unit="/140" change="91.4%" changeLabel="12 orders in progress" trend="flat" icon={CheckCircle2} tone="teal" />
        <KpiCard label="Dispatch On-Time" value="96.1" unit="%" change="+0.8 pts" changeLabel="last 7 days performance" trend="up" icon={Truck} tone="navy" />
      </div>

      <div className="charts-grid">
        <div className="panel panel-chart">
          <SectionHeader
            title="Production Output"
            subtitle={`Actual vs target (tonnes) — ${plant}`}
            action={<span className="pill-live"><span className="live-dot" />Live</span>}
          />
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={PRODUCTION_TREND} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1a5fa8" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#1a5fa8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8edf2" vertical={false} />
                <XAxis dataKey="shift" tick={{ fontSize: 12, fill: '#6b7c8f' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7c8f' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="target" name="Target" stroke="#b7c9da" strokeWidth={2} strokeDasharray="5 5" fill="none" />
                <Area type="monotone" dataKey="actual" name="Actual" stroke="#1a5fa8" strokeWidth={2.5} fill="url(#colorActual)" activeDot={{ r: 5 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="chart-legend">
            <span className="legend-item"><span className="legend-dot" style={{ background: '#1a5fa8' }} />Actual output</span>
            <span className="legend-item"><span className="legend-line" />Target</span>
          </div>
        </div>

        <div className="panel panel-chart">
          <SectionHeader title="Downtime Analysis" subtitle="Hours lost by reason (this week)" />
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={DOWNTIME_BY_REASON} layout="vertical" margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8edf2" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#6b7c8f' }} axisLine={false} tickLine={false} unit="h" />
                <YAxis type="category" dataKey="reason" tick={{ fontSize: 12, fill: '#4a5a6a' }} axisLine={false} tickLine={false} width={100} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f4f7fb' }} />
                <Bar dataKey="hours" name="Hours" radius={[0, 6, 6, 0]} barSize={22}>
                  {DOWNTIME_BY_REASON.map((entry) => (
                    <Cell key={entry.reason} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bottom-grid">
        <div className="panel">
          <SectionHeader title="Active Orders" subtitle="Priority orders across plants" action={<button className="btn-link">View all</button>} />
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Due</th>
                  <th>Priority</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {ORDERS.map((o) => (
                  <tr key={o.id}>
                    <td className="cell-id">{o.id}</td>
                    <td className="cell-primary">{o.customer}</td>
                    <td>{o.product}</td>
                    <td>{o.qty}</td>
                    <td>{o.due}</td>
                    <td><PriorityDot priority={o.priority} /></td>
                    <td><StatusBadge status={o.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <SectionHeader title="Alerts & Notifications" subtitle="Requires attention" action={<span className="alert-count">{ALERTS.filter(a => a.severity === 'high' || a.severity === 'medium').length} active</span>} />
          <ul className="alert-list">
            {ALERTS.map((a, i) => (
              <li key={i} className="alert-item">
                <SeverityIcon severity={a.severity} />
                <div className="alert-body">
                  <p className="alert-msg">{a.message}</p>
                  <div className="alert-meta">
                    <span><MapPin size={12} /> {a.area}</span>
                    <span><Clock size={12} /> {a.time}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

function ProductionView({ plant }) {
  return (
    <>
      <div className="kpi-grid kpi-grid-4">
        <KpiCard label="Hot Metal Production" value="18,420" unit="T" change="+2.4%" changeLabel="vs. yesterday" trend="up" icon={Factory} tone="blue" />
        <KpiCard label="Crude Steel Output" value="16,850" unit="T" change="+1.8%" changeLabel="vs. yesterday" trend="up" icon={Activity} tone="green" />
        <KpiCard label="Yield Rate" value="97.2" unit="%" change="+0.3 pts" changeLabel="within target band" trend="up" icon={Gauge} tone="teal" />
        <KpiCard label="Energy Consumption" value="542" unit="kWh/T" change="-1.2%" changeLabel="efficiency improving" trend="up" icon={Thermometer} tone="amber" />
      </div>
      <div className="panel panel-chart">
        <SectionHeader title="Production Output by Shift" subtitle={`Actual vs target (tonnes) — ${plant}`} action={<span className="pill-live"><span className="live-dot" />Live</span>} />
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height={340}>
            <AreaChart data={PRODUCTION_TREND} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorActual2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a5fa8" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#1a5fa8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8edf2" vertical={false} />
              <XAxis dataKey="shift" tick={{ fontSize: 12, fill: '#6b7c8f' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6b7c8f' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="target" name="Target" stroke="#b7c9da" strokeWidth={2} strokeDasharray="5 5" fill="none" />
              <Area type="monotone" dataKey="actual" name="Actual" stroke="#1a5fa8" strokeWidth={2.5} fill="url(#colorActual2)" activeDot={{ r: 5 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="panel">
        <SectionHeader title="Line-wise Production Status" subtitle="Key production units" />
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Unit ID</th>
                <th>Unit Name</th>
                <th>Line</th>
                <th>Status</th>
                <th>Uptime</th>
                <th>Temperature</th>
                <th>Load</th>
              </tr>
            </thead>
            <tbody>
              {MACHINES.map((m) => (
                <tr key={m.id}>
                  <td className="cell-id">{m.id}</td>
                  <td className="cell-primary">{m.name}</td>
                  <td>{m.line}</td>
                  <td><StatusBadge status={m.status} /></td>
                  <td>{m.uptime}%</td>
                  <td>{m.temp}</td>
                  <td>
                    <div className="load-cell">
                      <div className="load-bar"><div className="load-fill" style={{ width: `${m.load}%`, background: m.load > 85 ? '#1f9d63' : m.load > 60 ? '#d98a00' : '#dc3a3a' }} /></div>
                      <span>{m.load}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function DowntimeView() {
  return (
    <>
      <div className="kpi-grid kpi-grid-4">
        <KpiCard label="Unplanned Downtime" value="3.2" unit="hrs" change="-18%" changeLabel="vs. last week" trend="up" icon={Wrench} tone="orange" />
        <KpiCard label="Planned Downtime" value="4.4" unit="hrs" change="On plan" changeLabel="within maintenance window" trend="flat" icon={Calendar} tone="blue" />
        <KpiCard label="MTBF" value="46.5" unit="hrs" change="+6%" changeLabel="mean time between failures" trend="up" icon={Activity} tone="green" />
        <KpiCard label="Open Breakdown Alerts" value="2" unit="" change="-1" changeLabel="since yesterday" trend="up" icon={AlertTriangle} tone="red" />
      </div>
      <div className="charts-grid">
        <div className="panel panel-chart">
          <SectionHeader title="Downtime by Reason" subtitle="Hours lost (this week)" />
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={DOWNTIME_BY_REASON} layout="vertical" margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e8edf2" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: '#6b7c8f' }} axisLine={false} tickLine={false} unit="h" />
                <YAxis type="category" dataKey="reason" tick={{ fontSize: 12, fill: '#4a5a6a' }} axisLine={false} tickLine={false} width={110} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f4f7fb' }} />
                <Bar dataKey="hours" name="Hours" radius={[0, 6, 6, 0]} barSize={24}>
                  {DOWNTIME_BY_REASON.map((entry) => (
                    <Cell key={entry.reason} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="panel panel-chart">
          <SectionHeader title="Availability Breakdown" subtitle="Plant operating time distribution" />
          <div className="pie-layout">
            <div className="chart-wrap pie-wrap">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={DOWNTIME_PIE} dataKey="value" nameKey="name" innerRadius={70} outerRadius={100} paddingAngle={3} stroke="none">
                    {DOWNTIME_PIE.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pie-center">
                <span className="pie-center-value">92.4%</span>
                <span className="pie-center-label">Availability</span>
              </div>
            </div>
            <div className="pie-legend">
              {DOWNTIME_PIE.map((d) => (
                <div key={d.name} className="pie-legend-row">
                  <span className="legend-dot" style={{ background: d.color }} />
                  <span className="pie-legend-name">{d.name}</span>
                  <span className="pie-legend-val">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="panel">
        <SectionHeader title="Machine Status" subtitle="Real-time equipment health" />
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Unit ID</th>
                <th>Machine</th>
                <th>Line</th>
                <th>Status</th>
                <th>Uptime</th>
                <th>Load</th>
              </tr>
            </thead>
            <tbody>
              {MACHINES.map((m) => (
                <tr key={m.id}>
                  <td className="cell-id">{m.id}</td>
                  <td className="cell-primary">{m.name}</td>
                  <td>{m.line}</td>
                  <td><StatusBadge status={m.status} /></td>
                  <td>{m.uptime}%</td>
                  <td>
                    <div className="load-cell">
                      <div className="load-bar"><div className="load-fill" style={{ width: `${m.load}%`, background: m.load > 85 ? '#1f9d63' : m.load > 60 ? '#d98a00' : '#dc3a3a' }} /></div>
                      <span>{m.load}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function InventoryView() {
  return (
    <>
      <div className="kpi-grid kpi-grid-4">
        <KpiCard label="Overall Inventory Level" value="76" unit="%" change="-4%" changeLabel="vs. last week" trend="down" icon={Package} tone="amber" />
        <KpiCard label="Raw Materials" value="67,500" unit="T" change="Stable" changeLabel="across 3 categories" trend="flat" icon={Factory} tone="blue" />
        <KpiCard label="Finished Goods" value="21,000" unit="T" change="+5.2%" changeLabel="ready for dispatch" trend="up" icon={CheckCircle2} tone="green" />
        <KpiCard label="Low Stock Items" value="2" unit="" change="Action needed" changeLabel="below reorder threshold" trend="down" icon={AlertTriangle} tone="red" />
      </div>
      <div className="panel">
        <SectionHeader title="Inventory Status" subtitle="Raw materials and finished goods across yards" />
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Material</th>
                <th>Current Stock</th>
                <th>Capacity</th>
                <th>Utilization</th>
                <th>Reorder Level</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {INVENTORY.map((item) => {
                const pct = Math.round((item.stock / item.capacity) * 100)
                return (
                  <tr key={item.material}>
                    <td className="cell-primary">{item.material}</td>
                    <td>{item.stock.toLocaleString()} {item.unit}</td>
                    <td>{item.capacity.toLocaleString()} {item.unit}</td>
                    <td>
                      <div className="load-cell">
                        <div className="load-bar"><div className="load-fill" style={{ width: `${pct}%`, background: pct < 25 ? '#dc3a3a' : pct < 45 ? '#d98a00' : '#1a5fa8' }} /></div>
                        <span>{pct}%</span>
                      </div>
                    </td>
                    <td>{item.reorder.toLocaleString()} {item.unit}</td>
                    <td><StatusBadge status={item.status} /></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="panel note-panel">
        <div className="note-icon-wrap"><AlertTriangle size={18} /></div>
        <div>
          <p className="note-title">Reorder attention</p>
          <p className="note-text"><strong>Limestone</strong> (45% capacity) and <strong>Scrap Steel</strong> (31% capacity) are approaching reorder levels. Procurement has been notified automatically.</p>
        </div>
      </div>
    </>
  )
}

function DispatchView() {
  return (
    <>
      <div className="kpi-grid kpi-grid-4">
        <KpiCard label="Orders Fulfilled" value="128" unit="/140" change="91.4%" changeLabel="fulfillment rate" trend="flat" icon={CheckCircle2} tone="teal" />
        <KpiCard label="Dispatch On-Time" value="96.1" unit="%" change="+0.8 pts" changeLabel="last 7 days" trend="up" icon={Truck} tone="green" />
        <KpiCard label="In Transit" value="14" unit="" change="Active" changeLabel="vehicles on the road" trend="flat" icon={Activity} tone="blue" />
        <KpiCard label="Pending Dispatch" value="6" unit="" change="2 today" changeLabel="awaiting loading/clearance" trend="flat" icon={Clock} tone="amber" />
      </div>
      <div className="panel">
        <SectionHeader title="Order Board" subtitle="Customer orders and production status" />
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {ORDERS.map((o) => (
                <tr key={o.id}>
                  <td className="cell-id">{o.id}</td>
                  <td className="cell-primary">{o.customer}</td>
                  <td>{o.product}</td>
                  <td>{o.qty}</td>
                  <td>{o.due}</td>
                  <td><PriorityDot priority={o.priority} /></td>
                  <td><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="panel">
        <SectionHeader title="Dispatch Schedule" subtitle="Outbound shipments and delivery status" />
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Dispatch ID</th>
                <th>Order</th>
                <th>Destination</th>
                <th>Vehicle</th>
                <th>ETA / Status</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {DISPATCHES.map((d) => (
                <tr key={d.id}>
                  <td className="cell-id">{d.id}</td>
                  <td>{d.order}</td>
                  <td><span className="dest"><MapPin size={13} /> {d.destination}</span></td>
                  <td className="cell-mono">{d.vehicle}</td>
                  <td>{d.eta}</td>
                  <td><StatusBadge status={d.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function App() {
  const [active, setActive] = useState('overview')
  const [plant, setPlant] = useState('Vijayanagar Works')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [query, setQuery] = useState('')

  const now = new Date('2026-12-11T14:30:00')
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })

  const pageTitle = {
    overview: ['Operations Overview', 'Real-time visibility across production, downtime, inventory and dispatch.'],
    production: ['Production Monitoring', 'Track output, line performance and yield across the plant.'],
    downtime: ['Downtime & Maintenance', 'Analyze equipment availability, losses and machine health.'],
    inventory: ['Inventory Management', 'Monitor raw material and finished goods stock levels.'],
    dispatch: ['Orders & Dispatch', 'Track customer orders and outbound shipment status.'],
  }[active]

  const handleNav = (id) => {
    setActive(id)
    setSidebarOpen(false)
  }

  return (
    <div className="app">
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">
            <span className="brand-jsw">JSW</span>
          </div>
          <div className="brand-text">
            <span className="brand-name">JSW Steel</span>
            <span className="brand-sub">Control Tower</span>
          </div>
          <button className="sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-section-label">MAIN MENU</div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                className={`nav-item ${active === item.id ? 'nav-item-active' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-spacer" />

        <div className="sidebar-section-label">SYSTEM</div>
        <nav className="sidebar-nav">
          <button className="nav-item" onClick={() => {}}>
            <Settings size={19} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="plant-status">
            <span className="plant-status-dot" />
            <div>
              <p className="plant-status-name">{plant}</p>
              <p className="plant-status-sub">All systems operational</p>
            </div>
          </div>
        </div>
      </aside>

      {sidebarOpen && <button className="sidebar-overlay" onClick={() => setSidebarOpen(false)} aria-label="Close menu overlay" />}

      <div className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-btn" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu size={22} />
            </button>
            <div className="topbar-title-block">
              <p className="topbar-breadcrumb">JSW Steel <span className="breadcrumb-sep">/</span> <span className="breadcrumb-current">{NAV_ITEMS.find(n => n.id === active)?.label}</span></p>
              <h1 className="topbar-title">{pageTitle[0]}</h1>
            </div>
          </div>
          <div className="topbar-right">
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search orders, machines..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="plant-select">
              <MapPin size={15} className="plant-select-icon" />
              <select value={plant} onChange={(e) => setPlant(e.target.value)}>
                <option>Vijayanagar Works</option>
                <option>Dolvi Works</option>
                <option>Salem Works</option>
              </select>
              <ChevronDown size={15} className="plant-select-caret" />
            </div>
            <button className="icon-btn notif-btn" aria-label="Notifications">
              <Bell size={19} />
              <span className="notif-dot" />
            </button>
            <div className="avatar" title="Operations Manager">OM</div>
          </div>
        </header>

        <div className="content">
          <div className="page-header">
            <div>
              <p className="page-subtitle">{pageTitle[1]}</p>
            </div>
            <div className="page-meta">
              <span className="meta-date"><Calendar size={15} /> {dateStr}</span>
              <span className="meta-refresh"><RefreshCw size={14} /> Updated 2 min ago</span>
            </div>
          </div>

          {query && (
            <div className="search-notice">
              Showing dashboard for <strong>"{query}"</strong>. <button className="btn-link" onClick={() => setQuery('')}>Clear</button>
              <span className="search-notice-hint">(Demo filter — connect to your data source to enable search.)</span>
            </div>
          )}

          {active === 'overview' && <Overview plant={plant} />}
          {active === 'production' && <ProductionView plant={plant} />}
          {active === 'downtime' && <DowntimeView />}
          {active === 'inventory' && <InventoryView />}
          {active === 'dispatch' && <DispatchView />}

          <footer className="footer">
            <span>© 2026 JSW Steel Ltd. — Industrial Operations Control Tower</span>
            <span className="footer-right">Environment: <span className="env-badge">Demo</span> &nbsp;|&nbsp; Plant: {plant}</span>
          </footer>
        </div>
      </div>
    </div>
  )
}

export default App
