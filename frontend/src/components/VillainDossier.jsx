export default function VillainDossier({ profile, chapters }) {
  if (!profile) return null

  return (
    <div className="h-full flex flex-col text-white">
      <div className="mb-8">
        <h2 className="font-bangers text-5xl tracking-widest text-red-600 drop-shadow-[2px_2px_0px_white] uppercase">
          {profile.villain_name}
        </h2>
        <div className="mt-4 flex items-center justify-between border-b-2 border-gray-600 pb-2">
          <span className="font-manga text-sm text-gray-400 uppercase tracking-widest">Power Level</span>
          <span className="font-bangers text-3xl text-white">{profile.power_level}</span>
        </div>
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto pr-4 hide-scrollbar">
        <div className="bg-gray-900 border border-gray-700 p-4 relative">
          <div className="absolute -top-3 left-4 bg-black px-2 font-bangers text-sm text-red-500 tracking-wider">Origin</div>
          <p className="font-manga text-sm text-gray-300 italic">"{profile.origin_incident}"</p>
        </div>

        <div>
          <h3 className="font-bangers text-xl text-gray-400 mb-2 border-b border-gray-700 pb-1">Powers Unlocked</h3>
          <ul className="space-y-2">
            {profile.powers && profile.powers.map((power, idx) => (
              <li key={idx} className="bg-gray-800 border-l-4 border-red-600 px-3 py-2 font-manga text-sm shadow-[2px_2px_0px_black]">
                {power}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-bangers text-xl text-red-400 mb-1">Weakness</h3>
            <p className="font-manga text-xs text-gray-300 bg-black/50 p-2">{profile.weakness}</p>
          </div>
          <div>
            <h3 className="font-bangers text-xl text-gray-400 mb-1">Nemesis</h3>
            <p className="font-manga text-xs text-gray-300 bg-black/50 p-2">{profile.nemesis}</p>
          </div>
        </div>

        <div>
          <h3 className="font-bangers text-2xl text-red-500 mb-2 border-b border-gray-700 pb-1">Master Plan</h3>
          <div className="bg-gray-900 border-2 border-gray-600 p-4 font-manga text-sm leading-relaxed relative">
            <span className="absolute top-2 left-2 w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
            <p className="pl-4">{profile.evil_plan}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
