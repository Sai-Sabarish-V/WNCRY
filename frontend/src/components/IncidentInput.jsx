import { useState } from 'react'

export default function IncidentInput({ onSubmit, powerLevel }) {
  const [incident, setIncident] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (incident.trim()) {
      onSubmit(incident)
      setIncident('')
    }
  }

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3 w-full max-w-3xl px-4 pointer-events-none">
      
      <form onSubmit={handleSubmit} className="w-full flex gap-3 items-center pointer-events-auto group">
        <div className="flex-1 relative">
          <input
            type="text"
            value={incident}
            onChange={(e) => setIncident(e.target.value)}
            placeholder="Or type what happened next..."
            className="w-full bg-black/80 backdrop-blur-md border-2 border-gray-600 text-white font-manga px-6 py-4 rounded-full shadow-xl focus:outline-none focus:border-red-500 placeholder-gray-400 transition-colors"
          />
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-red-500 font-bangers text-sm pointer-events-none hidden sm:block">
            Lv. {powerLevel}
          </div>
        </div>
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-500 text-white p-4 rounded-full shadow-xl transition-transform hover:scale-110 border-2 border-white flex items-center justify-center shrink-0"
          title="Add Chapter"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
        </button>
      </form>
    </div>
  )
}
