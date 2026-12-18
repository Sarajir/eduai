import { firstLesson } from '../course/firstLesson'
import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Maximize2, Printer } from 'lucide-react'
import { TownBar } from '../town/Town'
import { useWords, art, type Words } from '../town/common'
import { route, unit, slidesFor } from '../course/units'
import { type Week } from '../town/catalog'
import { lesson, starts } from './lesson'

function originalDeck(w: Words) {
  const { ladder, motto, cases } = lesson(w)
  return [
    [
      w('Where am I stuck?', '我卡在哪里了？'),
      'fold',
      w(
        'I know how to fold my paper in half. Which way does this corner go?',
        '我会把纸对折。可是这个角该往哪里折呢？',
      ),
      w('Point to the part that feels tricky.', '指一指，哪一步让你拿不准？'),
    ],
    [
      w('What would you ask?', '你会怎么问？'),
      'fold',
      w('“Can you do it for me?”', '“可以替我折完吗？”'),
      w('“I lined up the corners. Can you show me the next fold?”', '“我把角对齐了。能示范下一折吗？”'),
      w('Which request tells your partner where to begin?', '听到哪一句，伙伴更知道从哪里帮起？'),
    ],
    [w('Pick the help you need', '需要什么，自己选'), 'menu', ...ladder.map(([a, b]) => a + ' ' + b)],
    [
      w('Secret Builder', '秘密建筑师'),
      'builders',
      w('One friend sees picture A. Keep it hidden!', '一人拿图 A，先别让搭档看见！'),
      w('One friend has four shapes. Listen and build.', '另一人拿四张图形卡，边听边摆。'),
      w('Ask for one clue. Then compare your pictures.', '要一条线索，再揭开图样对一对。'),
    ],
    [
      w('Trade places', '换你来当建筑师'),
      'swap',
      w('Use picture B. Before helping, ask your partner…', '换成图 B。帮忙之前，先问问搭档……'),
      w('“Would you like a hint, one step, or a little time?”', '“你想要提示、看一步，还是再想一想？”'),
    ],
    [
      w('Hand the task back', '让搭档接着试'),
      'diary',
      motto,
      w(
        'Say it, point to it or draw it. What did you try after the clue?',
        '说、指或者画出来。拿到提示之后，你又试了什么？',
      ),
    ],
    [
      w('Tonight in the woods', '今晚去探险'),
      'pip',
      w(
        'Help Pip reach the star. You can try alone, ask for a clue or watch one move.',
        '帮皮皮找到星星。你可以自己试、要提示，或看一步示范。',
      ),
      w(
        'Bring back one thing that helped. A story from class works too.',
        '明天说一件帮到你的事，也可以说课堂上的经历。',
      ),
    ],
    [
      w('Help detectives', '求助小侦探'),
      'mail',
      ...cases.map((row) => row[1]),
      w('What could each friend ask for?', '每个朋友可以怎么开口？'),
    ],
    [
      w('How much help?', '帮到哪里刚刚好？'),
      'pattern',
      w('“Figure it out.”', '“你自己想。”'),
      w('“I’ll draw the whole row.”', '“我来画完这一排。”'),
      w('“Look at the first two. What repeats?”', '“看看前两个，什么在重复？”'),
      w('Which reply lets you keep drawing?', '听到哪一句，你能接着画？'),
    ],
    [
      w('Pass it back', '轮到我自己试了'),
      'fireflies',
      w(
        'Did it help to see the whole pattern again or just the next step?',
        '再看一次图案，还是只提示下一步，哪个更帮得上忙？',
      ),
      w('Tell your partner when you want to take over.', '告诉搭档，什么时候你想接着自己做。'),
    ],
    [
      w('A mystery on the branch', '树枝上的谜题'),
      'puzzle',
      w(
        'Bird, star and leaf each have one spot. The star is in the middle.',
        '小鸟、星星和树叶各占一格。星星在中间。',
      ),
      w(
        'Can you find the exact order? What would you like to know?',
        '能确定唯一的顺序吗？你还想知道什么？',
      ),
    ],
    [
      w('One line to keep', '带走一句话'),
      'diary',
      w('What did you ask? What could you do next?', '你问了什么？后来你能自己做什么了？'),
      w(
        'Tell a partner, draw an example or keep your answer private.',
        '和同伴说一说，画一画，或留给自己。',
      ),
    ],
  ]
}

