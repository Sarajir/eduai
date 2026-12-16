import { useState } from 'react'
import { Leaf, Waves, Wind, RotateCcw } from 'lucide-react'
import { art, useWords } from './common'
import type { SceneProps } from './Story'
import { Advance, Choices } from './Controls'

function Boat({ blue, score }: { blue?: boolean; score: number }) {
  return (
    <svg
      className="boat"
      viewBox="0 0 100 76"
      aria-hidden
      style={{ left: 5 + score * 8.6 + '%', color: blue ? '#2478ad' : '#e66e29' }}
    >
      <path fill="#fff9dc" stroke="white" strokeWidth="3" d="M20 50L48 4L81 50Z" />
      <path fill="#efd69b" d="M48 4L52 46L81 50Z" />
      <path d="M4 34L96 34L76 67H24Z" fill="currentColor" stroke="white" strokeWidth="4" />
      <path d="M4 34L76 67H24Z" fill="#fff" opacity=".28" />
    </svg>
  )
}

const lanes = [
  [1, 2, 3],
  [3, 1, 2],
  [2, 3, 1],
]
export function Regatta({ step, next, show }: SceneProps) {
  const w = useWords()
  const [moves, set] = useState<number[]>([])
  const [round, start] = useState(0)
  const [kind, praise] = useState(-1)
  const score = moves.reduce((a, b) => a + b, 0)
  const rival = moves.length * 2
  const finish = moves.length === 3
  const result =
    score === rival
      ? w('Side by side!', '并排到岸！')
      : score > rival
        ? w('Pip wins!', '皮皮先到了！')
        : w('Milo wins!', '米洛先到了！')
  const bonus = [
    w('The lily pads slowed Pip down.', '荷叶挡了一下，皮皮慢了些。'),
    w('A steady breeze carried the boat.', '微风稳稳地推着船。'),
    w('The current gave Pip a boost!', '水流推了皮皮一把！'),
  ]
  const names = [w('Lily pads', '荷叶'), w('Breeze', '微风'), w('Swift water', '急流')]
  const icons = [Leaf, Wind, Waves]
  const positions = w(
    'Pip ' + score + ' · Milo ' + rival,
    '皮皮 ' + score + ' 格 · 米洛 ' + rival + ' 格',
  )
  if (step === 0)
    return show({
      picture: 'boats',
      heading: w('Boats on the bridge creek', '小桥下，纸船出发！'),
      text: w(
        'Pip has the orange boat. Milo has the blue one. After three bends, the boat that travels farther wins.',
        '皮皮是橙船，米洛是蓝船。划过三个弯道，看谁的船走得更远。',
      ),
      discuss: w(
        'How could you enjoy the race even if your boat comes in second?',
        '如果你的船晚一点到，有什么事仍然值得开心？',
      ),
      controls: <Advance onClick={next} label={w('Launch Pip’s boat', '帮皮皮放船')} />,
    })
  if (step === 1)
    return show({
      picture: 'boats',
      heading: finish
        ? result
        : w('Bend ' + (moves.length + 1) + ' of 3', '第 ' + (moves.length + 1) + ' 个弯道'),
      text:
        (moves.length ? bonus[moves.at(-1)! - 1] + ' ' : '') +
        (finish
          ? w('How would you feel in Pip’s boat?', '如果你坐在皮皮的船里，你会有什么感受？')
          : w(
              'Choose Pip’s lane. Look for swift water. Milo goes two spaces each turn.',
              '选一条水道，找找水流快的地方。米洛每次前进两格。',
            )),
      speak: positions,
      discuss: w(
        'Pip wanted to win. What might he want to hear right now?',
        '皮皮也想赢。他现在希望听到什么？',
      ),
      custom: (
        <div className="creek">
          <div className="shore">
            <img src={art('boats')} alt="" />
          </div>
          {[score, rival].map((s, i) => (
            <div key={i} className="channel">
              <strong>
                {i ? w('Milo', '米洛') : w('Pip', '皮皮')} · {s}
              </strong>
              <Boat blue={!!i} score={s} />
            </div>
          ))}
          <div className="riverbank">{finish ? result : positions}</div>
        </div>
      ),
      controls: finish ? (
        <>
          <Advance label={w('Meet at the bank', '到岸边见面')} onClick={next} />
          <button
            className="minor"
            onClick={() => {
              set([])
              start(round + 1)
              praise(-1)
            }}
          >
            <RotateCcw size={17} />
            {w('Race again', '再赛一场')}
          </button>
        </>
      ) : (
        <>
          <div className="bits lanes">
            {lanes[(round + moves.length) % 3].map((n) => {
              const Icon = icons[n - 1]
              return (
                <button key={n} onClick={() => set([...moves, n])}>
                  <Icon />
                  {names[n - 1]}
                </button>
              )
            })}
          </div>
          <button className="minor" disabled={!moves.length} onClick={() => set(moves.slice(0, -1))}>
            {w('Try the last bend again', '重试上个弯道')}
          </button>
        </>
      ),
    })
  const cheers = [
    w('Great race! You kept a steady pace.', '比得真好！你一直划得很稳。'),
    w('I saw how carefully you folded your boat!', '我看到你折船的时候特别认真！'),
  ]
  return show({
    picture: 'friends',
    heading:
      kind < 0 ? w('A word for Milo', '送给米洛一句话') : w('And one for yourself', '也送给自己一句话'),
    text:
      kind < 0
        ? result + ' ' + w('What did you notice Milo doing?', '你注意到米洛做了什么？')
        : score < rival
          ? w(
              'It’s okay to feel disappointed. What could Pip tell himself?',
              '有点失望也没关系。皮皮可以怎么鼓励自己？',
            )
          : score === rival
            ? w(
                'Their boats took different paths and ended up together. What could Pip try next?',
                '走了不同的水道，竟然一起到岸了！皮皮下次想试试什么？',
              )
            : w(
                'Pip feels proud of his win. What could he still learn from Milo?',
                '皮皮为自己高兴。他还可以向米洛学点什么呢？',
              ),
    overlay: kind >= 0 && <div className="quote">{cheers[kind]}</div>,
    discuss: w(
      'Could we still say something kind if the boats finished in the opposite order?',
      '如果两条船的名次换一下，我们还能这样互相鼓励吗？',
    ),
    controls:
      kind < 0 ? (
        <Choices items={cheers} pick={praise} />
      ) : (
        <>
          <Choices
            items={[
              w('I can try again and watch the water.', '下次我可以再试，仔细看水流。'),
              w('I’ll ask Milo how he folds his boat.', '我想请米洛教我折船。'),
            ]}
            pick={next}
          />
          <button className="minor" onClick={() => praise(-1)}>
            {w('Change my cheer', '换一句鼓励')}
          </button>
        </>
      ),
  })
}
