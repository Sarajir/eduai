import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  RotateCcw,
  Star,
  Drum,
  TrainFront,
  Check,
  Hand,
  Lamp,
  Ear,
  Sparkles,
  ArrowRight,
} from 'lucide-react'
import { TownBar } from '../town/Town'
import { art, useWords, weekName, type Week } from '../town/common'
import { route, unit } from './units'

type NewWeek = Exclude<Week, 5>
export function Game({ week }: { week: Week }) {
  const [run, restart] = useState(0)
  if (week === 5) return null
  const Screen = { 1: Mixer, 2: Beat, 3: Train, 4: Lights, 6: Toss, 7: Echo, 8: Sky }[week]
  return <Screen key={run} reset={() => restart(run + 1)} />
}
type Round = { reset: () => void }
function Stage({
  week,
  reset,
  prompt,
  board,
  children,
  feedback,
  done,
}: Round & {
  week: NewWeek
  prompt: string
  board: ReactNode
  children: ReactNode
  feedback: string
  done: boolean
}) {
  const w = useWords(),
    { hub, paths } = route(week)
  const { info } = unit(week, w)
  if (!info) return null
  return (
    <main
      className={'town week5 arcade a' + week}
      style={{ backgroundImage: 'linear-gradient(#153a4080,#14394c99),url(' + art(info.image) + ')' }}
    >
      <TownBar back={hub} label={weekName(week, w)} read={[info.banner[1], prompt, feedback].join(' ')}>
        <button className="bubble" aria-label={w('Restart', '重玩')} onClick={reset}>
          <RotateCcw />
        </button>
      </TownBar>
      <div className="studio">
        <section className="spread">
          <div className="artboard">
            <img src={art(info.image)} alt="" />
            <div className="instrument">{board}</div>
          </div>
          <div className="turn">
            <div className="eyebrow">
              <img className="narrator" src={art(week % 2 ? 'bunny' : 'fox')} alt="" />
              {weekName(week, w)} · {info.banner[0]}
            </div>
            <h1>{info.banner[1]}</h1>
            <p>{prompt}</p>
            <div className="turn-actions">
              {children}
              {feedback && (
                <div className="reply" role="status">
                  {feedback}
                </div>
              )}
              {done && (
                <div className="gameEnd">
                  <Link className="primary" to={paths[2]}>
                    {w('Family time', '亲子任务')} <ArrowRight />
                  </Link>
                  <Link className="choice" to={paths[3]}>
                    {w('My card', '回顾卡')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
function Mixer({ reset }: Round) {
  const w = useWords()
  const [who, set] = useState(0),
    [colors, tint] = useState<number[][]>([[], []])
  const names = [w('Milo', '米洛'), w('Pip', '皮皮')]
  const feels = [
    w('Excited', '兴奋'),
    w('Sad', '失落'),
    w('Relieved', '松了口气'),
    w('Worried', '担心'),
  ]
  const why = [
    w('I can jump in puddles but my cake might get wet.', '我能踩水坑了，可蛋糕也可能被淋湿。'),
    w('I wanted to fly my kite, but the flowers needed rain.', '我本想放风筝，不过花儿也正需要雨水。'),
  ]
  const inks = ['#ffb339', '#5da7ed', '#61c89c', '#b696e7']
  const ready = colors.every((c) => c.length > 0)
  return (
    <Stage
      week={1}
      reset={reset}
      prompt={w(
        'Tap a friend. Mix one or two feelings for each.',
        '点一个朋友，给每人调出一到两种心情。',
      )}
      board={
        <div className="paint">
          {colors.map((c, i) => (
            <button key={i} aria-pressed={who === i} onClick={() => set(i)}>
              <img src={art(i ? 'fox' : 'bunny')} alt="" />
              <strong>{names[i]}</strong>
              <span
                style={{
                  background: c.length
                    ? 'linear-gradient(110deg,' + inks[c[0]] + ',' + inks[c.at(-1)!] + ')'
                    : '#eadfce',
                }}
              >
                {c.length ? c.map((k) => feels[k]).join(' + ') : '?'}
              </span>
            </button>
          ))}
        </div>
      }
      done={ready}
      feedback={
        ready
          ? w(
              'Why did you pick those colors? Both friends can have mixed feelings.',
              '你为什么给他们选这些颜色？两人都可以同时有好几种心情。',
            )
          : w(
              'Choose a feeling for each friend. You can change your mind.',
              '两个朋友都要选哦，点同一块颜色可以取消。',
            )
      }
    >
      <b>
        {names[who]} · {why[who]}
      </b>
      <div className="palette">
        {feels.map((t, i) => (
          <button
            className="choice"
            key={i}
            aria-pressed={colors[who].includes(i)}
            onClick={() =>
              tint(
                colors.map((c, k) =>
                  who !== k ? c : c.includes(i) ? c.filter((n) => n !== i) : [...c.slice(-1), i],
                ),
              )
            }
          >
            <i style={{ background: inks[i] }} />
            {t}
          </button>
        ))}
      </div>
      <button className="minor" onClick={() => set(1 - who)}>
        {w('Switch to ', '换成') + names[1 - who]} ↔
      </button>
    </Stage>
  )
}
function Beat({ reset }: Round) {
  const w = useWords(),
    [active, play] = useState(false),
    [beat, tick] = useState(0),
    [count, tap] = useState(0),
    [speed, pace] = useState(900),
    [rest, pause] = useState(false),
    [decide, set] = useState(-1)
  useEffect(() => {
    if (!active) return
    const timer = setInterval(() => tick((n) => (n + 1) % 4), speed)
    return () => clearInterval(timer)
  }, [active, speed])
  function stop() {
    play(false)
    pause(true)
    set(-1)
  }
  return (
    <Stage
      week={2}
      reset={reset}
      prompt={w(
        'Tap with the light, then pause when you want. Watching is fine too.',
        '跟着亮光敲鼓。想停就停，也可以只看。',
      )}
      board={
        <div className="beatbox">
          <div>
            {[0, 1, 2, 3].map((i) => (
              <i data-lit={active && beat === i} key={i} />
            ))}
          </div>
          <button
            className={'drum' + (active ? ' playing' : '')}
            onClick={() => {
              play(true)
              pause(false)
              set(-1)
              tap(count + 1)
            }}
          >
            <Drum key={count} size={38} />
            {w('Tap', '敲一拍')} · {count}
          </button>
        </div>
      }
      feedback={
        rest
          ? [
              w('The band will wait. Take all the time you need.', '乐队会等你，再歇一会也可以。'),
              w('The next beat will be slower. Start when you like.', '下一拍会慢一些。准备好再开始。'),
              w('You can end here. Thanks for leading the band!', '可以在这里结束，谢谢你指挥乐队！'),
            ][decide] ||
            w('Notice your hands and shoulders. What do you need?', '留意手和肩膀。你想怎么做？')
          : active
            ? w('There is no score. You are the conductor.', '不用追分，你就是指挥。')
            : w('Tap the drum or choose to watch.', '敲一敲鼓，或者先看一轮。')
      }
      done={rest && decide >= 0}
    >
      {active ? (
        <button className="primary" onClick={stop}>
          <Hand />
          {w('Pause the band', '让乐队停一停')}
        </button>
      ) : (
        <>
          {rest &&
            [
              w('More time', '再歇一会儿'),
              w('Slower please', '下次慢一点'),
              w('Finish here', '这次到这里'),
            ].map((t, i) => (
              <button
                key={i}
                className="choice"
                aria-pressed={decide === i}
                onClick={() => {
                  set(i)
                  pace(i === 1 ? 1500 : 900)
                }}
              >
                {t}
              </button>
            ))}
          <button
            className="choice"
            onClick={() => {
              play(true)
              pause(false)
              set(-1)
              tick(0)
            }}
          >
            {rest ? w('Restart the beat', '重新起拍') : w('Let me watch', '只看节拍')}
          </button>
          {!rest && (
            <button className="minor" onClick={stop}>
              {w('I want quiet', '我想安静一会儿')}
            </button>
          )}
        </>
      )}
    </Stage>
  )
}
function Train({ reset }: Round) {
  const w = useWords(),
    [level, next] = useState(0),
    [cars, place] = useState<number[]>([]),
    [bad, miss] = useState(false)
  const rows = [
    [
      w('My notebook is covered.', '本子被挡住了。'),
      w('I need some room.', '我需要一点空间。'),
      w('Could you move the paper?', '请把纸往旁边移好吗？'),
    ],
    [
      w('You took my kite.', '你拿了我的风筝。'),
      w('I’m still playing.', '我还在玩。'),
      w('Please give it back.', '请还给我。'),
    ],
  ]
  const complete = cars.length === 3
  return (
    <Stage
      week={3}
      reset={reset}
      prompt={w(
        'Load the train in order. What happened? What do you need? What can they do?',
        '按顺序装车。发生了什么？你需要什么？对方能做什么？',
      )}
      board={
        <div className={'rail' + (complete ? ' run' : '')}>
          <TrainFront />
          {[w('Event', '事情'), w('Need', '需要'), w('Request', '请求')].map((s, i) => (
            <b key={i} data-lit={i < cars.length}>
              {i < cars.length ? <Check /> : i + 1}
              {s}
            </b>
          ))}
        </div>
      }
      feedback={
        bad
          ? w(
              'That car goes later. Read the empty car on the left.',
              '这节车厢排在后面，再看看最左边的空车厢。',
            )
          : complete
            ? rows[level].join(' ')
            : w(
                'This is one way to ask. You can always say “stop” right away.',
                '这是一种说法。需要时，也可以直接说“停”。',
              )
      }
      done={complete && level === 1}
    >
      <b>
        {level + 1}/2 ·{' '}
        {level ? w('The borrowed kite', '被拿走的风筝') : w('Sharing a desk', '共用一张桌子')}
      </b>
      {!complete
        ? (level ? [1, 2, 0] : [2, 0, 1]).map((i) => (
            <button
              className="choice"
              key={i}
              disabled={cars.includes(i)}
              onClick={() => {
                miss(i !== cars.length)
                if (i === cars.length) place([...cars, i])
              }}
            >
              {rows[level][i]}
              {cars.includes(i) && <Check />}
            </button>
          ))
        : !level && (
            <button
              className="primary"
              onClick={() => {
                next(1)
                place([])
              }}
            >
              {w('Next station', '下一站')} →
            </button>
          )}
    </Stage>
  )
}

function Lights({ reset }: Round) {
  const w = useWords(),
    [road, pick] = useState<number[]>([]),
    [say, tell] = useState(-1)
  const helpers = [w('Teacher', '老师'), w('School staff', '学校职员'), w('Family adult', '家中大人')]
  const lines = [
    w('Can we talk in private?', '能单独聊聊吗？'),
    w('Please help. It’s happening again.', '请帮帮我，又有人这样叫我。'),
    w('Can I show you a note?', '我能给你看一张纸条吗？'),
  ]
  return (
    <Stage
      week={4}
      reset={reset}
      prompt={w(
        'Pip keeps hearing a name he dislikes. Tap a lantern for a trusted adult.',
        '有人反复叫皮皮不喜欢的外号。点亮一盏灯，找一位可信的大人。',
      )}
      board={
        <div className="lights">
          {helpers.map((name, i) => (
            <button
              key={i}
              disabled={(say < 0 && !!road.length) || road.length === 2 || road.includes(i)}
              data-lit={road.includes(i)}
              onClick={() => pick([...road, i])}
            >
              <Lamp size={35} />
              {name}
              {road.includes(i) && ' ✓'}
            </button>
          ))}
        </div>
      }
      done={road.length === 2}
      feedback={
        road.length === 2
          ? helpers[road[1]] +
            w(
              ' · “I’m listening. I’ll stay with you and help.”',
              ' · “我在听，我会陪着你，一起想办法。”',
            )
          : road.length && say >= 0
            ? w('Your first helper is away. Light a second lamp.', '第一位大人不在。请再点亮一盏灯。')
            : w('You can ask right away. Keep real names private.', '可以直接求助，不用说出真实姓名。')
      }
    >
      {road.length > 0 ? (
        <>
          <b>
            {helpers[road[0]]} · {w('What can Pip say?', '皮皮可以怎么说？')}
          </b>
          {lines.map((s, i) => (
            <button key={i} className="choice" aria-pressed={say === i} onClick={() => tell(i)}>
              {s}
            </button>
          ))}
        </>
      ) : (
        <p>
          {w(
            'Choose someone Pip trusts. If help does not come, keep telling another trusted adult.',
            '选皮皮信任的人。如果还没得到帮助，继续告诉其他可信大人。',
          )}
        </p>
      )}
    </Stage>
  )
}
function Toss({ reset }: Round) {
  const w = useWords(),
    [n, turn] = useState(0),
    [power, aim] = useState(2),
    [hit, throwIt] = useState(false),
    [line, say] = useState(-1)
  const target = [3, 1, 4][n],
    score = power === target
  const lines = score
    ? [w('I got it! Your turn?', '投中了！你想来吗？'), w('Thanks for cheering!', '谢谢你给我加油！')]
    : [
        w('That was tough. I’ll rest.', '有点难，我想休息。'),
        w('I’ll try a new strength.', '我想换个力度。'),
      ]
  return (
    <Stage
      week={6}
      reset={reset}
      prompt={w(
        'Move the slider to land a beanbag in the basket.',
        '滑动调节力度，试试把豆袋投到篮子里。',
      )}
      board={
        <div className="court">
          <div className="basket" style={{ left: target * 19 + '%' }}>
            ▥
          </div>
          <div className="bean" data-fly={hit} style={{ left: hit ? power * 19 + '%' : '6%' }}>
            <Star fill="white" size={16} />
          </div>
          {[1, 2, 3, 4].map((i) => (
            <span key={i} style={{ left: i * 19 + '%' }}>
              {i}
            </span>
          ))}
        </div>
      }
      feedback={
        hit
          ? line >= 0
            ? lines[line]
            : score
              ? w('In! What could you say to your friend?', '进啦！想对搭档说什么？')
              : w('It missed. How would you like to respond?', '差了一点。现在你想怎么回应？')
          : w('The basket is at ', '篮子在第 ') +
            target +
            w('. No points to lose.', ' 格。没投中也不扣分。')
      }
      done={line >= 0}
    >
      {!hit ? (
        <>
          <label className="throw">
            {n + 1}/3 · {w('Strength', '力度')} {power}
            <input
              type="range"
              min="1"
              max="4"
              step="1"
              value={power}
              onChange={(e) => aim(+e.target.value)}
            />
          </label>
          <button className="primary" onClick={() => throwIt(true)}>
            {w('Toss!', '投！')}
          </button>
        </>
      ) : (
        <>
          {lines.map((s, i) => (
            <button className="choice" aria-pressed={line === i} key={i} onClick={() => say(i)}>
              {s}
            </button>
          ))}
          {line >= 0 && n < 2 && (
            <button
              className="choice"
              onClick={() => {
                turn(n + 1)
                say(-1)
                throwIt(false)
              }}
            >
              {w('Another throw', '再投一次')} →
            </button>
          )}
        </>
      )}
    </Stage>
  )
}
function Echo({ reset }: Round) {
  const w = useWords(),
    [n, next] = useState(0),
    [seen, listen] = useState(false),
    [fix, patch] = useState(-1)
  const pairs = [
    [
      [w('Today', '今天'), w('I want', '我想'), w('to watch', '先看看')],
      [w('Today', '今天'), w('I want', '我想'), w('to sing', '先唱歌')],
    ],
    [
      [w('After lunch', '午饭后'), w('meet', '见面'), w('at the bridge', '在桥边')],
      [w('Before lunch', '午饭前'), w('meet', '见面'), w('at the bridge', '在桥边')],
    ],
    [
      [w('Please', '请你'), w('bring', '带来'), w('a red kite', '红风筝')],
      [w('Please', '请你'), w('bring', '带来'), w('a blue kite', '蓝风筝')],
    ],
  ]
  const [original, copy] = pairs[n]
  const dif = original.findIndex((s, i) => s !== copy[i]),
    good = fix === dif
  return (
    <Stage
      week={7}
      reset={reset}
      prompt={w('Read Milo’s words. Tap the part Pip changed.', '读米洛的话，再点出皮皮传错的部分。')}
      board={
        <button className="receiver" onClick={() => listen(!seen)}>
          <Ear />
          {seen ? original.join(' ') : w('Open Milo’s cup', '打开米洛的纸杯')}
        </button>
      }
      feedback={
        good
          ? w('Check with Milo. “Did you mean …?” ', '再问米洛：“你是说……对吗？” ') + original.join(' ')
          : fix >= 0
            ? w('That part stayed the same. Check the cup again.', '这一段没变，再读一次纸杯里的话。')
            : w('You can open the cup as often as you like.', '可以反复打开纸杯查看。')
      }
      done={good && n === 2}
    >
      <b>
        {w('Pip heard', '皮皮听成了')} · {n + 1}/3
      </b>
      <div className="chips">
        {copy.map((s, i) => (
          <button
            key={i}
            disabled={!seen || good}
            className="choice"
            aria-pressed={fix === i}
            onClick={() => patch(i)}
          >
            {good && i === dif ? original[i] : s}
          </button>
        ))}
      </div>
      {good && n < 2 && (
        <button
          className="primary"
          onClick={() => {
            next(n + 1)
            patch(-1)
            listen(false)
          }}
        >
          {w('Pass the cup', '再传一句')} →
        </button>
      )}
    </Stage>
  )
}
function Sky({ reset }: Round) {
  const w = useWords(),
    [stars, light] = useState<number[]>([]),
    [helper, pick] = useState(-1)
  const points = [
    [12, 68],
    [34, 18],
    [53, 56],
    [73, 12],
    [89, 76],
  ]
  const lines = [
    w('I feel … because …', '我感到……因为……'),
    w('I’d like a moment.', '我想停一停。'),
    w('Please ask first.', '请先问问我。'),
    w('Can I have one clue?', '能给我一条线索吗？'),
    w('Did I hear you right?', '我听对了吗？'),
  ]
  const complete = stars.length === 3
  return (
    <Stage
      week={8}
      reset={reset}
      prompt={w(
        'Tap three stars to make a constellation. Each holds words you can keep.',
        '选三颗星星，连成自己的星座。每颗星里都藏了一句话。',
      )}
      board={
        <div className="sky">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <polyline
              points={stars.map((i) => points[i].join(',')).join(' ')}
              fill="none"
              stroke="#ffe493"
              strokeWidth="1.7"
            />
          </svg>
          {points.map(([x, y], i) => (
            <button
              key={i}
              style={{ left: x + '%', top: y + '%' }}
              onClick={() => {
                light(stars.includes(i) ? stars.filter((k) => k !== i) : [...stars, i])
                pick(-1)
              }}
              disabled={complete && !stars.includes(i)}
              aria-pressed={stars.includes(i)}
              aria-label={lines[i]}
            >
              <Star />
              <b>{i + 1}</b>
            </button>
          ))}
        </div>
      }
      feedback={
        helper >= 0
          ? w(
              'Picture a second adult you trust if the first is away. Keep names private.',
              '如果第一位大人不在，再悄悄想一位。名字留给自己。',
            )
          : complete
            ? w('Where can you find a trusted adult?', '在哪里可以找到一位可信任的大人？')
            : w('Tap again to swap a star.', '再点一次就能换星星。')
      }
      done={helper >= 0}
    >
      {stars.length ? (
        stars.map((i) => (
          <b key={i}>
            {i + 1} · {lines[i]}
          </b>
        ))
      ) : (
        <p>
          <Sparkles /> {w('What could you say in a new class?', '到了新班级，哪句话能帮到你？')}
        </p>
      )}
      {complete && (
        <div className="chips">
          {[w('School', '学校'), w('Home', '家里'), w('Club', '社团')].map((t, i) => (
            <button key={i} className="choice" aria-pressed={helper === i} onClick={() => pick(i)}>
              {t}
            </button>
          ))}
        </div>
      )}
    </Stage>
  )
}
