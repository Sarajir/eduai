import { usePractised } from '../course/days'
import { useState, useEffect, useRef, type ReactNode } from 'react'
import { ArrowLeft, Heart, Map, MessageCircle, RotateCcw, Sparkles, X } from 'lucide-react'
import { Link, useParams, Navigate, useSearchParams } from 'react-router-dom'
import { art, useWords, title, weekName, type Week } from './common'
import { TownBar } from './Town'
import { Advance } from './Controls'
import { Bakery } from './Bakery'
import { Trail } from './Trail'

import { chapters, validWeek } from './catalog'
import { Concert, Kites, Post } from './Village'
import { Regatta } from './Regatta'
import { Puppets, Festival } from './Festival'
const books = {
  1: Bakery,
  2: Concert,
  3: Kites,
  4: Post,
  5: Trail,
  6: Regatta,
  7: Puppets,
  8: Festival,
}

type Scene = {
  picture: string
  heading: string
  text: string
  discuss: string
  controls: ReactNode
  overlay?: ReactNode
  custom?: ReactNode
  speak?: string
}
export type SceneProps = {
  previous: () => void
  paused: boolean
  step: number
  next: () => void
  show: (s: Scene) => ReactNode
}

export function Story({ project = false }: { project?: boolean }) {
  const week = validWeek(useParams().week)
  if (!week) return <Navigate to="/" replace />
  return <Player key={String(week) + String(project)} week={week} project={project} />
}
function Player({ week, project }: { week: Week; project: boolean }) {
  const w = useWords()
  const [step, set] = useState(0)
  const [round, restart] = useState(0)
  const [talk, discuss] = useState(false)
  const book = chapters[week]
  const count = book.count
  const ended = step === count
  usePractised(week, 1, !project && ended)
  const question = useRef<HTMLHeadingElement>(null)
  const [params] = useSearchParams()
  const back = project
    ? '/teacher?week=' + week + (params.get('hint') === 'early' ? '&hint=early' : '')
    : '/week/' + week + (params.get('hint') === 'early' ? '?hint=early' : '')
  useEffect(() => {
    if (step) question.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [step, round])
  function reset() {
    restart((r) => r + 1)
    set(0)
    discuss(false)
  }
  function show(s: Scene) {
    const voice = talk ? s.discuss : [s.heading, s.text, s.speak].filter(Boolean).join(' ')
    return (
      <main className={'town inside week' + week + (project ? ' projecting' : '')}>
        <TownBar
          back={back}
          label={project ? w('Teachers', '教师端') : w('Week ' + week, '本周')}
          read={voice}
        >
          {project && !ended && (
            <button className="bubble" aria-pressed={talk} onClick={() => discuss(!talk)}>
              <MessageCircle />
              {w('Discuss', '讨论')}
            </button>
          )}
          <button
            className="bubble"
            aria-label={w('Restart', '重玩')}
            title={w('Restart', '重玩')}
            onClick={reset}
          >
            <RotateCcw />
          </button>
        </TownBar>
        <div className="studio">
          <div className="chapter">
            <span>
              {weekName(week, w)} · {!project && w('Lesson 1 · ', '第 1 课 · ')}
              {title(week, w)}
            </span>
            {project && <strong>{w('Classroom', '课堂投屏')}</strong>}
            <div className="beads">
              {Array.from({ length: count }, (_, i) => (
                <i key={i} className={step >= i ? 'lit' : ''} />
              ))}
            </div>
          </div>
          <div className="spread">
            <div className="artboard" inert={talk}>
              {s.custom ?? (
                <>
                  <img src={art(s.picture)} alt="" key={s.picture} />
                  {s.overlay}
                </>
              )}
            </div>
            <section className="turn" key={step} aria-live="polite" inert={talk}>
              <div className="eyebrow">
                <img className="narrator" src={art(book.host)} alt="" />
                {ended ? (
                  <>
                    <Sparkles />
                    {w('Story complete', '故事完成')}
                  </>
                ) : (
                  w(
                    'Part ' + (step + 1) + ' of ' + count,
                    '第 ' + (step + 1) + ' 幕，共 ' + count + ' 幕',
                  )
                )}
              </div>
              <h1 ref={question} tabIndex={-1}>
                {s.heading}
              </h1>
              <p>{s.text}</p>
              <div className="turn-actions">{s.controls}</div>
              {step > 0 && !ended && (
                <button className="minor" onClick={() => set(step - 1)}>
                  <ArrowLeft size={18} />
                  {w('Go back', '上一步')}
                </button>
              )}
            </section>
            {talk && (
              <section
                className="discuss"
                role="dialog"
                aria-label={w('Pause and discuss', '停下来讨论')}
              >
                <button
                  className="bubble close-talk"
                  aria-label={w('Close', '关闭')}
                  onClick={() => discuss(false)}
                >
                  <X />
                </button>
                <MessageCircle size={40} />
                <h2>{w('Let’s talk', '一起聊一聊')}</h2>
                <p>{s.discuss}</p>
                <Advance onClick={() => discuss(false)} label={w('Back to the story', '继续故事')} />
              </section>
            )}
          </div>
        </div>
      </main>
    )
  }
  if (ended)
    return show({
      picture: book.last,
      heading: w(...book.finish),
      text: w(...book.takeaway),
      discuss: '',
      controls: (
        <>
          {project ? (
            <Link to={'/log?week=' + week} className="primary">
              {w('Record observations', '记录课堂观察')}
            </Link>
          ) : (
            <>
              <Link
                to={
                  '/week/' +
                  week +
                  '/practice' +
                  (week === 5 && params.get('hint') === 'early' ? '?hint=early' : '')
                }
                className="primary"
              >
                {w('Lesson 2 · Try it', '第 2 课 · 试一试')}
              </Link>
              <Link to={'/family/' + week} className="choice">
                <Heart />
                {w('Try it with family', '和家人一起练习')}
              </Link>
            </>
          )}
          {!project && (
            <Link className="choice" to={week === 5 ? '/week/5/fireflies' : '/week/' + week + '/game'}>
              {week !== 5
                ? w('Try the new game', '去玩本周新游戏')
                : w('Next adventure · Firefly Rescue', '下一次冒险 · 萤火虫救援')}
            </Link>
          )}
          <Link to={back} className="choice">
            <Map />
            {project ? w('Teachers', '教师端') : w('Back to activities', '回到本周')}
          </Link>
          <button className="minor" onClick={reset}>
            <RotateCcw size={18} />
            {w('Play again', '再玩一次')}
          </button>
        </>
      ),
    })
  const Book = books[week]
  return (
    <Book
      previous={() => set(step - 1)}
      paused={talk}
      key={round}
      step={step}
      next={() => set(step + 1)}
      show={show}
    />
  )
}
