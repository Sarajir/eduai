import { useEffect, useState } from 'react'
import { ArrowLeftRight, Clock, Printer, Star, Shuffle } from 'lucide-react'
import type { SceneProps } from './Story'
import { Advance } from './Controls'
import { useWords, art, title, type Words } from './common'
import { chapters, weeks } from './catalog'

function Timer({ seconds, paused }: { seconds: number; paused: boolean }) {
  const w = useWords()
  const [left, set] = useState(seconds)
  const [playing, play] = useState(false)
  useEffect(() => {
    if (!playing || paused || left === 0) return
    const id = setTimeout(() => set(left - 1), 1000)
    return () => clearTimeout(id)
  }, [playing, paused, left])
  return (
    <button
      className="minor clock"
      onClick={() => {
        if (!left) {
          set(seconds)
          play(true)
        } else play(!playing)
      }}
    >
      <Clock size={18} />
      {left === 0
        ? w('Time! Try again?', '时间到，再演一次？')
        : (playing
            ? w('Pause', '暂停')
            : left === seconds
              ? w('Optional timer', '可选计时')
              : w('Resume', '继续')) +
          ' · ' +
          Math.floor(left / 60) +
          ':' +
          String(left % 60).padStart(2, '0')}
    </button>
  )
}

function prompts(w: Words) {
  return [
    [
      w('A friend talks over you.', '朋友一直打断你。'),
      w('I feel frustrated. I haven’t finished.', '我有点着急，还没说完呢。'),
      w('Please wait for me to finish.', '请等我说完。'),
      w('Okay, I’ll listen. What happened next?', '好，我听着。后来呢？'),
    ],
    [
      w('You forget the next step.', '你突然忘了下一步。'),
      w('I need a moment.', '我想停一会儿。'),
      w('Can you show me one step?', '可以示范一步吗？'),
      w('Yes. Let’s try just the first part.', '好，我们先试第一步。'),
    ],
    [
      w('Someone calls you a name you dislike.', '有人叫你不喜欢的外号。'),
      w('I don’t like that name.', '我不喜欢这个称呼。'),
      w('Please stop. Use my name.', '请停下来，叫我的名字。'),
      w('I hear you. I’ll use your name.', '听到了，我会叫你的名字。'),
    ],
  ]
}
const draw = (old: number) =>
  old < 0 ? Math.floor(Math.random() * 3) : (old + 1 + Math.floor(Math.random() * 2)) % 3
