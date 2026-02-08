import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-black">
        {/* Main large glow in top center */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[120px] mix-blend-screen opacity-40"></div>
        
        {/* Secondary glow bottom right */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px] mix-blend-screen opacity-30"></div>
        
        {/* Secondary glow top left */}
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-zinc-800/20 rounded-full blur-[100px] mix-blend-screen opacity-30"></div>

        {/* Noise overlay texture for that premium feel */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`
        }}></div>
    </div>
  );
};

export default Background;