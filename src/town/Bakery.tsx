import { useState } from 'react'
import { Undo2 } from 'lucide-react'
import type { SceneProps } from './Story'
import { Advance, Choices } from './Controls'
import { art, useWords } from './common'

const spots = [
  [42, 70],
  [61, 70],
  [51, 68],
  [46, 74],
  [57, 74],
  [52, 72],
]
const fruit = ['strawberry', 'blueberry', 'flower']
const faces = ['😢', '😠', '😟', '💭']

export function Bakery({ step, next, show }: SceneProps) {
  const w = useWords()
  const [toppings, decorate] = useState<number[]>([])
  const [feeling, feel] = useState(0)
  const [reason, because] = useState(0)
  const [pip, think] = useState(0)
  const [solution, choose] = useState(0)
  const feelings = [
    w('sad', '难过'),
    w('angry', '生气'),
    w('worried', '担心'),
    w('something else', '其他感受'),
  ]
  const reasons = [
    w('I worked so hard', '我花了好多心思'),
    w('my cake fell', '蛋糕掉了'),
    w('I wanted to share it', '我本想和大家分享'),
    w('my own reason', '我有自己的理由'),
  ]
  const sentence =
    w('I feel ', '我感到') +
    (feeling === 3 ? '___' : feelings[feeling]) +
    w(' because ', '，因为') +
    (reason === 3 ? '___' : reasons[reason]) +
    w('.', '。')
  const views = [
    w('Sorry about the cake', '弄坏蛋糕，很抱歉'),
    w('Worried about Milo', '有点担心米洛'),
    w('Surprised by the crash', '听见响声，吓了一跳'),
    w('I have another idea', '我有别的想法'),
  ]
  const options = [
    w('Tell Pip how I feel', '告诉皮皮我的感受'),
    w('Ask Pip to help me', '请皮皮帮我'),
    w('Take a quiet minute', '我想先静一静'),
  ]
  const results = [
    w(
      'Pip listens and says, “I’m sorry. Let’s bake another.”',
      '皮皮认真听完，说：“对不起，我们再做一个吧。”',
    ),
    w(
      '“Yes!” says Pip. “I’ll wash the berries. You do the icing.”',
      '皮皮说：“好呀！我来洗草莓，你来抹奶油。”',
    ),
    w(
      'Pip gives Milo some time. When Milo is ready, they start again.',
      '皮皮等了一会儿。米洛准备好了，他们重新开始。',
    ),
  ]
  function choices(items: string[], update: (i: number) => void, icons?: string[]) {
    return {
      speak: items.join(', '),
      controls: (
        <Choices
          items={items}
          icons={icons}
          pick={(i) => {
            update(i)
            next()
          }}
        />
      ),
    }
  }
  switch (step) {
    case 0: {
      const names = [w('Strawberry', '草莓'), w('Blueberries', '蓝莓'), w('Sugar flower', '糖花')]
      return show({
        picture: 'bake',
        heading: w('Help Milo decorate!', '帮米洛装饰蛋糕吧！'),
        text: w(
          'Milo made a cake for his friend Pip. Pick up to six toppings for the cake.',
          '米洛为朋友皮皮做了蛋糕。点一点，给蛋糕加上最多六个装饰。',
        ),
        discuss: w(
          'How would you feel about giving something you made to a friend?',
          '把亲手做的东西送给朋友，你会有什么感受？',
        ),
        overlay: toppings.map((item, i) => (
          <span key={i} className="topping" style={{ left: spots[i][0] + '%', top: spots[i][1] + '%' }}>
            <img alt="" src={art(fruit[item])} />
          </span>
        )),
        speak: names.join(', '),
        controls: (
          <>
            <div className="tray">
              {fruit.map((item, i) => (
                <button
                  key={item}
                  onClick={() => decorate((t) => [...t, i].slice(0, 6))}
                  disabled={toppings.length === 6}
                >
                  <img src={art(item)} alt="" />
                  {names[i]}
                </button>
              ))}
            </div>
            <div className="tally">
              <button
                className="minor"
                disabled={!toppings.length}
                onClick={() => decorate((t) => t.slice(0, -1))}
              >
                <Undo2 size={17} />
                {w('Undo', '撤销')}
              </button>
              <strong>{toppings.length} / 6</strong>
            </div>
            <Advance label={w('Show Pip', '给皮皮看')} disabled={!toppings.length} onClick={next} />
          </>
        ),
      })
    }
    case 1: {
      const pick = choices(feelings, feel, faces)
      return show({
        picture: 'oops',
        heading: w('Oh no, the cake!', '哎呀，蛋糕掉了！'),
        text: w(
          'Pip bumps the tray by accident. How might Milo feel? Pick one idea.',
          '皮皮不小心撞到了托盘。米洛可能是什么心情？选一种你想到的感受。',
        ),
        discuss: w('Could Milo feel two things at once?', '米洛能同时有两种感受吗？'),
        speak: pick.speak,
        controls: <div className="feelings">{pick.controls}</div>,
      })
    }
    case 2:
      return show({
        picture: 'oops',
        heading: w('Give Milo a voice', '替米洛说一句话'),
        text:
          w('“I feel ', '“我感到') +
          (feeling === 3 ? '___' : feelings[feeling]) +
          w(' because…” Finish the thought.', '，因为……” 选个理由或自己说。'),
        discuss: w('What else might explain that feeling?', '还有什么事情能让人有这种感受？'),
        ...choices(reasons, because),
      })
    case 3:
      return show({
        picture: 'oops',
        heading: w('What about Pip?', '那皮皮呢？'),
        text:
          w('Milo says, “', '米洛说：“') +
          sentence +
          w('” Now imagine being Pip.', '” 如果你是皮皮，可能有什么感受？'),
        discuss: w(
          'Can friends feel differently about the same moment?',
          '同一件事，两位朋友的心情会一样吗？',
        ),
        ...choices(views, think),
      })
    case 4:
      return show({
        picture: 'oops',
        heading: w('What could Milo do?', '米洛可以怎么做？'),
        text: [
          w('Pip feels sorry. What could Milo say or do next?', '皮皮很抱歉。米洛接下来能怎么做？'),
          w('Pip is worried. How could Milo respond?', '皮皮有点担心。米洛可以怎样回应？'),
          w('Pip is startled. What might help?', '皮皮吓了一跳。试试什么办法好呢？'),
          w(
            'Tell your version if you like, then choose what happens next.',
            '可以说说你的想法，再选下一步。',
          ),
        ][pip],
        discuss: w('What might you ask a friend for right now?', '这时候你希望朋友怎么帮你？'),
        ...choices(options, choose),
      })
    case 5:
      return show({
        picture: 'together',
        heading: w('A fresh start', '重新来一次'),
        text: results[solution],
        discuss: w('What helped the friends try again?', '什么让两位朋友愿意再试一次？'),
        controls: <Advance label={w('Try another situation', '换个情境试试')} onClick={next} />,
      })
    default:
      return show({
        picture: 'together',
        heading: w('Now it’s your turn', '轮到你啦'),
        text: w(
          'Imagine the wind blew your drawing into a puddle. How might you feel, and why? Say it your way or just think about it.',
          '想象一阵风把你的画吹进了水坑。你会有什么感受？为什么？可以说出来，也可以在心里想一想。',
        ),
        discuss: w(
          'Could two artists feel differently about a wet painting?',
          '画被打湿了，两位小画家的感受可能哪里不同？',
        ),
        controls: (
          <>
            <Advance label={w('I’m done', '我想好了')} onClick={next} />
            <button className="minor" onClick={next}>
              {w('Skip this one', '跳过这题')}
            </button>
          </>
        ),
      })
  }
}
