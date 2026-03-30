export default function ChapterShelf({ chapters, onSelect, activeId }) {
  if (!chapters || chapters.length === 0) return null

  return (
    <div className="w-full overflow-x-auto pb-4 hide-scrollbar border-b-[6px] border-black mb-8 p-4 bg-gray-100">
      <div className="flex gap-6 items-end min-w-max">
        {chapters.map((chapter) => {
          const isActive = chapter.id === activeId
          const coverImage = chapter.panel_images && chapter.panel_images[0]
          
          return (
            <div 
              key={chapter.id}
              onClick={() => onSelect(chapter)}
              className={`
                relative cursor-pointer transition-transform duration-300 transform origin-bottom
                ${isActive ? 'scale-110 z-10' : 'hover:scale-105 hover:-translate-y-2'}
              `}
              style={{ width: '120px', height: '180px' }}
            >
              {/* Spine/Edge effect */}
              <div className="absolute top-0 bottom-0 left-0 w-3 bg-gray-300 border-y-[3px] border-l-[3px] border-black skew-y-[20deg] origin-right z-0 translate-x-[-100%] translate-y-[2px]"></div>

              {/* Cover */}
              <div className="w-full h-full bg-white border-[3px] border-black shadow-[4px_4px_0_rgba(0,0,0,0.2)] overflow-hidden relative z-10 flex flex-col justify-between group">
                {coverImage ? (
                  <img src={`data:image/png;base64,${coverImage}`} alt="cover" className="absolute inset-0 w-full h-full object-cover transition-all" />
                ) : (
                  <div className="absolute inset-0 panel-fallback"></div>
                )}
                
                {/* Title Overlay */}
                <div className="relative z-20 bg-red-600/90 p-1 border-b-2 border-black text-center backdrop-blur-sm">
                  <span className="font-bangers text-white text-sm uppercase leading-none block line-clamp-2">
                    {chapter.headline}
                  </span>
                </div>
                
                {/* Volume number */}
                <div className="relative z-20 bg-black text-white p-1 text-center font-bangers text-2xl">
                  {chapter.chapter_number}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