export function Puppets({ step, next, paused, show, previous }: SceneProps) {
  const w = useWords()
  const [place, where] = useState(-1),
    [event, what] = useState(-1)
  const [spoken, say] = useState(0)
  const [swap, flip] = useState(false)
  const places = [
    w('At the bakery', '在蛋糕店'),
    w('At the festival', '在庆典上'),
    w('At the treehouse', '在树屋里'),
  ]
  const s = prompts(w)[event]
  const scene = places[place] + ' · ' + s?.[0]
  const cards = [places[place], s?.[0]]
  const turn = swap ? w('Chick', '小鸡') : w('Frog', '青蛙')
  const friend = swap ? w('Frog', '青蛙') : w('Chick', '小鸡')
  if (step === 0)
    return show({
      picture: 'puppets',
      heading: w('Two cards, one play', '抽两张卡，编一出戏'),
      text: w(
        'Frog and Chick need a story. Flip both cards. Tap again for a different idea.',
        '青蛙和小鸡还没有剧本。翻开两张卡，再点一次可以换卡。',
      ),
      discuss: w(
        'Could the same surprise happen somewhere else?',
        '如果换个地方，这件事还可能发生吗？',
      ),
      controls: (
        <>
          <div className="bits draw">
            {cards.map((t, i) => (
              <button
                key={i}
                aria-pressed={!!t}
                onClick={() => {
                  if (i) what(draw(event))
                  else where(draw(place))
                  say(0)
                  flip(false)
                }}
              >
                <Shuffle size={19} />
                {t || (i ? w('Surprise', '事件卡') : w('Place', '地点卡'))}
              </button>
            ))}
          </div>
          <Advance
            disabled={!s || place < 0}
            label={w('Up goes the curtain', '拉开幕布')}
            onClick={next}
          />
        </>
      ),
    })
  if (step === 1)
    return show({
      picture: swap ? 'swap' : 'puppets',
      heading: w('You play ', '你来演') + turn,
      text:
        scene +
        ' ' +
        w(
          'Try each line out loud or silently, then tap it. Play both parts or invite a friend.',
          '试着说出或默念两句台词，每说一句就点一下。独演或和伙伴一起都可以。',
        ),
      discuss: w(
        'What does the speaker need the listener to understand?',
        '说话的人最想让对方明白什么？',
      ),
      overlay: spoken > 0 && (
        <div className="quote">
          {turn} · {s[spoken]}
        </div>
      ),
      controls: (
        <>
          {[1, 2].map((i) => (
            <button
              key={i}
              className="choice line"
              disabled={i > spoken + 1}
              aria-pressed={spoken >= i}
              onClick={() => say(Math.max(i, spoken))}
            >
              {spoken >= i ? '✓' : i} {s[i]}
            </button>
          ))}
          {spoken === 2 && (
            <Advance label={w('Hear ', '听听') + friend + w('’s reply', '的回答')} onClick={next} />
          )}
          <Timer paused={paused} seconds={90} />
        </>
      ),
    })
  return show({
    picture: 'swap',
    heading: w('Now listen', '轮到你来听'),
    text: s[1] + ' ' + s[2],
    overlay: (
      <div className="quote">
        {friend} · {s[3]}
      </div>
    ),
    speak: s[3],
    discuss: w('Which line helped your partner know what to do?', '哪句话让对方知道接下来可以怎么做？'),
    controls: (
      <>
        <div className="note">
          {swap
            ? w('How did it feel to switch roles?', '换个角色，有什么不一样？')
            : w(
                'Read the reply, then swap puppets and try the scene again.',
                '读一读回应，再和伙伴交换木偶，演一遍同样的情境。',
              )}
        </div>
        {!swap ? (
          <button
            className="primary"
            onClick={() => {
              flip(true)
              say(0)
              previous()
            }}
          >
            <ArrowLeftRight />
            {w('Swap puppets', '交换木偶')}
          </button>
        ) : (
          <Advance label={w('Take a bow', '一起鞠躬')} onClick={next} />
        )}
      </>
    ),
  })
}

