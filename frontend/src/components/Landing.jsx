import { useState } from 'react'

export default function Landing({ onSubmit }) {
  const ART_STYLES = [
    { value: '1990s western superhero comic book art. EXTREMELY COLORFUL, bright primary colors (vivid red, bright blue, bold yellow), dynamic action poses, dramatic comic lighting, halftone dots, thick black inking, amazing spider-man aesthetic.', label: 'Amazing Spider-Man (1990s)' },
    { value: 'Dark seinen manga aesthetic. Pure black and white, NO COLOR, gritty ink textures. Heavy dramatic shadows, intense atmospheric cross-hatching, grim and somber tone, highly detailed mangaka linework.', label: 'Dark Seinen Manga' },
    { value: 'High-octane modern shonen anime style. High saturation, intense speed lines, exaggerated dynamic poses, glowing energy effects, neon lighting, cel-shaded coloring, explosive action.', label: 'Dynamic Action Shonen' },
    { value: 'Gothic Josei fine-line manga style. Elegant and delicate brush strokes, watercolor-like washes. Very muted, desaturated melancholic color palette. Highly detailed hair and emotive eyes, soft and dramatic lighting.', label: 'Gothic Josei' },
    { value: 'Cinematic 3D render supervillain concept art. Unreal Engine 5 style, hyper-realistic textures. Moody dramatic studio lighting, dark and intense atmosphere, volumetric fog, highly detailed epic cinematic composition.', label: 'Cinematic Concept Art' }
  ]
  const [incident, setIncident] = useState('')
  const [style, setStyle] = useState(ART_STYLES[0].value)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (incident.trim()) {
      onSubmit(incident, style)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      <div className="absolute inset-0 speed-lines pointer-events-none opacity-20"></div>
      
      <div className="z-10 bg-black/80 p-8 border-4 border-white shadow-[8px_8px_0px_white]">
        <h1 className="font-bangers text-6xl md:text-8xl mb-4 uppercase tracking-wider text-red-600 drop-shadow-[4px_4px_0_white]">
          Villain Origin
        </h1>
        <h2 className="font-manga text-2xl md:text-3xl mb-8 italic">
          Something happened to you.
        </h2>
        <p className="font-manga text-gray-400 mb-12 max-w-xl mx-auto">
          It wasn't your fault. But it will be everyone else's problem. Describe the mundane inconvenience that broke you.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-xl mx-auto">
          <input
            type="text"
            value={incident}
            onChange={(e) => setIncident(e.target.value)}
            placeholder="e.g., The barista spelled my name wrong again..."
            className="w-full text-center p-4 text-xl bg-gray-900 border-2 border-gray-700 text-white placeholder-gray-600 focus:outline-none focus:border-red-500 font-manga transition-colors"
            autoFocus
          />
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <label className="font-manga text-gray-400 text-sm whitespace-nowrap">Art Style:</label>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full sm:w-auto bg-gray-900 border-2 border-gray-700 text-white font-manga px-4 py-3 focus:outline-none focus:border-red-500 shadow-inner group-hover:bg-gray-800 transition-colors"
            >
              {ART_STYLES.map(opt => (
                <option key={opt.label} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="font-bangers text-3xl uppercase bg-red-600 text-white px-8 py-4 border-4 border-white hover:bg-red-700 hover:translate-x-1 hover:translate-y-1 transition-transform shadow-[6px_6px_0px_white] hover:shadow-[2px_2px_0px_white]"
          >
            Awaken
          </button>
        </form>
      </div>
    </div>
  )
}
