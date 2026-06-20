import { useEffect, useState } from 'react';

const BACKEND_URL = 'https://161-97-142-232.nip.io/apk';

interface Analytics {
  totalVisitors: number;
  uniqueVisitors: number;
  apkDownloads: number;
  installClicks: number;
  iosBlocked: number;
  androidVisits: number;
  desktopVisits: number;
  conversionRate: string;
  topCountries: [string, number][];
  topSources: [string, number][];
  topCampaigns: [string, number][];
  recentVisitors: Array<{
    ip: string; geo: { flag: string; country: string; city: string };
    device: string; browser: string; time: string; utm_source: string; utm_campaign: string;
  }>;
  recentEvents: Array<{ event: string; ip: string; geo: { flag: string; country: string }; time: string }>;
  uptime: string;
}

export default function AdminDashboard() {
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState('');
  const [summaryStatus, setSummaryStatus] = useState('');

  const fetchData = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/analytics`);
      const json = await res.json();
      setData(json);
      setLastUpdate(new Date().toLocaleTimeString('en-IN'));
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const sendSummary = async () => {
    setSummaryStatus('Sending...');
    try {
      await fetch(`${BACKEND_URL}/api/tg/summary`, { method: 'POST' });
      setSummaryStatus('✅ Sent to Telegram!');
    } catch {
      setSummaryStatus('❌ Failed');
    }
    setTimeout(() => setSummaryStatus(''), 3000);
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 15000); // refresh every 15s
    return () => clearInterval(interval);
  }, []);

  const eventIcons: Record<string, string> = {
    apk_download: '📥', install_click: '🟢', ios_blocked: '🚫', pageview: '👁️',
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-pink-400 text-xl animate-pulse">Loading Dashboard...</div>
    </div>
  );

  if (!data) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <div className="text-red-400 text-center">
        <div className="text-4xl mb-4">❌</div>
        <div className="text-lg">Backend offline</div>
        <div className="text-sm text-gray-500 mt-2">Check VPS: 161.97.142.232:5001</div>
        <button onClick={fetchData} className="mt-4 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm">Retry</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 font-sans">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-pink-400">📊 Video Call Service — Tracker</h1>
          <p className="text-gray-500 text-sm">Updated: {lastUpdate} | Uptime: {data.uptime}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={sendSummary}
            className="px-3 py-2 bg-blue-700 hover:bg-blue-600 rounded-lg text-sm font-medium transition-colors">
            {summaryStatus || '📤 Send TG Report'}
          </button>
          <button onClick={fetchData}
            className="px-3 py-2 bg-pink-600 hover:bg-pink-500 rounded-lg text-sm font-medium transition-colors">
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Visits', value: data.totalVisitors, icon: '👥', color: 'blue' },
          { label: 'Unique IPs', value: data.uniqueVisitors, icon: '🆔', color: 'purple' },
          { label: 'APK Downloads', value: data.apkDownloads, icon: '📥', color: 'green' },
          { label: 'Install Clicks', value: data.installClicks, icon: '🟢', color: 'yellow' },
          { label: 'iOS Blocked', value: data.iosBlocked, icon: '🚫', color: 'red' },
          { label: 'Android', value: data.androidVisits, icon: '📱', color: 'green' },
          { label: 'Desktop', value: data.desktopVisits, icon: '💻', color: 'blue' },
          { label: 'Conversion', value: `${data.conversionRate}%`, icon: '📈', color: 'orange' },
        ].map((s) => (
          <div key={s.label} className="bg-gray-900 rounded-xl p-4 border border-gray-800">
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="text-2xl font-bold text-white">{s.value}</div>
            <div className="text-xs text-gray-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Top Countries */}
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <h2 className="text-sm font-semibold text-gray-400 mb-3">🌍 Top Countries</h2>
          {data.topCountries.length === 0 ? <p className="text-gray-600 text-xs">No data yet</p> :
            data.topCountries.map(([country, count]) => (
              <div key={country} className="flex justify-between items-center py-1 border-b border-gray-800 last:border-0">
                <span className="text-sm">{country}</span>
                <span className="text-pink-400 font-bold text-sm">{count}</span>
              </div>
            ))}
        </div>

        {/* Top Sources */}
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <h2 className="text-sm font-semibold text-gray-400 mb-3">📣 Traffic Sources</h2>
          {data.topSources.length === 0 ? <p className="text-gray-600 text-xs">No UTM data yet</p> :
            data.topSources.map(([source, count]) => (
              <div key={source} className="flex justify-between items-center py-1 border-b border-gray-800 last:border-0">
                <span className="text-sm capitalize">{source}</span>
                <span className="text-blue-400 font-bold text-sm">{count}</span>
              </div>
            ))}
        </div>

        {/* Top Campaigns */}
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <h2 className="text-sm font-semibold text-gray-400 mb-3">🎯 Campaigns</h2>
          {data.topCampaigns.length === 0 ? <p className="text-gray-600 text-xs">No campaign data yet</p> :
            data.topCampaigns.map(([campaign, count]) => (
              <div key={campaign} className="flex justify-between items-center py-1 border-b border-gray-800 last:border-0">
                <span className="text-sm truncate max-w-[140px]">{campaign}</span>
                <span className="text-purple-400 font-bold text-sm">{count}</span>
              </div>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recent Events */}
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <h2 className="text-sm font-semibold text-gray-400 mb-3">⚡ Recent Events</h2>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {data.recentEvents.length === 0 ? <p className="text-gray-600 text-xs">No events yet</p> :
              data.recentEvents.map((e, i) => (
                <div key={i} className="flex items-center gap-2 text-xs bg-gray-800 rounded-lg px-3 py-2">
                  <span>{eventIcons[e.event] || '📌'}</span>
                  <span className="text-gray-300 font-medium capitalize">{e.event.replace('_', ' ')}</span>
                  <span className="text-gray-500">{e.geo.flag} {e.geo.country}</span>
                  <span className="ml-auto text-gray-600">{e.time}</span>
                </div>
              ))}
          </div>
        </div>

        {/* Recent Visitors */}
        <div className="bg-gray-900 rounded-xl p-4 border border-gray-800">
          <h2 className="text-sm font-semibold text-gray-400 mb-3">👥 Recent Visitors</h2>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {data.recentVisitors.length === 0 ? <p className="text-gray-600 text-xs">No visitors yet</p> :
              data.recentVisitors.map((v, i) => (
                <div key={i} className="text-xs bg-gray-800 rounded-lg px-3 py-2">
                  <div className="flex justify-between">
                    <span className="text-pink-400 font-mono">{v.ip}</span>
                    <span className="text-gray-600">{v.time}</span>
                  </div>
                  <div className="text-gray-400 mt-0.5">
                    {v.geo.flag} {v.geo.country} — {v.device}
                    {v.utm_source && <span className="ml-2 text-blue-400">📣 {v.utm_source}</span>}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
