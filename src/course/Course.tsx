import { Practice, Solo } from './Practice'
import { usePractised } from './days'
import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { validWeek, type Week } from '../town/catalog'
import { art, useWords, weekName } from '../town/common'
import { TownBar } from '../town/Town'
import { WeekHub, HomePractice, Reflection } from '../week5/Activities'
import { Fireflies } from '../week5/Fireflies'
import { Kit } from '../week5/Kit'
import { Slides } from '../week5/Slides'
import { unit, route } from './units'
import { Game } from './Games'
import { Advance } from '../town/Controls'

export function Course() {
  const { id, activity } = useParams()
  const week = validWeek(id)
  if (!week) return <Navigate to="/" replace />
  const screens: Record<string, React.ReactNode> = {
    practice: <Practice week={week} />,
    solo: <Solo week={week} />,
    start: <WeekHub week={week} />,
    slides: <Slides week={week} />,
    kit: <Kit week={week} />,
    card: <Reflection week={week} />,
    home: week === 5 ? <HomePractice /> : <AtHome week={week} />,
    game: week === 5 ? <Fireflies /> : <Game week={week} />,
    ...(week === 5 ? { fireflies: <Fireflies /> } : {}),
  }
  return (
    <div key={week}>{screens[activity ?? 'start'] ?? <Navigate to={'/week/' + week} replace />}</div>
  )
}
function AtHome({ week }: { week: Week }) {
  const w = useWords(),
    { hub, paths } = route(week)
  const [pick, choose] = useState(0),
    [stage, step] = useState(0)
  const { info } = unit(week, w)
  usePractised(week, 4, stage === 3)
  if (!info) return null
  const { items, family, banner, hook, care, image } = info
  const line =
    stage === 0
      ? w('Choose one for today. No need to share personal stories.', '选一个开始，不用说自己的私事。')
      : family[stage - 1]
  const headings = [
    banner[3],
    items[pick],
    w('Try it together', '两个人一起试'),
    w('Take it back', '带回课堂'),
  ]
  return (
    <main className="town inside week5">
      <TownBar
        back={hub}
        label={weekName(week, w)}
        read={headings[stage] + ' ' + line + ' ' + (stage === 0 ? items.join(' · ') : hook[3])}
      />
      <div className="studio">
        <section className="spread">
          <div className="artboard">
            <img src={art(['sofa', image, 'circle', 'diary'][stage])} alt="" />
            {stage > 0 && <div className="quote">{hook[3]}</div>}
          </div>
          <div className="turn">
            <div className="eyebrow">
              {w('Lesson 4 · 3 min', '第 4 课 · 生活练习 · 3 分钟')} {stage + 1}/4
            </div>
            <h1>{headings[stage]}</h1>
            <p role="status">{line}</p>
            <div className="turn-actions">
              {!stage ? (
                items.map((s, i) => (
                  <button
                    className="choice"
                    key={s}
                    aria-pressed={i === pick}
                    onClick={() => choose(i)}
                  >
                    {s}
                  </button>
                ))
              ) : (
                <p>{stage === 3 ? care[0] : w('Your choice · ', '今天选了 · ') + items[pick]}</p>
              )}
              {stage < 3 ? (
                <Advance
                  label={
                    [
                      w('Start', '一起开始'),
                      w('Try the next step', '试试下一步'),
                      w('Talk together', '聊一聊'),
                    ][stage]
                  }
                  onClick={() => step(stage + 1)}
                />
              ) : (
                <Link className="primary" to={paths[3]}>
                  {w('Lesson 5 · A new challenge', '第 5 课 · 新情境挑战')} →
                </Link>
              )}
              {stage === 0 && (
                <Link className="choice" to={hub + '/solo'}>
                  {w('Play on my own', '我自己练')}
                </Link>
              )}
              {stage > 0 && (
                <button className="minor" onClick={() => step(stage - 1)}>
                  {w('Back', '上一步')}
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
