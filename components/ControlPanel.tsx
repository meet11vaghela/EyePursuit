import React, { useState } from 'react';
import { ExerciseSettings } from '../types';
import { PlayIcon, PauseIcon, FullScreenIcon, SettingsIcon } from './Icons';

interface ControlPanelProps {
  settings: ExerciseSettings;
  onUpdateSettings: (newSettings: Partial<ExerciseSettings>) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ settings, onUpdateSettings }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const togglePlay = () => {
    onUpdateSettings({ isPlaying: !settings.isPlaying });
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((e) => {
        console.error(`Error attempting to enable full-screen mode: ${e.message} (${e.name})`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 transition-all duration-300 ease-in-out z-50 ${isExpanded ? 'w-[90%] max-w-md' : 'w-auto'}`}>
      <div className="bg-white/90 backdrop-blur-md border border-gray-200 shadow-2xl rounded-2xl p-4 flex flex-col gap-4">
        
        {/* Header / Minimal View */}
        <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
                <button
                    onClick={togglePlay}
                    className={`flex items-center justify-center w-12 h-12 rounded-full transition-colors ${
                        settings.isPlaying 
                        ? 'bg-amber-100 text-amber-600 hover:bg-amber-200' 
                        : 'bg-black text-white hover:bg-gray-800'
                    }`}
                    aria-label={settings.isPlaying ? "Pause" : "Start"}
                >
                    {settings.isPlaying ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6 ml-1" />}
                </button>
                
                <div className="flex flex-col">
                    <span className="font-bold text-gray-900 text-sm">EyePursuit</span>
                    <span className="text-xs text-gray-500">{settings.isPlaying ? 'Tracking Active' : 'Ready to start'}</span>
                </div>
            </div>

            <div className="flex items-center gap-2">
                 <button 
                    onClick={toggleFullScreen}
                    className="p-2 text-gray-500 hover:text-black hover:bg-gray-100 rounded-lg transition-colors"
                    title="Toggle Fullscreen"
                >
                    <FullScreenIcon className="w-5 h-5" />
                </button>
                <button 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className={`p-2 rounded-lg transition-colors ${isExpanded ? 'text-blue-600 bg-blue-50' : 'text-gray-500 hover:text-black hover:bg-gray-100'}`}
                    title="Settings"
                >
                    <SettingsIcon className="w-5 h-5" />
                </button>
            </div>
        </div>

        {/* Expanded Settings */}
        {isExpanded && (
            <div className="pt-2 border-t border-gray-100 space-y-4 animate-fadeIn">
                <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-gray-600 uppercase tracking-wider">
                        <label htmlFor="speed-range">Movement Speed</label>
                        <span>{settings.speed} px/frame</span>
                    </div>
                    <input
                        id="speed-range"
                        type="range"
                        min="1"
                        max="25"
                        step="0.5"
                        value={settings.speed}
                        onChange={(e) => onUpdateSettings({ speed: parseFloat(e.target.value) })}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400">
                        <span>Slow</span>
                        <span>Fast</span>
                    </div>
                </div>

                <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-gray-600 uppercase tracking-wider">
                        <label htmlFor="size-range">Dot Size</label>
                        <span>{settings.dotSize} px</span>
                    </div>
                    <input
                        id="size-range"
                        type="range"
                        min="10"
                        max="100"
                        step="5"
                        value={settings.dotSize}
                        onChange={(e) => onUpdateSettings({ dotSize: parseInt(e.target.value) })}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-black"
                    />
                </div>
            </div>
        )}
      </div>
    </div>
  );
};
