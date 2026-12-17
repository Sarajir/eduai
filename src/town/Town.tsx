import { weeks, chapters } from './catalog'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, GraduationCap, Heart, Languages, Volume2, VolumeX } from 'lucide-react'
import { useI18n } from '../i18n/context'
import { art, useWords, title, weekName } from './common'
import './town.css'
import './chapters.css'

function ReadAloud({ text }: { text: string }) {
  const { lang } = useI18n()
  const w = useWords()
  const [state, set] = useState<'silent' | 'talk' | 'error'>('silent')
  useEffect(() => () => window.speechSynthesis?.cancel(), [text, lang])
  function read() {
    if (!window.speechSynthesis) return set('error')
    window.speechSynthesis.cancel()
    if (state === 'talk') return set('silent')
    const msg = new SpeechSynthesisUtterance(text)
    msg.lang = lang === 'zh' ? 'zh-CN' : 'en-US'
    msg.rate = 0.9
    msg.onend = () => set('silent')
    msg.onerror = (e) => set(['interrupted', 'canceled'].includes(e.error) ? 'silent' : 'error')
    set('talk')
    window.speechSynthesis.speak(msg)
  }
  const label = state === 'talk' ? w('Stop reading', '停止朗读') : w('Read aloud', '朗读')
  return (
    <span className="voice">
      <button
        className="bubble"
        title={label}
        aria-label={label}
        aria-pressed={state === 'talk'}
        onClick={read}
      >
        {state === 'talk' ? <VolumeX /> : <Volume2 />}
      </button>
      {state === 'error' && (
        <small role="status">{w('Voice unavailable on this device.', '此设备暂时无法朗读')}</small>
      )}
    </span>
  )
}

export function TownBar({
  back,
  children,
  read,
  label,
}: {
  back?: string
  children?: ReactNode
  read?: string
  label?: string
}) {
  const w = useWords()
  const { lang, setLang } = useI18n()
  return (
    <header className="townbar no-print">
      {back ? (
        <Link to={back} className="bubble">
          <ArrowLeft />
          {label || w('Town', '小镇')}
        </Link>
      ) : (
        <Link to="/" className="townlogo">
          <svg viewBox="0 0 60 48" width="56" height="46" aria-hidden>
            <circle cx="30" cy="21" r="17" fill="#ffbf40" stroke="#fff9df" strokeWidth="4" />
            <path
              d="M4 37V22Q30 4 56 22V37H45C42 17 18 17 15 37Z"
              fill="#e76a4b"
              stroke="#fffbed"
              strokeWidth="5"
              strokeLinejoin="round"
              paintOrder="stroke"
            />
            <path
              d="M4 37V22Q30 4 56 22V37H45C42 17 18 17 15 37Z"
              stroke="#943d28"
              fill="none"
              strokeWidth="2"
            />
            <path
              d="M4 40 Q10 36 17 40T30 40T43 40T56 40"
              fill="none"
              stroke="white"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M4 40 Q10 36 17 40T30 40T43 40T56 40"
              fill="none"
              stroke="#218fa6"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </svg>
          <span>
            Same-Week
            <br />
            Bridge
          </span>
        </Link>
      )}
      <div className="townlinks">
        {children}
        {read && <ReadAloud text={read} key={lang + read} />}
        <button
          className="bubble language"
          onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
          aria-label={w('切换到中文', 'Switch to English')}
        >
          <Languages />
          {w('中文', 'EN')}
        </button>
      </div>
    </header>
  )
}
function Shine() {
  return (
    <svg viewBox="0 0 56 60" aria-hidden>
      <path
        d="M19 13Q22 29 33 31Q21 35 19 50Q16 35 4 31Q16 29 19 13M42 3L45 12L52 15L45 18L42 27L39 18L32 15L39 12Z"
        strokeLinejoin="round"
        stroke="#fff9db"
        fill="#ffc036"
        strokeWidth="4"
      />
    </svg>
  )
}
export function Town() {
  const w = useWords()
  const prompt = w('Choose a week · Five lessons each', '选一周开始吧，每周都有五节课！')
  return (
    <main className="town world">
      <TownBar read={[prompt, ...weeks.map((i) => title(i, w))].join(w('. ', '。'))}>
        <Link className="bubble" to="/family">
          <Heart />
          {w('Families', '家长')}
        </Link>
        <Link className="bubble" to="/teacher">
          <GraduationCap />
          {w('Teachers', '老师')}
        </Link>
      </TownBar>
      <div className="skytitle">
        <h1>
          <Shine />
          {w('Bridge Town', '小桥镇')}
          <Shine />
        </h1>
        <p>{prompt}</p>
      </div>
      <nav className="shelf" aria-label={prompt}>
        {weeks.map((week) => (
          <Link
            key={week}
            to={'/week/' + week}
            className={'booklink week' + week}
          >
            <img src={art(chapters[week].image)} alt="" />
            <small>{weekName(week, w)}</small>
            <span>{title(week, w)}</span>
          </Link>
        ))}
      </nav>
    </main>
  )
}