function acts(w: Words) {
  return [
    [
      w('A cake falls.', '蛋糕掉了。'),
      w('I feel sad because I made it for you.', '我很难过，因为这是我为你做的。'),
      w('Can we bake one together?', '我们一起再做一个好吗？'),
    ],
    [
      w('Your heart races before a song.', '唱歌前心跳很快。'),
      w('I need a minute.', '我需要停一会儿。'),
      w('I’ll wait right here.', '我会在这里等你。'),
    ],
    [
      w('Someone pulls on your ribbon.', '有人拉你的丝带。'),
      w('Please ask first.', '请先问问我。'),
      w('Can I use it when you’re done?', '你用完可以借我吗？'),
    ],
    [
      w('A nickname bothers you.', '一个外号让你不舒服。'),
      w('Please call me Milo.', '请叫我米洛。'),
      w('Of course, Milo.', '好的，米洛。'),
    ],
    [
      w('You’re lost on the trail.', '你在树林里迷路了。'),
      w('Can you show me the first step?', '能提示我第一步吗？'),
      w('Look for the star.', '先找找星星。'),
    ],
    [
      w('Your boat finishes second.', '你的船晚了一步。'),
      w('Good race! I’ll try again.', '比得真好！下次我还想试试。'),
      w('Let’s race again tomorrow!', '明天再来一场吧！'),
    ],
    [
      w('Your partner keeps interrupting.', '伙伴总是插话。'),
      w('Please let me finish.', '请让我说完。'),
      w('I’m listening.', '我在听。'),
    ],
  ]
}
export function Festival({ step, next, paused, show }: SceneProps) {
  const w = useWords()
  const [favorite, choose] = useState(0)
  const [cue, light] = useState(0)
  const [adult, name] = useState(-1)
  const act = acts(w)[favorite - 1]
  const people = [
    w('A teacher', '老师'),
    w('A grown-up at home', '家里的大人'),
    w('Another trusted adult', '其他信任的大人'),
  ]
  if (step === 0)
    return show({
      picture: 'festival',
      heading: w('Tonight’s big show', '今晚演哪一幕？'),
      text: act
        ? act[0]
        : w(
            'Choose a memory for the lantern festival. You can try any story, even a new one.',
            '小镇要办星灯晚会了！从七张回忆卡里选一幕，没玩过也可以选。',
          ),
      discuss: w('Which line would you like to take home?', '你最想把哪句话带回家？'),
      controls: (
        <>
          <div className="gallery">
            {weeks.slice(0, 7).map((i) => (
              <button
                key={i}
                aria-pressed={i === favorite}
                onClick={() => {
                  choose(i)
                  light(0)
                }}
              >
                <img src={art(chapters[i].image)} alt="" />
                {title(i, w)}
              </button>
            ))}
          </div>
          <Advance label={w('Light the stage', '点亮舞台')} onClick={next} disabled={!act} />
        </>
      ),
    })
  if (step === 1)
    return show({
      picture: 'festival',
      heading: [
        w('Set the scene', '故事开场'),
        w('Your line', '轮到你了'),
        w('A friend replies', '朋友回应'),
      ][cue],
      text: w(
        'Try a 30-second skit. Act, draw or read quietly. Tap for each cue.',
        '试试演一段 30 秒的小剧。可以演、画或默读。点一下，换一句。',
      ),
      overlay: (
        <div className="quote cue" key={cue}>
          {act[cue]}
        </div>
      ),
      speak: act[cue],
      discuss: w('How could your friend answer differently?', '如果你演朋友，还能怎么回答？'),
      controls: (
        <>
          <div className="lights">
            {[0, 1, 2].map((i) => (
              <Star key={i} fill={i <= cue ? '#ffcf57' : 'transparent'} />
            ))}
          </div>
          <Advance
            label={
              [w('I’ll speak', '我来说'), w('Your turn', '请朋友接话'), w('Take a bow', '鞠躬谢幕')][
                cue
              ]
            }
            onClick={() => (cue === 2 ? next() : light(cue + 1))}
          />
          <Timer paused={paused} seconds={30} />
          {cue > 0 && (
            <button className="minor" onClick={() => light(0)}>
              {w('Rehearse again', '再排练一次')}
            </button>
          )}
        </>
      ),
    })
  return show({
    picture: 'lantern',
    heading: w('Keep a little light', '留一盏星灯'),
    text: w(
      'Think of a grown-up you can turn to. Say their name to yourself, then light a star. No need to type a name.',
      '想一位可以求助的大人，在心里说出名字，再点亮一颗星。不用填写名字。',
    ),
    discuss: w(
      'What could you say to start a conversation with that person?',
      '如果明天想找这位大人，可以怎么开口？',
    ),
    controls: (
      <>
        {people.map((p, i) => (
          <button className="choice" aria-pressed={adult === i} key={i} onClick={() => name(i)}>
            <Star fill={adult === i ? '#ffcc55' : 'none'} />
            {p}
          </button>
        ))}
        {adult >= 0 && (
          <>
            <Advance label={w('Light the town', '点亮小镇')} onClick={next} />
            <button className="minor" onClick={() => window.print()}>
              <Printer size={20} />
              {w('Print my keepsake', '打印星灯纪念卡')}
            </button>
            <section className="keepsake">
              <img src={art('lantern')} alt="" />
              <h2>{w('Bridge Town · Lantern Night', '小桥镇 · 星灯庆典')}</h2>
              <h3>{title(weeks[favorite - 1], w)}</h3>
              <p>{act[0]}</p>
              <p>{act[1]}</p>
              <p>{act[2]}</p>
              <p>
                {w('Someone I can turn to', '我可以求助的人')} · {people[adult]}
              </p>
            </section>
          </>
        )}
      </>
    ),
  })
}