function Frame({
  n,
  reveal = false,
  week,
  deck,
}: {
  n: number
  reveal?: boolean
  week: Week
  deck: string[][]
}) {
  const w = useWords()
  const [title, pic, ...lines] = deck[n]
  const { names, safety, info } = unit(week, w)
  const day = starts.filter((start) => n >= start).length - 1
  return (
    <section className={'w5slide ' + (pic === 'menu' ? 'menuSlide' : '')}>
      {pic === 'menu' ? null : pic === 'pattern' || pic === 'puzzle' ? (
        <div className="w5mystery">
          {pic === 'pattern' ? '● ■ ● ■ ?' : reveal ? '🐦 ⭐ ?' : '? ⭐ ?'}
        </div>
      ) : (
        <img alt="" src={art(pic)} />
      )}
      <article>
        <strong>
          {w('WEEK ' + week, '第 ' + week + ' 周')} /{' '}
          {deck.length === 4 ? w('10 min', '10 分钟精简课') : names[day]} · {n + 1} / {deck.length}
        </strong>
        <h1>{title}</h1>
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {pic === 'menu' && <small>{safety}</small>}
        {info && reveal && n === 10 && <b>{info.challenge[2]}</b>}
        {pic === 'puzzle' && reveal && <b>{w('The bird is on the left.', '小鸟在星星左边。')}</b>}
      </article>
    </section>
  )
}

export function Slides({ week = 5 }: { week?: Week }) {
  const w = useWords()
  const { teacher, hub } = route(week)
  const [params, set] = useSearchParams()
  const brief = params.get('length') === '10'
  const { image, info, days, motto } = unit(week, w)
  const plan = firstLesson(week, w)
  const deck = brief
    ? [
        [days[0][0], image, plan.ask],
        [
          w('Try these words', '试着说一说'),
          'circle',
          motto,
          w('Point, speak or draw. Watching is fine too.', '可以指一指、说一说、画一画，也可以先看。'),
        ],
        [w('Try with a partner', '和搭档试一试'), 'together', plan.short],
        [
          w('One last question', '最后想一想'),
          'diary',
          plan.question,
          w('Share one idea or draw it.', '说出或画下你的一个想法。'),
        ],
      ]
    : (slidesFor(week, w) ?? originalDeck(w))
  const clue = info?.challenge[2] ?? w('The bird is on the left.', '小鸟在星星左边。')
  const n = Math.max(
    0,
    deck.findIndex((_, i) => String(i + 1) === params.get('slide')),
  )
  const returnTo = hub + '/kit?page=1&length=10'
  const [reveal, toggle] = useState(false)
  const change = (to: number) => {
    if (to >= 0 && to < deck.length) {
      set({ slide: String(to + 1), ...(brief ? { length: '10' } : {}) }, { replace: true })
      toggle(false)
    }
  }
  useEffect(() => {
    const move = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement) return
      if (e.key === 'ArrowLeft') change(n - 1)
      if (e.key === 'ArrowRight') change(n + 1)
    }
    window.addEventListener('keydown', move)
    return () => window.removeEventListener('keydown', move)
  })
  const day = starts.filter((v) => v <= n).length - 1
  return (
    <main className="town week5 w5slides">
      <TownBar
        back={brief ? returnTo : teacher + '&day=' + day}
        label={w('Lessons', '备课')}
        read={deck[n].filter((_, i) => i !== 1).join(' ') + (n === 10 && reveal ? ' ' + clue : '')}
      >
        <button
          className="bubble"
          aria-label={w('Print slides', '打印课件')}
          onClick={() => window.print()}
        >
          <Printer />
        </button>
        {document.fullscreenEnabled && (
          <button
            className="bubble"
            aria-label={w('Toggle fullscreen', '切换全屏')}
            onClick={() =>
              document.fullscreenElement
                ? document.exitFullscreen()
                : document.documentElement.requestFullscreen()
            }
          >
            <Maximize2 />
          </button>
        )}
      </TownBar>
      <div className="w5viewer no-print">
        <Frame week={week} deck={deck} n={n} reveal={reveal} />
        <nav>
          <button
            className="bubble"
            disabled={!n}
            onClick={() => change(n - 1)}
            aria-label={w('Previous', '上一张')}
          >
            <ChevronLeft />
          </button>
          <select
            value={n}
            aria-label={w('Choose slide', '选择课件页')}
            onChange={(e) => change(+e.target.value)}
          >
            {deck.map(([t], i) => (
              <option key={i} value={i}>
                {i + 1} · {t}
              </option>
            ))}
          </select>
          {n === 10 && (
            <button className="bubble" onClick={() => toggle(!reveal)}>
              {reveal ? w('Hide', '隐藏') : w('Reveal', '给线索')}
            </button>
          )}
          {n === deck.length - 1 ? (
            <Link to={brief ? returnTo : teacher + '&day=4'} className="bubble">
              {w('Finish', '结束')}
            </Link>
          ) : (
            <button className="bubble" onClick={() => change(n + 1)} aria-label={w('Next', '下一张')}>
              <ChevronRight />
            </button>
          )}
        </nav>
      </div>
      <div className="w5printslides">
        {deck.map((_, i) => (
          <Frame week={week} deck={deck} key={i} n={i} />
        ))}
      </div>
    </main>
  )
}
