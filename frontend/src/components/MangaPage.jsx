import { useState } from 'react'
import PanelGrid from './PanelGrid'

export default function MangaPage({ chapter, profile, options = [], onSubmit, isLoading = false }) {
  const [selectedOption, setSelectedOption] = useState(null)

  if (!chapter) return null

  // Ensure arrays are parsed if they come as strings (defense in depth)
  const prompts = Array.isArray(chapter.panel_prompts) ? chapter.panel_prompts : (typeof chapter.panel_prompts === 'string' ? JSON.parse(chapter.panel_prompts || '[]') : [])
  const captions = Array.isArray(chapter.panel_captions) ? chapter.panel_captions : (typeof chapter.panel_captions === 'string' ? JSON.parse(chapter.panel_captions || '[]') : [])
  const images = Array.isArray(chapter.panel_images) ? chapter.panel_images : (typeof chapter.panel_images === 'string' ? JSON.parse(chapter.panel_images || '[]') : [])

  return (
    <div className="bg-white mx-auto shadow-manga border-4 border-black box-content p-4 lg:p-12 mb-16 max-w-[800px]">
      <header className="mb-12 border-b-[6px] border-black pb-4">
        <h1 className="font-bangers text-5xl md:text-7xl text-black text-center mb-2 uppercase break-words w-full px-4"
            style={{wordBreak: "break-word"}}>
          {chapter.headline}
        </h1>
        <div className="flex justify-between font-manga text-sm font-bold uppercase tracking-widest px-4 border-black">
          <span>{profile?.villain_name || 'Villain Origin'}</span>
          <span>Chapter {chapter.chapter_number}</span>
        </div>
      </header>

      <div className="bg-white border-[6px] border-black p-2 md:p-4">
        <PanelGrid 
          panels={prompts} 
          images={images} 
          captions={captions} 
          chapterId={chapter.id} 
        />
      </div>

      <footer className="mt-8 pt-4 border-t-2 border-dashed border-gray-400 text-center font-manga text-sm text-gray-500 mb-12">
        End of Chapter {chapter.chapter_number}
      </footer>

      {options.length > 0 && (
        <div className={`mt-8 border-t-[6px] border-black pt-8 ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}>
          <h2 className="font-bangers text-5xl text-center mb-8 text-black drop-shadow-[2px_2px_0_#ef4444]">
            TO BE CONTINUED...
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {options
              .filter(opt => !selectedOption || opt === selectedOption)
              .map((opt, idx) => (
                <div 
                  key={idx}
                  onClick={() => {
                    if (!selectedOption && !isLoading) {
                      setSelectedOption(opt)
                      if (onSubmit) onSubmit(opt)
                    }
                  }}
                  className={`
                    bg-white border-4 border-black p-4 md:p-6 cursor-pointer
                    shadow-[6px_6px_0px_#000] hover:shadow-[2px_2px_0px_#000] hover:translate-x-1 hover:translate-y-1
                    transition-all duration-300 flex flex-col justify-center items-center text-center
                    ${selectedOption === opt ? 'ring-4 ring-red-600 scale-105' : ''}
                  `}
                >
                  <p className="font-manga text-lg font-bold text-black uppercase leading-snug">
                    "{opt}"
                  </p>
                  {!selectedOption && (
                    <span className="mt-4 font-bangers text-red-600 text-xl block">
                      CHOOSE THIS PATH
                    </span>
                  )}
                </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
