import React, { useState, useEffect } from 'react';
import { AvatarView, RGBColor } from '../types';
import { API_BASE_URL } from '../constants';
import { rgbToCssString, isTransparent } from '../utils';
import { Download, Loader2, Maximize2 } from 'lucide-react';

interface SkinDisplayProps {
  username: string;
  view: AvatarView;
  bgColor: RGBColor;
}

export const SkinDisplay: React.FC<SkinDisplayProps> = ({ username, view, bgColor }) => {
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [scale, setScale] = useState(1);
  const [currentImgSrc, setCurrentImgSrc] = useState('');

  // Helper to determine the primary URL we want to try first
  const getPrimaryUrl = (u: string, v: AvatarView) => {
    switch (v) {
      case AvatarView.FACE:
        // 3D Isometric Head from mc-heads
        return `https://mc-heads.net/head/${u}/400`;
      case AvatarView.BUST:
        // Standard bust URL (used for download link / state tracking)
        return `${API_BASE_URL}/armor/bust/${u}/300.png`;
      case AvatarView.BODY:
        // Reverted to Minotar API as requested for real-time updates
        // This provides a reliable 2D Front view
        return `${API_BASE_URL}/armor/body/${u}/400.png`;
      case AvatarView.SKIN:
        return `${API_BASE_URL}/skin/${u}`;
      default:
        return `${API_BASE_URL}/avatar/${u}/300.png`;
    }
  };

  // Initialize source when username or view changes
  useEffect(() => {
    setLoading(true);
    setImgError(false);
    setCurrentImgSrc(getPrimaryUrl(username, view));
  }, [username, view]);

  const isSkinFile = view === AvatarView.SKIN;
  const isBustView = view === AvatarView.BUST;
  const isFaceView = view === AvatarView.FACE;
  const isBodyView = view === AvatarView.BODY;

  // Composite URLs for Chibi/Bust view
  const compositeHeadUrl = `${API_BASE_URL}/helm/${username}/300.png`;
  const compositeBodyUrl = `${API_BASE_URL}/armor/body/${username}/300.png`;

  const handleLoad = () => {
    setLoading(false);
  };

  const handleError = () => {
    // Simplified Fallback Logic
    // If MC-Heads fails for Face, fallback to Minotar
    if (view === AvatarView.FACE && currentImgSrc.includes('mc-heads.net')) {
      console.warn('MC-Heads failed, falling back to Minotar');
      setCurrentImgSrc(`${API_BASE_URL}/avatar/${username}/300.png`);
    } else {
      // Minotar is the standard for others, if it fails, the username is likely invalid
      setLoading(false);
      setImgError(true);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(currentImgSrc);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${username}-${view}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed', error);
      window.open(currentImgSrc, '_blank');
    }
  };

  // Background style
  const containerStyle: React.CSSProperties = {
    backgroundColor: rgbToCssString(bgColor),
    backgroundImage: isTransparent(bgColor) 
      ? `conic-gradient(#ccc 90deg, #fff 90deg 180deg, #ccc 180deg 270deg, #fff 270deg)` 
      : 'none',
    backgroundSize: isTransparent(bgColor) ? '20px 20px' : 'auto',
  };

  const getSourceText = () => {
    if (currentImgSrc.includes('mc-heads.net')) return 'MC-Heads API';
    return 'Minotar API';
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div 
        className="relative w-full aspect-square max-w-md rounded-xl overflow-hidden shadow-2xl border border-slate-700 group transition-all duration-300"
        style={containerStyle}
      >
        {/* Loading Spinner */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-10">
            <Loader2 className="w-10 h-10 text-white animate-spin" />
          </div>
        )}

        {/* Error State */}
        {imgError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-red-400 bg-slate-900/90 z-10 p-4 text-center">
            <p className="font-bold text-lg mb-2">Failed to load skin</p>
            <p className="text-sm">Please check the username.</p>
          </div>
        )}

        {/* The Image Render Area */}
        <div className="w-full h-full flex items-center justify-center p-8 transition-transform duration-300"
             style={{ transform: `scale(${scale})` }}>
          
          {isBustView ? (
            /* Custom Composite "Chibi" View */
            <div className="flex flex-col items-center justify-center relative translate-y-6">
               {/* Head Layer */}
               <img 
                 src={compositeHeadUrl}
                 alt={`${username}'s head`}
                 className="w-52 h-52 image-pixelated z-20 drop-shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer"
                 style={{ filter: 'drop-shadow(0 10px 25px rgba(0,0,0,0.6))' }}
                 onLoad={handleLoad}
                 onError={handleError}
               />
               {/* Body Layer */}
               <img 
                 src={compositeBodyUrl}
                 alt="body"
                 className="h-64 w-auto max-w-none image-pixelated -mt-20 opacity-100 z-10"
               />
            </div>
          ) : (
            /* Standard View (Face 3D, Body 2D, Skin) */
            <img
                key={currentImgSrc} // Re-render when src changes (fallback)
                src={currentImgSrc}
                alt={`${username}'s skin`}
                className={`object-contain transition-opacity duration-300 ${
                  isSkinFile ? 'w-64 image-pixelated' : 
                  isFaceView ? 'h-3/4 drop-shadow-2xl image-pixelated' : 
                  isBodyView ? 'h-[95%] drop-shadow-2xl image-pixelated' : // Minotar bodies are tall
                  'h-full drop-shadow-2xl'
                }`}
                onLoad={handleLoad}
                onError={handleError}
            />
          )}

          <style>{`
            .image-pixelated {
              image-rendering: pixelated;
              image-rendering: -moz-crisp-edges;
            }
          `}</style>
        </div>

        {/* Overlay Controls */}
        <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-30">
           <button 
             onClick={() => setScale(s => Math.min(s + 0.1, 2))}
             className="p-2 bg-slate-900/80 hover:bg-emerald-600 text-white rounded-lg backdrop-blur-sm transition-colors"
             title="Zoom In"
           >
             <Maximize2 className="w-4 h-4" />
           </button>
           <button 
            onClick={handleDownload}
            className="p-2 bg-slate-900/80 hover:bg-emerald-600 text-white rounded-lg backdrop-blur-sm transition-colors flex items-center gap-2"
            title="Download Image"
          >
            <Download className="w-4 h-4" />
            <span className="text-xs font-medium">Save</span>
          </button>
        </div>
      </div>
      
      <p className="mt-3 text-slate-500 text-xs text-center">
        Source: {getSourceText()}. Right click image to copy or save.
      </p>
    </div>
  );
};