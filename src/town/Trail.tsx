import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { Footprints, Lightbulb, MessagesSquare, RotateCcw } from 'lucide-react'
import type { SceneProps } from './Story'
import { Advance, Choices } from './Controls'
import { art, useWords } from './common'

const maps = [
  ['..#.H', '.#.#.', '..*..', '.###.', 'F..#.'].join(''),
  ['H.#.*', '#...#', '..#..', '.#.#.', '...#F'].join(''),
]
function near(a: number, b: number) {
  return Math.abs((a % 5) - (b % 5)) + Math.abs(Math.floor(a / 5) - Math.floor(b / 5)) === 1
}
// A hint always starts from the current tile, including after backtracking.
function guide(map: string, start: number, target: number) {
  const queue = [[start]]
  const seen = new Set([start])
  for (const path of queue) {
    const last = path[path.length - 1]
    if (last === target) return path[1]
    for (let b = 0; b < 25; b++) {
      if (!near(last, b) || seen.has(b) || map[b] === '#' || (map[b] === 'H' && b !== target)) continue
      queue.push([...path, b])
      seen.add(b)
    }
  }
  return start
}
type Help = 'rules' | 'tree' | 'far' | 'star' | 'hint' | 'adult' | 'demo' | 'start' | 'move'
function initial(level: number) {
  return { path: [maps[level].indexOf('F')], help: 'start' as Help }
}
export function Trail({ step, show, next }: SceneProps) {
  const w = useWords()
  const [prediction, setPrediction] = useState(0)
  const [reflection, setReflection] = useState(0)
  const [boards, update] = useState([initial(0), initial(1)])
  const guesses = [
    w('I’m ready!', '我有把握！'),
    w('I’m not sure yet', '还不太确定'),
    w('I might need help', '可能需要帮忙'),
  ]
  const compare = [
    w('Easier than I thought', '比想象中简单'),
    w('About what I expected', '和我想的差不多'),
    w('Trickier than I thought', '比想象中难'),
  ]
  const plan = [
    w('Look ahead first', '先看看前面的路'),
    w('Try a different path', '换一条路试试'),
    w('Ask for one small hint', '请别人提示一步'),
  ]
  const level = step >= 3 ? 1 : 0
  const map = maps[level]
  const { path, help } = boards[level]
  function set(board: ReturnType<typeof initial>) {
    update((prev) => prev.map((b, i) => (i === level ? board : b)))
  }
  const pos = path[path.length - 1]
  const star = path.includes(map.indexOf('*'))
  const goal = map.indexOf('H')
  const arrived = pos === goal
  const target = star ? goal : map.indexOf('*')
  const [params] = useSearchParams()
  const early = params.get('hint') === 'early' && help === 'start'
  const hint = guide(map, pos, target)
  const direction =
    hint - pos === -5
      ? w('up', '上')
      : hint - pos === 5
        ? w('down', '下')
        : hint - pos === 1
          ? w('right', '右')
          : w('left', '左')
  const explain = {
    start: w(
      'Tap a neighbor up, down, left or right. Pick up the star before the treehouse.',
      '点上下左右相邻的空格。先摘星星，再到树屋。',
    ),
    rules: w(
      'Tap a square touching Pip above, below, left or right. Visit the star first, then the house.',
      '点皮皮上、下、左、右紧挨着的格子。先拿星星，再去树屋。',
    ),
    tree: w('A tree blocks this way. Walk around it.', '这里有树，试着绕过去。'),
    far: w('Just one step at a time. No diagonal jumps!', '一次走一格，不能斜着走哦！'),
    star: w('You’ll need the star first!', '要先拿到星星才能进树屋哦！'),
    hint: w(
      'Move one step ' + direction + ' to the golden tile. What comes next?',
      '往' + direction + '走一格，试试金色那格。再往后，你觉得怎么走？',
    ),
    adult: w(
      'Try saying, “I’m stuck. Can you show me just one step?”',
      '试着说：“我卡住了，能只提示我一步吗？”',
    ),
    demo: w('I moved one step. Try the next one yourself!', '我演示了一步。你来试试下一步吧！'),
    move: star
      ? w('Star collected! Now go to the treehouse.', '星星拿到啦！现在去树屋。')
      : w('Find a way to the star. It’s okay to go back.', '先去找星星。走回头路也没关系。'),
  }
  function say(help: Help) {
    set({ path, help })
  }
  function move(id: number, demo = false) {
    if (arrived) return
    if (!near(pos, id)) return say('far')
    if (map[id] === '#') return say('tree')
    if (!star && id === goal) return say('star')
    set({ path: [...path, id], help: demo ? 'demo' : 'move' })
  }
  const grid = (
    <div className="woods" aria-label={w('Forest path', '森林小路')}>
      {map.split('').map((tile, i) => {
        const [icon, name] =
          i === pos
            ? ['fox', w('Pip', '皮皮')]
            : tile === '#'
              ? ['tree', w('Tree', '树')]
              : i === goal
                ? ['house', w('Treehouse', '树屋')]
                : i === target
                  ? ['star', w('Star', '星星')]
                  : ['', w('Path', '小路')]
        return (
          <button
            key={i}
            disabled={arrived}
            aria-label={name + ' ' + (1 + Math.floor(i / 5)) + ', ' + (1 + (i % 5))}
            className={[
              tile === '#' ? 'pine' : '',
              i === pos ? 'fox' : '',
              path.includes(i) ? 'walked' : '',
              (early || help === 'hint') && i === hint ? 'gold' : '',
            ].join(' ')}
            onClick={() => move(i)}
          >
            {icon ? <img src={art(icon)} alt="" /> : path.includes(i) ? <Footprints /> : null}
          </button>
        )
      })}
    </div>
  )
  const picture = 'pip'
  if (step === 0)
    return show({
      picture,
      heading: w('A map for Pip', '皮皮的地图'),
      text: w(
        'Can you help Pip collect a star and find the treehouse? How sure do you feel?',
        '还记得课堂上怎么求助吗？帮皮皮找星星、去树屋，随时可以要线索。你有多大把握？',
      ),
      discuss: w('What can you try when the route looks tricky?', '路线有点复杂时可以试试什么？'),
      speak: guesses.join(', '),
      controls: (
        <Choices
          icons={['😊', '🤔', '🙋']}
          items={guesses}
          pick={(i) => {
            setPrediction(i)
            next()
          }}
        />
      ),
    })
  if (step === 2)
    return show({
      picture,
      heading: w('How did it go?', '刚才走得怎么样？'),
      text:
        w('You thought, “', '出发前你说：“') +
        guesses[prediction] +
        w('” How did the trail feel?', '” 走完后感觉怎么样？'),
      discuss: w('What helped you decide when to ask for a hint?', '你怎么知道自己什么时候需要提示？'),
      speak: compare.join(', '),
      controls: (
        <Choices
          items={compare}
          pick={(i) => {
            setReflection(i)
            next()
          }}
        />
      ),
    })
  if (step === 4)
    return show({
      picture,
      heading: w('Your next adventure', '下次探险'),
      text: w(
        'If you get stuck on a new puzzle tomorrow, what could you try?',
        '如果明天遇到一个新难题，你可以试试什么办法？',
      ),
      discuss: w(
        'Practise asking a friend for help without asking for the answer.',
        '试着请朋友帮你迈出第一步，剩下的自己来。',
      ),
      speak: plan.join(', '),
      controls: <Choices items={plan} pick={next} />,
    })
  const intro =
    level && help === 'start'
      ? w('Last time: ', '上一次：') +
        compare[reflection] +
        w('. Try a new trail. Star first, then the house.', '。这次换条路，还是先摘星星，再去树屋。')
      : explain[help]
  return show({
    picture,
    custom: grid,
    heading: arrived
      ? w('You made it!', '到树屋啦！')
      : star
        ? w('To the treehouse!', '去树屋吧！')
        : level
          ? w('A new trail', '再走一条新路')
          : w('Find the star', '先找到星星'),
    text: arrived
      ? w('Pip reached the treehouse with the star.', '皮皮带着星星到达了树屋。')
      : intro + (early ? w(' The golden step is a clue.', ' 金色的格子是第一步提示。') : ''),
    discuss: w(
      'What is one clue you could offer without giving the whole path away?',
      '可以给什么小线索，又不把整条路线说出来？',
    ),
    speak: arrived
      ? ''
      : w('Ask for a hint, watch one move, or ask a grown-up.', '可以要提示、看一步示范，或问问大人。'),
    controls: arrived ? (
      <Advance label={w('Keep going', '继续')} onClick={next} />
    ) : (
      <>
        <button className="choice" onClick={() => say('hint')}>
          <Lightbulb />
          {w('Give me a hint', '给我一点提示')}
        </button>
        <button className="choice" onClick={() => move(hint, true)}>
          <Footprints />
          {w('Show me one move', '示范一步')}
        </button>
        <button className="choice" onClick={() => say('adult')}>
          <MessagesSquare />
          {w('Ask a grown-up', '问问大人')}
        </button>
        <button className="minor" onClick={() => say('rules')}>
          {w('Explain the rules', '再讲讲规则')}
        </button>
        <button className="minor" onClick={() => set(initial(level))}>
          <RotateCcw size={17} />
          {w('Reset trail', '重新走')}
        </button>
      </>
    ),
  })
}
