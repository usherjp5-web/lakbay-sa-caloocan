import { useEffect, useState } from 'react'
import './App.css'

type Scene = {
  title: string
  place: string
  text: string
  icon: string
  choices: { label: string; next: string; effect?: 'health' | 'energy' | 'items' }[]
}

const scenes: Record<string, Scene> = {
  start: {
    title: 'Ang Nawalang Mapa',
    place: 'EDSA–Caloocan',
    icon: 'sun',
    text: 'Dumating ka sa Caloocan na may bulsa ng mga alaala, ngunit wala kang mapa. May tinig na nagsasabing hanapin ang Tatlong Tala bago lumubog ang araw.',
    choices: [
      { label: 'Pasukin ang masikip na palengke', next: 'market', effect: 'energy' },
      { label: 'Magtanong sa istasyon ng tren', next: 'station', effect: 'items' },
    ],
  },
  market: {
    title: 'Palengke ng mga Bulong',
    place: 'Monumento',
    icon: 'market',
    text: 'Ang dami ng mga tindahan at magandang tsinelas. Isang mangangalakal ang nag-alok ng isang gintong tala kapalit ng isang magandang kwento.',
    choices: [
      { label: 'Ikwento ang iyong pinagmulan', next: 'marketWin', effect: 'energy' },
      { label: 'Hanapin ang tala sa ibang bukid', next: 'park', effect: 'health' },
    ],
  },
  station: {
    title: 'Huli sa Tren',
    place: 'Caloocan Station',
    icon: 'train',
    text: 'Papalayas na ang tren sa huling sakay. Nakita mo ang matandang sumasakay na may hawak na lumang mapa.',
    choices: [
      { label: 'Abangan ang susunod na tren', next: 'park', effect: 'health' },
      { label: 'Habulin ang matanda', next: 'stationWin', effect: 'energy' },
    ],
  },
  park: {
    title: 'Hardin sa Gabi',
    place: 'Caloocan Bagong Silang',
    icon: 'moon',
    text: 'Tahimik ang hardin. Sa ilalim ng narra, may isang bata na gumuguhit ng mga bituin sa lupa.',
    choices: [
      { label: 'Tulungan siyang tapusin ang guhit', next: 'final', effect: 'items' },
      { label: 'Magpahinga sa ilalim ng puno', next: 'rest', effect: 'health' },
    ],
  },
  rest: {
    title: 'Sandaling Kapahingahan',
    place: 'Sa ilalim ng Narra',
    icon: 'moon',
    text: 'Bumalik ang lakas mo. Sa pagdilat, nakita mong tumitingala ang bata sa isang nagniningning na tala.',
    choices: [
      { label: 'Puntahan ang nagniningning na tala', next: 'final', effect: 'health' },
    ],
  },
  marketWin: {
    title: 'Boses ng Palengke',
    place: 'Monumento',
    icon: 'star',
    text: 'Natutuwa ang mangangalakal sa kwento. Ibinigay niya ang unang tala at itinuro ang daan patungo sa hardin.',
    choices: [
      { label: 'Maglakad patungo sa hardin', next: 'park', effect: 'items' },
    ],
  },
  stationWin: {
    title: 'Mabilis na Pagtakas',
    place: 'Caloocan Station',
    icon: 'star',
    text: 'Nakuha mo ang lumang mapa mula sa matanda bago sumara ang pinto. May tatlong markang bituin dito.',
    choices: [
      { label: 'Sundan ang huling bituin', next: 'park', effect: 'items' },
    ],
  },
  final: {
    title: 'Ang Tatlong Tala',
    place: 'Caloocan',
    icon: 'sun',
    text: 'Nagtipun-tipon ang mga tala sa iyong palad. Hindi ito isang simpleng mapa—ito ang alaala ng bawat taong tumulong sa iyo.',
    choices: [
      { label: 'Magsimula muli', next: 'start' },
    ],
  },
}

function App() {
  const [sceneId, setSceneId] = useState(() => localStorage.getItem('lakbay-scene') || 'start')
  const [energy, setEnergy] = useState(() => Number(localStorage.getItem('lakbay-energy') || 3))
  const [items, setItems] = useState(() => Number(localStorage.getItem('lakbay-items') || 0))
  const scene = scenes[sceneId] || scenes.start

  useEffect(() => {
    localStorage.setItem('lakbay-scene', sceneId)
    localStorage.setItem('lakbay-energy', String(energy))
    localStorage.setItem('lakbay-items', String(items))
  }, [sceneId, energy, items])

  const choose = (choice: Scene['choices'][number]) => {
    if (choice.effect === 'energy') setEnergy((value) => Math.max(1, value - 1))
    if (choice.effect === 'health') setEnergy((value) => Math.min(3, value + 1))
    if (choice.effect === 'items') setItems((value) => value + 1)
    setSceneId(choice.next)
  }

  const reset = () => {
    setSceneId('start')
    setEnergy(3)
    setItems(0)
  }

  return (
    <main className="game-shell">
      <header className="topbar">
        <div>
          <span className="eyebrow">KWENTONG PAGLALAKBAY</span>
          <h1>LAKBAY SA CALOOCAN</h1>
        </div>
        <button className="reset-button" onClick={reset} aria-label="Magsimula muli">↻</button>
      </header>

      <section className="game-layout">
        <aside className="status-card">
          <div className="portrait" aria-hidden="true">
            <div className="sun-icon">{scene.icon === 'moon' ? '☾' : '★'}</div>
          </div>
          <div className="status-label">MANLALAKBAY</div>
          <div className="stats">
            <div><span>LAKAS</span><strong>{Array.from({ length: 3 }, (_, i) => i < energy ? '●' : '○').join(' ')}</strong></div>
            <div><span>TALA</span><strong>{items} / 3</strong></div>
          </div>
        </aside>

        <article className="story-card">
          <div className="place"><span>◆</span> {scene.place}</div>
          <h2>{scene.title}</h2>
          <p className="story-text">{scene.text}</p>
          <div className="choices">
            {scene.choices.map((choice) => (
              <button key={choice.label} onClick={() => choose(choice)}>
                <span>{choice.label}</span>
                <span aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </article>
      </section>
    </main>
  )
}

export default App
