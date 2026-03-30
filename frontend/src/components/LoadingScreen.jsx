import React from 'react'

export default function LoadingScreen({ text, progress }) {
  const getProgressMsg = () => {
    if (!progress || progress.status === 'unknown') return 'Connecting to the shadow realm...'
    if (progress.status === 'done') return 'Scribbling final lines...'
    return `Inking panel ${progress.current_panel || 1} of ${progress.total_panels || 5}...`
  }

  return (
    <div className="absolute inset-0 bg-ink z-50 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
      <div className="absolute inset-0 speed-lines opacity-30 pointer-events-none"></div>
      
      <div className="z-10 bg-white min-w-[300px] border-[6px] border-black p-8 shadow-[8px_8px_0px_#red] translate-y-[-10%]">
        <h2 className="font-bangers text-4xl text-black mb-4 animate-pulse">
          {text}
        </h2>
        <div className="w-full bg-gray-200 h-6 border-2 border-black mb-2 relative">
          <div 
            className="bg-black h-full transition-all duration-500 ease-out"
            style={{ 
              width: progress && progress.total_panels 
                ? `${(progress.current_panel / progress.total_panels) * 100}%` 
                : '10%' 
            }}
          ></div>
        </div>
        <p className="font-manga text-sm italic text-gray-500">
          {getProgressMsg()}
        </p>
        <p className="font-manga text-xs mt-4 text-gray-400">
          (Manga artists take time. Give it ~40 seconds.)
        </p>
      </div>
    </div>
  )
}
