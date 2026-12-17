import { usePractised } from '../course/days'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Eye, RotateCcw, Turtle, Lightbulb, HandHeart, Footprints, Star } from 'lucide-react'
import { TownBar } from '../town/Town'
import { art, useWords } from '../town/common'
import { Advance } from '../town/Controls'
import { hub, paths } from './lesson'

function sequence(length: number) {
  const a: number[] = []
  for (let i = 0; i < length; i++) {
    const choices = [0, 1, 2, 3].filter((n) => n !== a.at(-1))
    a.push(choices[Math.floor(Math.random() * choices.length)])
  }
  return a
}
type Mode = 'ready' | 'watch' | 'play' | 'done' | 'reflect'
export function Fireflies() {
  const w = useWords()
  const [pattern, change] = useState(() => sequence(3))
  const [mode, setMode] = useState<Mode>('ready')
  usePractised(5, 3, mode === 'reflect')
  const [index, go] = useState(0)
  const [flash, tick] = useState(0)
  const [speed, pace] = useState(850)
  const [help, ask] = useState('')
  const [answer, choose] = useState(-1)
  const watching = mode === 'watch'
  const current = pattern[index]
  const lit = watching ? pattern[flash] : help === 'hint' ? current : -1
  const round = pattern.length - 2
  useEffect(() => {
    if (!watching) return
    const id = window.setTimeout(() => {
      if (flash + 1 === pattern.length) {
        setMode('play')
        tick(0)
      } else tick(flash + 1)
    }, speed)
    return () => window.clearTimeout(id)
  }, [watching, flash, speed, pattern])
  function play(slow = false) {
    pace(slow ? 1600 : 850)
    tick(0)
    ask('')
    setMode('watch')
  }
  function hit(i: number, demo = false) {
    if (mode !== 'play') return
    if (i !== current) {
      ask('oops')
      return
    }
    ask(demo ? 'demo' : 'good')
    go(index + 1)
    if (index + 1 === pattern.length) setMode('done')
  }
  function start(n: number) {
    change(sequence(n))
    go(0)
    ask('')
    choose(-1)
    setMode('ready')
  }
  const nums = ['1', '2', '3', '4']
  const replies: Record<string, string> = {
    oops: w(
      'Try the same spot in the sequence again. The lights you found are safe.',
      '这一朵还没轮到。前面的都保留，再试一次。',
    ),
    hint: w(
      'Look for flower ' + (current + 1) + '. Tap it, then try the next one.',
      '找找 ' + (current + 1) + ' 号花。点一下，再试下一朵。',
    ),
    demo: w('I played one step. You can take over now.', '我示范了一步，接下来换你。'),
    good: w('That’s it! Which flower was next?', '找到了！接下来是哪一朵？'),
    adult: w(
      'Ask a partner, “Can you say the next number and let me try?”',
      '问问搭档：“你能只告诉我下一个数字，让我试试吗？”',
    ),
  }
  const insights = [
    w(
      'Can you describe the pattern so a friend could try it?',
      '你能把规律说给朋友听，让他也试一次吗？',
    ),
    w(
      'Try asking, “Could you show me again, a little slower?”',
      '试试这样说：“能再给我慢慢演示一遍吗？”',
    ),
    w('Try asking, “Could you give me just the next step?”', '试试这样说：“可以只提示下一步吗？”'),
    w('Take your time. Which flower was the hardest to remember?', '慢慢想，哪一朵花最难记住呢？'),
  ]
  const title =
    mode === 'ready'
      ? w('Firefly Rescue', '萤火虫救援')
      : watching
        ? w('Watch the lights', '看花朵亮起来')
        : mode === 'play'
          ? w('Your turn!', '轮到你啦！')
          : mode === 'done'
            ? w('You lit the path!', '小路亮起来啦！')
            : w('What helped you?', '什么帮到了你？')
  const intro =
    mode === 'ready'
      ? w(
          'Help Pip guide the fireflies home. Watch ' +
            pattern.length +
            ' lights, then tap the flowers in the same order.',
          '帮皮皮送萤火虫回家。看清 ' + pattern.length + ' 次亮光，再按顺序点花朵。',
        )
      : watching
        ? w('Watch to the end. You can replay more slowly.', '先看完一轮。也可以放慢速度再看。')
        : mode === 'done'
          ? (insights[answer] ??
            w(
              'What did you remember on your own? What would you ask for next time?',
              '哪一步是你自己记住的？下次你会想要什么帮助？',
            ))
          : mode === 'reflect'
            ? w(
                'You can play again, or bring an idea back to class.',
                '可以再玩一次，也可以把自己的好办法带回课堂。',
              )
            : replies[help] ||
              w(
                'Tap the flowers in order. Choose any help you want.',
                '按顺序点花朵。需要哪种帮助，自己选。',
              )
  const helps = [
    w('Replay', '再看一次'),
    w('Slow down', '慢放'),
    w('One clue', '一条线索'),
    w('Show one', '示范一步'),
    w('Ask a partner', '请搭档帮忙'),
  ]
  const icons = [Eye, Turtle, Lightbulb, Footprints, HandHeart]
  return (
    <main
      className="town week5 w5night"
      style={{ backgroundImage: 'linear-gradient(#10254b99,#0c184bba),url(' + art('fireflies') + ')' }}
    >
      <TownBar back={hub} label={w('Week 5', '本周')} read={title + ' ' + intro}>
        <button className="bubble" aria-label={w('Restart', '重玩')} onClick={() => start(3)}>
          <RotateCcw />
        </button>
      </TownBar>
      <div className="studio">
        <div className="chapter">
          <span>
            {w('Firefly Rescue', '萤火虫救援')} · {round} / 3
          </span>
          <div className="beads">
            {[1, 2, 3].map((n) => (
              <Star
                size={22}
                key={n}
                fill={
                  n < round || (n === round && (mode === 'done' || mode === 'reflect'))
                    ? '#ffc950'
                    : 'transparent'
                }
              />
            ))}
          </div>
        </div>
        <section className="spread">
          <div className="artboard">
            <img src={art('fireflies')} alt="" />
            <div className="w5garden">
              {nums.map((n, i) => (
                <button
                  key={n}
                  aria-label={w('Flower ', '花朵 ') + n}
                  disabled={mode !== 'play'}
                  data-glow={lit === i}
                  onClick={() => hit(i)}
                >
                  <img src={art('flower')} alt="" />
                  <strong>{n}</strong>
                </button>
              ))}
            </div>
            <div className="w5dots" aria-live="polite">
              {pattern.map((n, i) => (
                <b key={i} data-on={watching ? i === flash : i < index}>
                  {watching ? (i === flash ? n + 1 : '·') : i < index ? n + 1 : '?'}
                </b>
              ))}
            </div>
          </div>
          <div className="turn">
            <div className="eyebrow">
              <img className="narrator" alt="" src={art('fox')} />
              {w('Week 5 · Lesson 3 · Moonlit meadow', '第 5 周 · 第 3 课 · 月光花园')}
            </div>
            <h1>{title}</h1>
            <p role="status">{intro}</p>
            <div className="turn-actions">
              {mode === 'ready' && (
                <>
                  <Advance label={w('Watch the lights', '开始看灯光')} onClick={() => play()} />
                  <button className="choice" onClick={() => play(true)}>
                    <Turtle />
                    {w('Start slowly', '我想慢一点开始')}
                  </button>
                </>
              )}
              {watching && (
                <button className="choice" onClick={() => setMode('play')}>
                  {w('Let me try now', '现在我想自己试')}
                </button>
              )}
              {mode === 'play' && (
                <div className="w5options">
                  {helps.map((h, i) => {
                    const Icon = icons[i]
                    return (
                      <button
                        key={i}
                        className="choice"
                        onClick={() =>
                          [
                            () => play(),
                            () => play(true),
                            () => ask('hint'),
                            () => hit(current, true),
                            () => ask('adult'),
                          ][i]()
                        }
                      >
                        <Icon />
                        {h}
                      </button>
                    )
                  })}
                </div>
              )}
              {mode === 'done' && (
                <>
                  {[
                    w('I found a pattern', '我自己找到了规律'),
                    w('I liked a slower replay', '我喜欢慢慢看'),
                    w('One step helped me', '有人提示一步就够了'),
                    w('I’m still figuring it out', '我还在想'),
                  ].map((t, i) => (
                    <button
                      key={i}
                      aria-pressed={answer === i}
                      className="choice"
                      onClick={() => choose(i)}
                    >
                      {t}
                    </button>
                  ))}
                  {round < 3 && answer >= 0 && (
                    <button className="choice" onClick={() => setMode('reflect')}>
                      {w('That’s enough for today', '今天练到这里')}
                    </button>
                  )}
                  <Advance
                    disabled={answer < 0}
                    label={
                      round < 3
                        ? w('Try a longer trail', '试一条更长的小路')
                        : w('See the stars', '去看星星')
                    }
                    onClick={() => (round < 3 ? start(pattern.length + 1) : setMode('reflect'))}
                  />
                </>
              )}
              {mode === 'reflect' && (
                <>
                  <Link className="primary" to={paths[2]}>
                    {w('Lesson 4 · At home', '第 4 课 · 生活练习')}
                  </Link>
                  <Link className="choice" to={paths[3]}>
                    {w('Lesson 5 · A new challenge', '第 5 课 · 新情境挑战')}
                  </Link>
                  <button className="minor" onClick={() => start(3)}>
                    {w('New lights', '再来一组')}
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
