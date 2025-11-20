import React, { useState, useEffect } from 'react';
import { ExerciseCanvas } from './components/ExerciseCanvas';
import { ControlPanel } from './components/ControlPanel';
import { ExerciseSettings, DEFAULT_SETTINGS } from './types';

const App: React.FC = () => {
  const [settings, setSettings] = useState<ExerciseSettings>(DEFAULT_SETTINGS);

  const updateSettings = (newSettings: Partial<ExerciseSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  // Simple global keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        updateSettings({ isPlaying: !settings.isPlaying });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [settings.isPlaying]);

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden font-sans">
      <ExerciseCanvas settings={settings} />
      
      <ControlPanel 
        settings={settings} 
        onUpdateSettings={updateSettings} 
      />

      {/* Instructions Overlay - Fade out when playing */}
      {!settings.isPlaying && (
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none opacity-30">
             <h1 className="text-4xl font-bold text-gray-200 mb-2 tracking-widest uppercase">EyePursuit</h1>
             <p className="text-gray-300">Focus on the dot</p>
         </div>
      )}
    </div>
  );
};

export default App;
