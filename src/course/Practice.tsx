import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import { type Week, art, useWords, weekName } from '../town/common'
import { TownBar } from '../town/Town'
import { chapters } from '../town/catalog'
import { practice } from './scenes'
import { route } from './units'
import { usePractised } from './days'

export function Practice({ week }: { week: Week }) {
  const w = useWords()
  const [params] = useSearchParams()
  const suffix = week === 5 && params.get('hint') === 'early' ? '?hint=early' : ''
  const { hub, paths } = route(week)
  const { name, rounds, image } = practice(week, w)
  const [index, setIndex] = useState(0)
  const [choice, choose] = useState(0)
  const [seen, setSeen] = useState(0)
  const done = index === rounds.length
  usePractised(week, 2, done)
  const current = rounds[Math.min(index, rounds.length - 1)]
  const prompt = done
    ? w(
        'Choose one scene. What would you say in your own words?',
        '挑一个刚才的场景。换成你自己的话，你会怎么说？',
      )
    : current[0]
  const caption = done ? w('Three little scenes', '三个小故事') : name
  const feedback = !done && choice ? current[choice + 1] : ''
  const voice = [caption, prompt, ...(done ? [] : [current[1], current[3]]), feedback].join(' ')
  function move(to: number) {
    choose(0)
    setSeen(0)
    setIndex(to)
  }
  return (
    <main className={'town inside practice week' + week}>
      <TownBar back={hub + suffix} label={weekName(week, w)} read={voice}>
        <button className="bubble" onClick={() => move(0)} aria-label={w('Restart', '重新开始')}>
          <RotateCcw />
        </button>
      </TownBar>
      <div className="studio">
        <section className="spread">
          <div className="artboard">
            <img
              alt=""
              src={art([image, chapters[week].image, chapters[week].last, 'circle'][index])}
            />
            <div className="sceneDots" aria-hidden>
              {rounds.map((_, i) => (
                <span key={i} data-current={i === index}>
                  {i < index ? <Check size={18} /> : i + 1}
                </span>
              ))}
            </div>
          </div>
          <div className="turn">
            <div className="eyebrow">
              {weekName(week, w)} · {w('Lesson 2 · Tuesday', '第 2 课 · 周二')}
            </div>
            <h1>{caption}</h1>
            <p aria-live="polite">{prompt}</p>
            <div className="turn-actions">
              {done ? (
                <>
                  <Link className="primary" to={paths[1] + suffix}>
                    {w('Lesson 3 · Play', '第 3 课 · 玩游戏')} <ArrowRight />
                  </Link>
                  <Link className="choice" to={hub + suffix}>
                    {w('Back to my week', '回到本周')}
                  </Link>
                </>
              ) : (
                <>
                  {[1, 3].map((i) => (
                    <button
                      key={i}
                      className="choice"
                      aria-pressed={i === choice}
                      onClick={() => {
                        choose(i)
                        setSeen(seen | (i === 1 ? 1 : 2))
                      }}
                    >
                      {current[i]}
                    </button>
                  ))}
                  {feedback ? (
                    <>
                      <div className="response" role="status">
                        {feedback}
                      </div>
                      {seen !== 3 && (
                        <small>
                          {w(
                            'Try the other choice too, if you like.',
                            '也可以点另一句，看看会有什么不同。',
                          )}
                        </small>
                      )}
                      <button className="primary" onClick={() => move(index + 1)}>
                        {index < 2 ? w('Next scene', '下一个故事') : w('Look back', '回想一下')}{' '}
                        <ArrowRight />
                      </button>
                    </>
                  ) : (
                    <small>
                      {w('Pick a line. What might happen next?', '选一句，看看接下来会怎样。')}
                    </small>
                  )}
                  {index > 0 && (
                    <button className="minor" onClick={() => move(index - 1)}>
                      {w('Previous scene', '上一个故事')}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export function Challenge({ week, proceed }: { week: Week; proceed: () => void }) {
  const w = useWords()
  const [question, hint, example] = practice(week, w).transfer
  const [level, reveal] = useState(0)
  const parts = [question, hint, example].slice(0, level + 1)
  return (
    <main className={'town inside practice week' + week}>
      <TownBar back={route(week).hub} label={weekName(week, w)} read={parts.join(' ')} />
      <div className="studio">
        <section className="spread">
          <div className="artboard">
            <img alt="" src={art(chapters[week].last)} />
          </div>
          <div className="turn">
            <div className="eyebrow">
              {weekName(week, w)} · {w('Lesson 5 · Friday', '第 5 课 · 周五')}
            </div>
            <h1>{w('What would you do?', '换个地方，你会怎么做？')}</h1>
            <p>{question}</p>
            <div className="turn-actions">
              <small>
                {w(
                  'Say it, draw it or think quietly. No recording.',
                  '可以说、画，或在心里想。这里不录音。',
                )}
              </small>
              <div aria-live="polite">
                {level >= 1 && <div className="response">{hint}</div>}
                {level === 2 && (
                  <div className="response">
                    {w('One idea · ', '一种说法 · ')}
                    {example}
                  </div>
                )}
              </div>
              <button className="primary" onClick={proceed}>
                {w('Make my story card', '去做回顾卡')} <ArrowRight />
              </button>
              {level < 2 && (
                <button className="choice" onClick={() => reveal(level + 1)}>
                  {level ? w('See one idea', '看一种说法') : w('One small hint', '给我一点提示')}
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export function Solo({ week }: { week: Week }) {
  const w = useWords()
  const [index, move] = useState(0)
  const { hub, paths } = route(week)
  const book = chapters[week]
  const steps = {
    1: [
      w(
        'Imagine you saved a strawberry and it rolled away. Make a face or draw one.',
        '想象你留到最后的草莓滚走了。做个表情，或者画一画。',
      ),
      w('Give that face a voice. “I feel … because …”', '给表情配个音。“我感到……因为……”'),
      w('What might you feel if someone found it?', '如果有人找到了草莓，你的心情会变吗？'),
    ],
    2: [
      w(
        'Pretend to play a drum. Notice your shoulders or fingers.',
        '假装你在敲鼓。留意肩膀或者手指的感觉。',
      ),
      w(
        'Let your hands rest. Try a slower beat if you like.',
        '把手放下来休息。想继续的话，试着慢一点。',
      ),
      w('Did anything change? It’s okay if nothing did.', '哪里有变化？没有变化也可以。'),
    ],
    3: [
      w(
        'Your left hand wants to borrow a ribbon. Your right hand is still using it.',
        '左手想借丝带，右手还没用完。两只手来演一演。',
      ),
      w(
        'Ask first. Switch hands and say when the ribbon will be free.',
        '左手先问，换右手回答什么时候能借。',
      ),
      w('What can the left hand try while it waits?', '等一等的时候，左手还能做什么？'),
    ],
    4: [
      w(
        'A puppet is being called a name it dislikes. Imagine a safe place with a trusted adult.',
        '木偶被叫了不喜欢的外号。想一个能找到可信大人的安全地方。',
      ),
      w(
        'Speak for the puppet. “They keep calling me that. I need help.”',
        '替木偶说一句“他们一直这样叫我，我需要帮忙。”',
      ),
      w(
        'Who else can help? No names needed. If this is happening, tell a trusted adult now.',
        '还能找谁？不用说名字。如果这事正在发生，请马上告诉可信的大人。',
      ),
    ],
    5: [
      w(
        'Tap the table twice, clap once, then tap again. Try it once.',
        '轻敲两下桌面，拍一次手，再敲一下。试一次。',
      ),
      w(
        'Imagine a coach. Ask to hear just the tricky part, or ask for time to try alone.',
        '想象有位小教练。告诉他哪一步想再听一次，或者请他等你自己再试。',
      ),
      w('Repeat the rhythm. What could you do on your own?', '再来一遍。哪一步你能自己来？'),
    ],
    6: [
      w(
        'Two fingers race across the table like boats. Pick a finish line.',
        '两根手指变小船，在桌上划一划。找条终点线。',
      ),
      w(
        'Let one arrive first. Say one kind thing as each boat.',
        '让一艘先到。分别替两艘小船说一句友善的话。',
      ),
      w('Switch the winner. Which words would you keep?', '换另一艘先到。哪句话还想留着？'),
    ],
    7: [
      w(
        'One hand is a puppet. It says “I want to listen before I sing.”',
        '一只手演木偶，说“我想先听一会儿再唱。”',
      ),
      w(
        'The other puppet repeats the plan in its own words and asks if it heard right.',
        '换另一只手，用自己的话说一遍，再问“是这样吗？”',
      ),
      w(
        'Did you keep the word “before”? Try swapping the order.',
        '你保留了“先”吗？顺序换了，意思还一样吗？',
      ),
    ],
    8: [
      w(
        'Draw a lantern in the air. Put one phrase from the town inside it.',
        '用手指在空中画一盏灯，装进去一句小镇里学到的话。',
      ),
      w(
        'Imagine a new playground. Act out a time when you might use those words.',
        '想象第一次去一个新操场。什么时候能用上这句话？演一次。',
      ),
      w('Who could you ask if your first plan didn’t work?', '要是第一个办法没用，还能问谁？'),
    ],
  }[week]
  usePractised(week, 4, index === 2)
  return (
    <main className={'town inside practice week' + week}>
      <TownBar back={hub} label={weekName(week, w)} read={steps[index]} />
      <div className="studio">
        <section className="spread">
          <div className="artboard">
            <img alt="" src={art([book.image, practice(week, w).image, book.last][index])} />
          </div>
          <div className="turn">
            <div className="eyebrow">
              {w('Lesson 4 · Thursday', '第 4 课 · 周四')} · {index + 1}/3
            </div>
            <h1>{w('My solo stage', '我的小舞台')}</h1>
            <p role="status">{steps[index]}</p>
            <div className="turn-actions">
              {index < 2 ? (
                <button className="primary" onClick={() => move(index + 1)}>
                  {index === 0 ? w('Try it', '演一演') : w('Think back', '想一想')} <ArrowRight />
                </button>
              ) : (
                <Link className="primary" to={paths[3]}>
                  {w('Lesson 5 · A new challenge', '第 5 课 · 新情境挑战')} <ArrowRight />
                </Link>
              )}
              {index > 0 ? (
                <button className="choice" onClick={() => move(index - 1)}>
                  {w('Back', '上一步')}
                </button>
              ) : (
                <Link className="choice" to={paths[2]}>
                  {w('Try together', '找搭档一起练')}
                </Link>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
