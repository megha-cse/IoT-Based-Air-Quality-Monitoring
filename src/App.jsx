import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Wind, Activity, Thermometer, Droplets, Cloud, MapPin, Bell, LayoutDashboard, Radio, Settings, ArrowUpRight, CircleCheck, AlertTriangle, RefreshCw } from "lucide-react";

const trend = [
  {time:"00:00",pm25:24,pm10:41},{time:"02:00",pm25:21,pm10:37},{time:"04:00",pm25:27,pm10:45},
  {time:"06:00",pm25:34,pm10:55},{time:"08:00",pm25:48,pm10:72},{time:"10:00",pm25:42,pm10:68},
  {time:"12:00",pm25:56,pm10:84},{time:"14:00",pm25:51,pm10:79},{time:"16:00",pm25:39,pm10:63},
  {time:"18:00",pm25:44,pm10:70},{time:"20:00",pm25:32,pm10:54},{time:"22:00",pm25:28,pm10:47}
];
const readings = [
  {label:"PM2.5",value:"42",unit:"µg/m³",note:"Fine particles",icon:Wind,tone:"blue",status:"Moderate"},
  {label:"PM10",value:"68",unit:"µg/m³",note:"Coarse particles",icon:Cloud,tone:"violet",status:"Moderate"},
  {label:"Gas index",value:"186",unit:"",note:"MQ-135 sensor",icon:Activity,tone:"amber",status:"Normal"},
  {label:"Temperature",value:"28.4",unit:"°C",note:"Ambient reading",icon:Thermometer,tone:"orange",status:"Normal"},
  {label:"Humidity",value:"64",unit:"%",note:"Relative humidity",icon:Droplets,tone:"cyan",status:"Normal"}
];
function Metric({item}) {
  const Icon=item.icon;
  return <article className="metric"><div className="metric-top"><span className={`metric-icon ${item.tone}`}><Icon size={19}/></span><span className="metric-status">{item.status}</span></div><div className="metric-label">{item.label}</div><div className="metric-value">{item.value}<small>{item.unit}</small></div><div className="metric-note">{item.note}</div></article>;
}
export default function App(){
  const [period,setPeriod]=React.useState("24 hours");
  const [refreshed,setRefreshed]=React.useState("Just now");
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><Wind size={21}/></span><div><b>AirWatch</b><small>ENVIRONMENT MONITOR</small></div></div>
      <div className="nav-caption">WORKSPACE</div>
      <a className="nav-link active"><LayoutDashboard size={18}/> Overview</a>
      <a className="nav-link"><Activity size={18}/> Analytics</a>
      <a className="nav-link"><Radio size={18}/> Sensor devices <span className="nav-count">1</span></a>
      <a className="nav-link"><Bell size={18}/> Alerts</a>
      <div className="nav-caption second">SYSTEM</div>
      <a className="nav-link"><Settings size={18}/> Settings</a>
      <div className="sidebar-bottom"><div className="device-dot"></div><div><b>Sensor Node 01</b><small>Demo device · Online</small></div><span className="online-dot"></span></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Overview</b></div><div className="top-actions"><span className="live-pill"><i></i> DEMO LIVE DATA</span><button className="icon-button" aria-label="Notifications"><Bell size={18}/></button><div className="avatar">M</div></div></header>
      <div className="content">
        <section className="welcome-row"><div><div className="eyebrow">ENVIRONMENTAL INTELLIGENCE</div><h1>Air Quality Overview</h1><p>Monitor air conditions and pollution indicators from your sensor network.</p></div><button className="refresh-btn" onClick={()=>setRefreshed("A moment ago")}><RefreshCw size={15}/> Refresh data</button></section>
        <section className="location-strip"><div className="location-left"><span className="location-icon"><MapPin size={17}/></span><div><b>Monitoring Station 01</b><small>Location not configured · Demo environment</small></div></div><div className="updated">Last updated <b>{refreshed}</b></div></section>
        <section className="aqi-panel"><div className="aqi-copy"><div className="aqi-kicker">AIR QUALITY STATUS <span className="status-dot"></span></div><h2>Moderate</h2><p>Air quality indicators are within the dashboard's demo moderate range. Sensitive individuals may prefer reduced outdoor exertion.</p><div className="aqi-foot"><span><CircleCheck size={15}/> Monitoring active</span><span>Illustrative status only</span></div></div><div className="aqi-score"><div className="score-ring"><div><strong>76</strong><small>DEMO INDEX</small></div></div><span>Air quality score</span></div></section>
        <div className="section-heading"><div><h3>Live sensor readings</h3><p>Latest values received from the monitoring node</p></div><span className="sample-tag">SAMPLE DATA</span></div>
        <section className="metrics-grid">{readings.map(item=><Metric item={item} key={item.label}/>)}</section>
        <section className="charts-grid">
          <article className="panel trend-panel"><div className="panel-heading"><div><h3>Particulate matter trend</h3><p>PM2.5 and PM10 · Last 24 hours</p></div><select value={period} onChange={e=>setPeriod(e.target.value)}><option>24 hours</option><option>12 hours</option><option>6 hours</option></select></div><div className="legend"><span><i className="legend-blue"></i> PM2.5</span><span><i className="legend-purple"></i> PM10</span></div><div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trend}><defs><linearGradient id="pm25" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#38bdf8" stopOpacity={0.22}/><stop offset="100%" stopColor="#38bdf8" stopOpacity={0}/></linearGradient><linearGradient id="pm10" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a78bfa" stopOpacity={0.18}/><stop offset="100%" stopColor="#a78bfa" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#233146" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="time" tick={{fill:"#8493a8",fontSize:11}} axisLine={false} tickLine={false}/><YAxis tick={{fill:"#8493a8",fontSize:11}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:"#111d2d",border:"1px solid #2b3b51",borderRadius:10,color:"#e8eef7"}}/><Area type="monotone" dataKey="pm10" name="PM10" stroke="#a78bfa" strokeWidth={2} fill="url(#pm10)"/><Area type="monotone" dataKey="pm25" name="PM2.5" stroke="#38bdf8" strokeWidth={2.5} fill="url(#pm25)"/></AreaChart></ResponsiveContainer></div></article>
          <article className="panel distribution-panel"><div className="panel-heading"><div><h3>Today's readings</h3><p>Illustrative average values</p></div><span className="more">•••</span></div><div className="bar-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{name:"PM2.5",value:42},{name:"PM10",value:68},{name:"Gas",value:56}]} margin={{top:12,right:8,left:-18,bottom:0}}><CartesianGrid stroke="#233146" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="name" tick={{fill:"#8493a8",fontSize:11}} axisLine={false} tickLine={false}/><YAxis tick={{fill:"#8493a8",fontSize:11}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:"#111d2d",border:"1px solid #2b3b51",borderRadius:10,color:"#e8eef7"}}/><Bar dataKey="value" radius={[6,6,0,0]} fill="#38bdf8" maxBarSize={38}/></BarChart></ResponsiveContainer></div><div className="chart-note"><span className="note-bullet"></span> Values are simulated for UI demonstration</div></article>
        </section>
        <section className="bottom-grid"><article className="panel alert-panel"><div className="panel-heading"><div><h3>Recent alerts</h3><p>Threshold monitoring preview</p></div><span className="alert-count">1 notice</span></div><div className="alert-item"><span className="alert-icon"><AlertTriangle size={17}/></span><div><b>PM2.5 approaching watch level</b><small>Sample notification · Review sensor readings</small></div><span className="alert-time">Today</span></div></article><article className="panel device-panel"><div className="panel-heading"><div><h3>Device status</h3><p>Connected monitoring hardware</p></div><span className="device-online">● Online</span></div><div className="device-row"><span className="device-symbol"><Radio size={20}/></span><div><b>ESP32 · Sensor Node 01</b><small>MQ-135 · PMS5003 · DHT22 (planned)</small></div><ArrowUpRight size={17} className="device-arrow"/></div><div className="device-progress"><span style={{width:"92%"}}></span></div><div className="device-meta"><span>Connection quality</span><b>Demo: 92%</b></div></article></section>
        <footer>AirWatch Dashboard <span>·</span> Frontend prototype · Sensor integration pending</footer>
      </div>
    </main>
  </div>;
}