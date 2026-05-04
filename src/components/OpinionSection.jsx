import ReactPlayer from 'react-player';
import { Newspaper } from 'lucide-react';

export default function OpinionSection() {
    // You mentioned you will provide four youtube links, two for left and two for right.
    // Replace these sample links with your actual URLs.
    const leftLinks = [
        "https://www.youtube.com/watch?v=sOnqjkJTMaA",
        "https://www.youtube.com/watch?v=Fq2C_wE_F5c"
    ];

    const rightLinks = [
        "https://www.youtube.com/watch?v=QUyRmdNnPh0",
        "https://www.youtube.com/watch?v=P4olLgughfU"
    ];

    return (
        <div className="glass-panel mt-12 rounded-2xl p-6 mb-12">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                <div className="bg-blue-500/20 p-2.5 rounded-xl text-blue-400 ring-1 ring-blue-500/30">
                    <Newspaper size={22} />
                </div>
                <div>
                    <h2 className="text-2xl font-semibold tracking-tight">Spectrum Analysis</h2>
                    <p className="text-slate-400 text-sm mt-0.5">Diverse opinions and coverage across the political spectrum</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Left Opinion */}
                <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-6 bg-emerald-500 rounded-full" />
                        <h3 className="text-lg font-medium text-emerald-400 tracking-wide uppercase text-sm">Left-Wing Perspective</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                        {leftLinks.map((url, idx) => (
                            <div key={`left-${idx}`} className="rounded-xl overflow-hidden aspect-video bg-slate-900/50 shadow-xl border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-emerald-500/10 hover:-translate-y-1 group">
                                <ReactPlayer
                                    url={url}
                                    width="100%"
                                    height="100%"
                                    controls
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Opinion */}
                <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-6 bg-amber-500 rounded-full" />
                        <h3 className="text-lg font-medium text-amber-500 tracking-wide uppercase text-sm">Right-Wing Perspective</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
                        {rightLinks.map((url, idx) => (
                            <div key={`right-${idx}`} className="rounded-xl overflow-hidden aspect-video bg-slate-900/50 shadow-xl border border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 hover:shadow-amber-500/10 hover:-translate-y-1 group">
                                <ReactPlayer
                                    url={url}
                                    width="100%"
                                    height="100%"
                                    controls
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
