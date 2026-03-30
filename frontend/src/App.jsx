import { useState, useEffect } from 'react'
import axios from 'axios'
import Landing from './components/Landing'
import LoadingScreen from './components/LoadingScreen'
import MangaPage from './components/MangaPage'
import VillainDossier from './components/VillainDossier'
import ChapterShelf from './components/ChapterShelf'
import IncidentInput from './components/IncidentInput'

let sessionId = localStorage.getItem('villain_session_id')
if (!sessionId) {
  sessionId = crypto.randomUUID()
  localStorage.setItem('villain_session_id', sessionId)
}

function App() {
  const [profile, setProfile] = useState(null)
  const [chapters, setChapters] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingText, setLoadingText] = useState('')
  const [progressData, setProgressData] = useState(null)
  const [currentChapter, setCurrentChapter] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  
  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const { data } = await axios.get(`/api/profile/${sessionId}`)
      setProfile(data.villain_profile)
      setChapters(data.chapters)
      if (data.chapters.length > 0) {
        setCurrentChapter(data.chapters[data.chapters.length - 1])
      }
    } catch (e) {
      console.log('No profile yet')
    }
  }

  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(async () => {
        try {
          const { data } = await axios.get(`/api/progress/${sessionId}`)
          setProgressData(data)
          if (data.status === 'done') {
            setLoading(false)
            fetchProfile()
          }
        } catch (e) {
          // Poll failed or unknown
        }
      }, 2000)
    }
    return () => clearInterval(interval)
  }, [loading])

  const submitIncident = async (incident, style) => {
    if (chapters.length === 0) {
      setLoadingText("Awakening your dark side...")
    } else {
      setLoadingText("Formulating next move...")
    }
    setLoading(true)
    setProgressData({ current_panel: 0, total_panels: 5, status: 'text_generating' })

    try {
      const payload = {
        session_id: sessionId,
        incident
      }
      if (style) {
        payload.style = style
      }
      const { data } = await axios.post('/api/incident', payload)
      setProfile(data.villain_profile)
      setCurrentChapter(data.chapter)
      
      // Add a skeletal chapter to chapters so it renders placeholders while generating
      setChapters(prev => [...prev.filter(c => c.id !== data.chapter.id), data.chapter])

      // We don't turn off loading here. We wait for progress polling to hit "done".
    } catch (e) {
      console.error(e)
      setLoading(false)
    }
  }

  const resetSession = async () => {
    await axios.delete(`/api/reset/${sessionId}`)
    localStorage.removeItem('villain_session_id')
    window.location.reload()
  }

  if (!profile && !loading) {
    return <Landing onSubmit={submitIncident} />
  }

  return (
    <div className="min-h-screen bg-ink text-paper pb-20">
      <div className="flex flex-col lg:flex-row h-full">
        {/* Dossier Sidebar Toggle Button */}
        {profile && (
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="fixed top-4 left-4 z-50 bg-black/80 text-white px-3 py-2 rounded-lg border border-gray-600 hover:bg-gray-800 hover:border-red-500 transition-colors backdrop-blur-sm shadow-[4px_4px_0_rgba(220,38,38,1)] flex items-center gap-2 font-bangers tracking-wider text-xl group"
          >
            <svg className="w-5 h-5 group-hover:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={sidebarOpen ? "M11 19l-7-7 7-7m8 14l-7-7 7-7" : "M4 6h16M4 12h16M4 18h16"}/>
            </svg>
            <span className="pt-1">{sidebarOpen ? 'Hide' : 'Dossier'}</span>
          </button>
        )}

        {/* Dossier Sidebar */}
        {profile && (
          <aside className={`transition-all duration-300 ease-in-out ${sidebarOpen ? 'w-full lg:w-80 border-b lg:border-r border-gray-700' : 'w-0 overflow-hidden border-none opacity-0'} bg-black/90 lg:bg-black/50 flex-shrink-0 relative z-40 fixed lg:static h-full`}>
            {sidebarOpen && (
              <div className="w-full lg:w-80 p-6 pt-20 h-full overflow-y-auto">
                <button onClick={resetSession} className="absolute top-4 right-4 text-xs font-bangers tracking-widest text-red-500 hover:text-red-400">RESTART ORIGIN</button>
                <VillainDossier profile={profile} chapters={chapters} />
              </div>
            )}
          </aside>
        )}

        {/* Main Content Area */}
        <main className="flex-1 lg:h-screen lg:overflow-y-auto relative bg-paper text-ink p-8">
          {loading && chapters.length === 0 && <LoadingScreen progress={progressData} text={loadingText} />}
          
          {(chapters.length > 0 || !loading) && currentChapter && (
            <div className="max-w-4xl mx-auto space-y-12 pb-32">
              <ChapterShelf chapters={chapters} onSelect={setCurrentChapter} activeId={currentChapter.id} />
              <MangaPage 
                chapter={currentChapter} 
                profile={profile} 
                options={currentChapter?.id === chapters[chapters.length - 1]?.id ? currentChapter?.next_options || [] : []}
                onSubmit={submitIncident}
                isLoading={loading}
              />
              
              {loading && chapters.length > 0 && (
                <div className="flex flex-col items-center justify-center p-8 border-4 border-black bg-white shadow-[8px_8px_0_#ef4444] mt-8 animate-pulse">
                   <div className="w-12 h-12 border-4 border-black border-t-red-600 rounded-full animate-spin"></div>
                   <p className="mt-4 font-bangers tracking-wider text-2xl text-black">{loadingText}</p>
                   {progressData && progressData.status !== 'text_generating' && (
                     <p className="font-manga text-lg font-bold mt-2">Drawing Panel {progressData.current_panel} / {progressData.total_panels}</p>
                   )}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
      
      {/* Footer Input */}
      {profile && !loading && (
        <IncidentInput 
          onSubmit={submitIncident} 
          powerLevel={profile.power_level} 
        />
      )}
    </div>
  )
}

export default App
