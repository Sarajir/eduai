import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Printer, Star, GraduationCap, Heart } from 'lucide-react'
import { TownBar } from '../town/Town'
import { useWords, art } from '../town/common'
import { unit, route } from '../course/units'
import { chapters, type Week } from '../town/catalog'
import { hub, paths } from './lesson'
import { Advance } from '../town/Controls'

export function WeekHub({ week }: { week: Week }) {
  const w = useWords()
  const { info, ladder, safety } = unit(week, w)
  const { teacher, paths } = route(week)
  const book = chapters[week]
  const [query] = useSearchParams()
  const cards = info
    ? [
        [w('Mon', '周一'), w(...book.name), w(...book.focus), book.image],
        [w('Wed', '周三'), info.banner[1], info.banner[2], info.image],
        [
          w('Thu', '周四'),
          info.banner[3],
          w('Try three minutes together.', '和家人一起试三分钟。'),
          'sofa',
        ],
        [
          w('Fri', '周五'),
          w('My story card', '我的回顾卡'),
          w('Take a story to class.', '带一个故事回课堂。'),
          'diary',
        ],
      ]
    : [
        [
          w('Mon', '周一'),
          w('Treehouse Trail', '树屋探险'),
          w('Find the star on two trails.', '走两条小路，找星星。'),
          'pip',
        ],
        [
          w('Wed', '周三'),
          w('Firefly Rescue', '萤火虫救援'),
          w('Remember the order of the lights.', '记住花朵亮起来的顺序。'),
          'fireflies',
        ],
        [
          w('Thu', '周四'),
          w('Trade places', '亲子交换日'),
          w('Try three minutes together.', '交换角色，一起练三分钟。'),
          'fold',
        ],
        [
          w('Fri', '周五'),
          w('My story card', '我的回顾卡'),
          w('Bring a clue back to class.', '把一个好办法带回课堂。'),
          'diary',
        ],
      ]
  const prompt = info
    ? w(
        'Start anywhere. Bring a favorite moment back to class.',
        '从你喜欢的活动开始，记住最想分享的一刻。',
      )
    : w(
        'Pick any adventure. Ask for a little help whenever you need it.',
        '想从哪里开始都可以，需要的时候就开口。',
      )
  return (
    <main className="town week5 w5hub">
      <TownBar back="/" read={prompt + cards.map((a) => a[1]).join('。')}>
        <Link className="bubble" to={'/family/' + week}>
          <Heart />
          {w('Family', '家长')}
        </Link>
        <Link className="bubble" to={teacher}>
          <GraduationCap />
          {w('Teachers', '老师')}
        </Link>
      </TownBar>
      <div className="w5welcome">
        <small>{w('BRIDGE TOWN · WEEK ' + week, '小桥镇 · 第 ' + week + ' 周')}</small>
        <h1>{info?.banner[0] ?? w('A little help for Pip', '皮皮的求助冒险')}</h1>
        <p>{prompt}</p>
      </div>
      <nav className="w5books">
        {cards.map(([day, title, body, image], i) => (
          <Link key={i} to={paths[i] + (!i && query.get('hint') === 'early' ? '?hint=early' : '')}>
            <img src={art(image)} alt="" />
            <b>{day}</b>
            <div>
              <h2>{title}</h2>
              <p>{body}</p>
              <span>
                {w('Explore', '出发')} <ArrowRight size={20} />
              </span>
            </div>
          </Link>
        ))}
      </nav>
      <details className="w5helps">
        <summary>{info?.hook[3] ?? w('What can I ask for?', '想求助时，我可以怎么说？')}</summary>
        {ladder.map(([n, s]) => (
          <p key={n}>
            <b>{n}</b> {s}
          </p>
        ))}
        <p>{safety}</p>
      </details>
    </main>
  )
}

