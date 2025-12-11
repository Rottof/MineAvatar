import React from 'react';
import { RGBColor } from '../types';
import { PRESET_COLORS } from '../constants';
import { isTransparent, rgbToCssString, rgbToHex } from '../utils';
import { Sliders, Check } from 'lucide-react';

interface ColorControlsProps {
  color: RGBColor;
  onChange: (color: RGBColor) => void;
}

export const ColorControls: React.FC<ColorControlsProps> = ({ color, onChange }) => {
  
  const handleSliderChange = (channel: keyof RGBColor, value: string) => {
    const numValue = parseInt(value, 10);
    const newColor = isTransparent(color) ? { r: 0, g: 0, b: 0 } : { ...color };
    newColor[channel] = isNaN(numValue) ? 0 : numValue;
    onChange(newColor);
  };

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Simple hex validation could go here, but for now we rely on the color input type
    // or just let the sliders drive it. 
    // Since input type="color" returns hex, let's use that.
    const hex = e.target.value;
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
        onChange({
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
        });
    }
  };

  const currentHex = isTransparent(color) ? '#000000' : rgbToHex(color.r, color.g, color.b);

  return (
    <div className="space-y-6 p-6 bg-slate-800 rounded-xl border border-slate-700 shadow-sm">
      <div className="flex items-center space-x-2 mb-4">
        <Sliders className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-semibold text-white">Background Settings</h3>
      </div>

      {/* Presets */}
      <div>
        <label className="block text-sm font-medium text-slate-400 mb-3">Presets</label>
        <div className="flex flex-wrap gap-3">
          {PRESET_COLORS.map((preset) => {
            const isActive = 
              preset.value.r === color.r && 
              preset.value.g === color.g && 
              preset.value.b === color.b;

            return (
              <button
                key={preset.name}
                onClick={() => onChange(preset.value)}
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-transform hover:scale-110 ${
                  isActive ? 'border-emerald-400 scale-110' : 'border-slate-600'
                }`}
                style={{
                  background: preset.name === 'Transparent' 
                    ? `conic-gradient(#ccc 90deg, #fff 90deg 180deg, #ccc 180deg 270deg, #fff 270deg) 0 0/10px 10px` 
                    : rgbToCssString(preset.value)
                }}
                title={preset.name}
              >
                {isActive && <Check className={`w-5 h-5 ${preset.name === 'White' || preset.name === 'Transparent' ? 'text-black' : 'text-white'}`} />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-slate-700 my-4" />

      {/* RGB Sliders */}
      <div className={`space-y-4 transition-opacity ${isTransparent(color) ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
        <div className="flex justify-between items-center">
            <label className="block text-sm font-medium text-slate-400">Custom RGB</label>
            <div className="flex items-center space-x-2">
                 <span className="text-xs text-slate-500 font-mono">{currentHex}</span>
                 <input 
                    type="color" 
                    value={currentHex}
                    onChange={handleHexChange}
                    className="w-8 h-8 rounded cursor-pointer bg-transparent border-0"
                 />
            </div>
        </div>

        {(['r', 'g', 'b'] as const).map((channel) => (
          <div key={channel} className="flex items-center space-x-4">
            <span className="text-xs font-bold uppercase text-slate-500 w-4">{channel}</span>
            <input
              type="range"
              min="0"
              max="255"
              value={isTransparent(color) ? 0 : color[channel]}
              onChange={(e) => handleSliderChange(channel, e.target.value)}
              className={`flex-1 h-2 rounded-lg appearance-none cursor-pointer accent-emerald-500 bg-slate-600`}
            />
            <input
              type="number"
              min="0"
              max="255"
              value={isTransparent(color) ? 0 : color[channel]}
              onChange={(e) => handleSliderChange(channel, e.target.value)}
              className="w-14 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs text-white text-center focus:border-emerald-500 focus:outline-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
};