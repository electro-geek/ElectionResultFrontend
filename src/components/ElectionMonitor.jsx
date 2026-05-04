import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Activity, AlertTriangle, Clock } from 'lucide-react';

export default function ElectionMonitor({ stateId, title }) {
    const [data, setData] = useState([]);
    const [timestamp, setTimestamp] = useState(null);
    const [error, setError] = useState(null);
    const [status, setStatus] = useState('connecting'); // connecting, connected, error

    useEffect(() => {
        const wsUrl = import.meta.env.VITE_WS_BASE_URL || 'ws://localhost:8000';
        const apiUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

        let ws;
        let timer;
        let usingRest = false;

        const pollRestAPI = async () => {
            try {
                setStatus('connected');
                const res = await fetch(`${apiUrl}/api/results?state=${stateId}`);
                const json = await res.json();
                if (json.success) {
                    setData(json.data);
                    setTimestamp(json.timestamp);
                    setError(null);
                } else {
                    setError(json.error || 'Server returned an error');
                }
            } catch (err) {
                setStatus('error');
                setError('Failed connecting to Vercel backend. Retrying...');
            }
            // Poll every 5 seconds since WebSockets are unsupported
            timer = setTimeout(pollRestAPI, 5000);
        };

        const connectWS = () => {
            setStatus('connecting');
            ws = new WebSocket(`${wsUrl}/ws/results/${stateId}`);

            ws.onopen = () => {
                setStatus('connected');
                setError(null);
            };

            ws.onmessage = (event) => {
                try {
                    const response = JSON.parse(event.data);
                    if (response.success) {
                        setData(response.data);
                        setTimestamp(response.timestamp);
                    }
                } catch (err) {
                    // Ignore parsing errors
                }
            };

            ws.onerror = () => {
                // Vercel drops WebSockets immediately. Fallback to HTTP polling.
                if (!usingRest) {
                    usingRest = true;
                    console.log("WebSocket failed (likely Vercel restriction). Falling back to HTTP polling.");
                    if (ws) ws.close();
                    pollRestAPI();
                }
            };

            ws.onclose = () => {
                if (!usingRest) {
                    timer = setTimeout(connectWS, 3000);
                }
            };
        };

        connectWS();

        return () => {
            clearTimeout(timer);
            if (ws) ws.close();
        };
    }, [stateId]);

    const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#a855f7'];

    // format the timestamp
    const timeString = timestamp
        ? new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
        : 'Waiting for feed...';

    return (
        <div className="glass-panel rounded-2xl p-6 flex flex-col gap-6 transition-all hover:border-slate-600">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2 className="text-2xl font-semibold tracking-tight">{title} <span className="text-slate-400 font-light ml-2">Live Status</span></h2>
                <div className="flex items-center gap-3">
                    {status === 'connected' ? (
                        <div className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-full text-sm font-medium animate-pulse">
                            <Activity size={16} /> Live
                        </div>
                    ) : status === 'error' ? (
                        <div className="flex items-center gap-2 text-rose-400 bg-rose-400/10 px-3 py-1.5 rounded-full text-sm font-medium">
                            <AlertTriangle size={16} /> Error
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 text-amber-400 bg-amber-400/10 px-3 py-1.5 rounded-full text-sm font-medium">
                            <Activity size={16} /> Connecting
                        </div>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between text-sm text-slate-400 bg-slate-800/30 px-4 py-2 rounded-lg border border-slate-700/50">
                <div className="flex items-center gap-2">
                    <Clock size={14} />
                    <span>Last updated: <span className="text-slate-200 font-mono">{timeString}</span></span>
                </div>
                <div>Total Parties: <span className="text-slate-200 font-mono">{data.length}</span></div>
            </div>

            {error && (
                <div className="text-rose-400 text-sm bg-rose-400/10 p-3 rounded-lg border border-rose-500/20">
                    {error}
                </div>
            )}

            {/* Chart Section */}
            <div className="h-64 w-full">
                {data.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data.slice(0, 7)} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                            <XAxis
                                dataKey="party"
                                tickFormatter={(value) => value.split('-')[1]?.trim() || value.substring(0, 4)}
                                stroke="#64748b"
                                fontSize={12}
                                tickMargin={10}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis stroke="#64748b" fontSize={12} axisLine={false} tickLine={false} />
                            <Tooltip
                                cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                                itemStyle={{ color: '#f8fafc', fontWeight: 500 }}
                                formatter={(value, name, props) => [value, props.payload.party]}
                            />
                            <Bar dataKey="total" radius={[6, 6, 0, 0]} maxBarSize={45} animationDuration={1000}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center text-slate-500 gap-3 border border-dashed border-slate-700/50 rounded-xl">
                        <Activity className="animate-pulse" size={24} />
                        <span className="text-sm">Gathering initial statistics...</span>
                    </div>
                )}
            </div>

            {/* Tally List */}
            <div className="grid grid-cols-1 gap-3 mt-2 max-h-48 overflow-y-auto pr-2 scrollbar-hide">
                {data.map((item, idx) => (
                    <div key={idx} className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 flex items-center justify-between hover:bg-slate-700/60 transition-colors group cursor-default">
                        <div className="flex flex-col">
                            <span className="font-medium text-slate-200 line-clamp-1 group-hover:text-white transition-colors">{item.party}</span>
                            <div className="flex gap-4 mt-1 text-xs">
                                <span className="text-emerald-400 font-medium">Won: {item.won}</span>
                                <span className="text-amber-400 font-medium">Leading: {item.leading}</span>
                            </div>
                        </div>
                        <div className="text-xl font-bold font-mono bg-white/5 px-4 py-2 rounded-lg text-slate-100 border border-white/5 ring-1 ring-black/20 group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-colors">
                            {item.total}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