export function HomePractice() {
  const w = useWords()
  const [step, to] = useState(0)
  const [choice, pick] = useState(-1)
  const [task, select] = useState(0)
  const items = [
    w('Fold a boat', '折一艘纸船'),
    w('Copy a rhythm', '模仿节奏'),
    w('Draw a path', '画一条小路'),
  ]
  const demos = [
    w(
      'Fold a sheet in half and turn down the two top corners. You can stop at a paper hat.',
      '把纸对折，再把上面两个角往中间折。折到纸帽也可以停下。',
    ),
    w(
      'Tap the table twice, clap once and tap again. Let someone copy.',
      '轻敲两下桌面，拍一次手，再敲一下。请搭档模仿。',
    ),
    w(
      'Draw a path with a turn and a bridge. Invite someone to copy it.',
      '画一条带转弯和小桥的小路，邀请搭档照着画。',
    ),
  ]
  const choices = [
    w('I need a little time.', '我想再试一会儿。'),
    w('Give me one clue.', '请给我一个线索。'),
    w('Show me one step.', '可以示范一步吗？'),
    w('Let’s do it together.', '我们一起做吧。'),
  ]
  const tips = [
    w('Wait quietly, leaving the materials in their hands.', '安静等一会儿，把材料留在对方手里。'),
    w('Point to the tricky part and give one clue. Pause.', '指一指难的地方，只给一条线索就停下。'),
    w('Show just the first action. Hand the task back.', '只示范一个动作，再把任务交回去。'),
    w('Share one action. Ask who would like the next turn.', '一起完成一个动作，再问谁想接着来。'),
  ]
  const title = [
    w('Choose a tiny task', '挑一件小事'),
    w('Your turn to learn', '孩子来学'),
    w('Switch roles', '换大人来学'),
    w('What helped?', '什么帮上了忙？'),
  ][step]
  const text = [
    w(
      'Find a partner and try a task. You can use your own idea, too.',
      '找一位搭档，选个小任务。也可以试试自己想到的事情。',
    ),
    w(
      'Grown-up, ask what would help. Let the child choose or say it their way.',
      '大人先问“怎样帮你合适？”让孩子选一句，或者自己说。',
    ),
    w(
      'Grown-up, try the task and request help. Child, listen and give just what was requested.',
      '大人试着做，并开口求助。孩子听一听，只给对方想要的帮助。',
    ),
    w(
      'Tell each other when you were ready to take over. You can bring one example back to class.',
      '聊聊什么时候你想接回任务。明天可以带一个例子回课堂。',
    ),
  ][step]
  return (
    <main className="town inside week5">
      <TownBar
        back={hub}
        label={w('Week 5', '本周')}
        read={title + ' ' + text + ' ' + (step === 0 ? demos[task] : tips[choice] || '')}
      />
      <div className="studio">
        <div className="spread">
          <div className="artboard">
            <img alt="" src={art('fold')} />
            {choice >= 0 && <div className="quote">{tips[choice]}</div>}
          </div>
          <div className="turn">
            <div className="eyebrow">
              {w('Family · 3 minutes', '家庭任务 · 3 分钟')} {step + 1}/4
            </div>
            <h1>{title}</h1>
            <p>{text}</p>
            <div className="turn-actions">
              {step === 0 ? (
                <>
                  <div className="bits">
                    {items.map((t, i) => (
                      <button aria-pressed={task === i} key={i} onClick={() => select(i)}>
                        {t}
                      </button>
                    ))}
                  </div>
                  <p>{demos[task]}</p>
                </>
              ) : step === 3 ? (
                <Link className="primary" to={paths[3]}>
                  {w('Make my story card', '制作回顾卡')} <ArrowRight />
                </Link>
              ) : (
                <>
                  <b>{items[task]}</b>
                  {choices.map((s, i) => (
                    <button
                      className="choice"
                      key={i}
                      aria-pressed={choice === i}
                      onClick={() => pick(i)}
                    >
                      {s}
                    </button>
                  ))}
                </>
              )}
              {step < 3 ? (
                <Advance
                  disabled={step > 0 && choice < 0}
                  label={
                    [
                      w('Start together', '一起开始'),
                      w('Switch roles', '交换角色'),
                      w('Talk together', '聊一聊'),
                    ][step]
                  }
                  onClick={() => {
                    to(step + 1)
                    pick(-1)
                  }}
                />
              ) : (
                <Link className="choice" to={hub}>
                  {w('Back to activities', '回到本周')}
                </Link>
              )}
              {step > 0 && (
                <button
                  className="minor"
                  onClick={() => {
                    to(step - 1)
                    pick(-1)
                  }}
                >
                  {w('Back', '上一步')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export function Reflection({ week }: { week: Week }) {
  const w = useWords()
  const { hub } = route(week)
  const { info } = unit(week, w)
  const qs = info ? [info.q1, info.q2, info.q3] : null
  const [answers, set] = useState([-1, -1, -1])
  const [made, finish] = useState(false)
  const prompts = qs
    ? qs.map((q) => q[0])
    : [
        w('I tried…', '我试了……'),
        w('It helped to…', '帮到我的办法是……'),
        w('Next time…', '下一次，我想……'),
      ]
  const options = qs
    ? qs.map((q) => q.slice(1))
    : [
        [
          w('a maze', '走迷宫'),
          w('a light pattern', '记灯光顺序'),
          w('a task together', '和搭档完成任务'),
          w('something in class', '课堂上的挑战'),
        ],
        [
          w('take more time', '给自己一点时间'),
          w('watch again', '再看一次'),
          w('ask for a clue', '要一条提示'),
          w('see one step', '看一步示范'),
          w('work together', '一起做'),
        ],
        [
          w('I’ll explain where I’m stuck.', '说清卡在哪里。'),
          w('I’ll ask for one step.', '只问下一步。'),
          w('I’ll try my own idea.', '先试试我的想法。'),
        ],
      ]
  const lines = answers.map((x, i) => prompts[i] + w(' ', ' ') + (options[i][x] || ''))
  return (
    <main className="town inside week5 w5reflection">
      <TownBar back={hub} label={w('Week ' + week, '本周')} read={lines.join(' ')} />
      <section className="family">
        <div className="eyebrow">
          <Star /> {w('WEEK ' + week + ' · MY STORY', '第 ' + week + ' 周 · 我的冒险')}
        </div>
        <h1>{w('My story card', '我的回顾卡')}</h1>
        {made ? (
          <>
            <img className="w5souvenir" src={art(info?.image ?? 'diary')} alt="" />
            {lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>{info?.family[2] ?? w('What did I do next on my own?', '后来，我自己又做了什么？')}</p>
            <div className="w5blank" />
            <div className="desk-actions no-print">
              <button className="present" onClick={() => window.print()}>
                <Printer />
                {w('Print or save PDF', '打印或存为 PDF')}
              </button>
              <button onClick={() => finish(false)}>{w('Change answers', '重新选择')}</button>
              <Link to={hub}>{w('Week 5', '回到本周')}</Link>
            </div>
          </>
        ) : (
          <>
            <p>
              {w(
                'Pick one per row. Tell the story or print it. Your choices stay on this page.',
                '每组选一项，讲给老师听或打印带走。选择只留在这个页面。',
              )}
            </p>
            {options.map((row, i) => (
              <fieldset key={i}>
                <legend>{prompts[i]}</legend>
                {row.map((t, j) => (
                  <button
                    key={j}
                    aria-pressed={answers[i] === j}
                    onClick={() => set(answers.map((x, k) => (k === i ? j : x)))}
                  >
                    {t}
                  </button>
                ))}
              </fieldset>
            ))}
            <Advance
              disabled={answers.includes(-1)}
              label={w('Make a keepsake', '生成星星回顾卡')}
              onClick={() => finish(true)}
            />
          </>
        )}
      </section>
    </main>
  )
}
