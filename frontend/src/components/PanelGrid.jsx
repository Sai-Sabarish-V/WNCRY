export default function PanelGrid({ panels, images, captions, chapterId }) {
  // Use chapterId to predictably but pseudo-randomly pick a layout template
  const templateIndex = chapterId ? chapterId % 3 : 0
  
  // Define layout mapping based on template index
  // 0: Template A: [large top] [two medium bottom] [small bottom-right] (simulated as 4 panels)
  // 1: Template B: [two medium left column] [large right]
  // 2: Template C: [large left] [medium top-right] ...
  // We'll map 'large', 'medium', 'small' to Tailwind span classes
  
  const getPanelStyles = (panelSize, idx) => {
    let classes = 'border-[3px] border-black relative overflow-hidden bg-white shadow-manga '
    
    // Dynamic spanning to create a varied grid
    switch (panelSize?.toLowerCase()) {
      case 'large':
        classes += 'col-span-3 row-span-2 '
        break
      case 'medium':
        classes += 'col-span-2 row-span-1 md:col-span-1 '
        break
      case 'small':
        classes += 'col-span-1 row-span-1 '
        break
      default:
        classes += 'col-span-3 md:col-span-1 row-span-1 '
    }

    // Override with template magic to force it to look like manga layouts
    if (templateIndex === 0 && idx === 0) classes = classes.replace('col-span-3', 'col-span-3 h-64 md:h-80')
    if (templateIndex === 1 && (idx === 0 || idx === 1)) classes = classes.replace('col-span-3', 'col-span-1')
    
    return classes
  }

  // Ensure arrays
  const panelsSafe = panels || []
  const imgSafe = images || []
  const capSafe = captions || []

  return (
    <div className="manga-panel-container">
      {panelsSafe.map((panel, idx) => {
        const imgSrc = imgSafe[idx]
        const cap = capSafe[idx] || panel.caption

        return (
          <div key={idx} className={getPanelStyles(panel.panel_size, idx)} style={{ minHeight: '200px' }}>
            {imgSrc ? (
                 <img 
                 src={`data:image/png;base64,${imgSrc}`} 
                 alt={`Panel ${idx+1}`} 
                 className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
               />
            ) : (
                <div className="absolute inset-0 panel-fallback flex flex-col items-center justify-center p-4">
                  <span className="font-manga text-xs bg-white px-2 py-1 mb-2 border border-black">[Drawing...]</span>
                </div>
            )}
            
            {/* Caption or Speech Bubble */}
            {cap && (
              <div className="absolute bottom-2 left-2 right-2 md:bottom-4 md:left-4 md:right-auto md:max-w-[70%] bg-white/90 p-2 md:p-3 border-2 border-black shadow-[2px_2px_0px_#000] z-10 backdrop-blur-sm">
                <p className="font-manga text-sm md:text-base leading-snug italic text-black">
                  {cap}
                </p>
              </div>
            )}
            
            {/* Panel number indicator */}
            <div className="absolute top-1 right-2 bg-black text-white px-1 text-xs font-bangers z-20">
              {idx + 1}
            </div>
          </div>
        )
      })}
    </div>
  )
}
