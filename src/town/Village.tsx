import { useState, useEffect } from 'react'
import { HeartPulse, Hand, Sun, Mail, Check, Send, Sparkles } from 'lucide-react'
import { art, useWords } from './common'
import { Advance, Choices } from './Controls'
import type { SceneProps } from './Story'

export function Concert({ step, show, next, paused }: SceneProps) {
  const w = useWords()
  const [clue, choose] = useState(-1)
  const [beats, tick] = useState(0)
  const [running, play] = useState(false)
  const [ready, decide] = useState(false)
  const [resting, rest] = useState(false)
  const active = running && !paused && step === 1 && beats < 6
  useEffect(() => {
    if (!active) return
    const t = setTimeout(() => tick((n) => n + 1), 3000)
    return () => clearTimeout(t)
  }, [active, beats])
  const labels = [
    w('Hot cheeks', '脸颊发烫'),
    w('Pounding heart', '心跳很快'),
    w('Tight paws', '爪子攥紧'),
  ]
  const signs = [
    w('“My cheeks feel warm!”', '“我的脸好烫呀！”'),
    w('“My heart sounds like a drum!”', '“我的心跳得像在打鼓！”'),
    w('“I’m squeezing my paws so tightly.”', '“我的两只爪子都攥紧了。”'),
  ]
  if (step === 0)
    return show({
      picture: 'stage',
      heading: w('One song to go!', '下一首就到皮皮了！'),
      text:
        clue < 0
          ? w(
              'Pip knows the song by heart. Why is it hard to start? Tap a clue on Pip.',
              '皮皮明明会唱，怎么开不了口？点点他身上的线索。',
            )
          : signs[clue] + w(' Pip can ask for a moment.', ' 皮皮可以先请大家等一等。'),
      overlay: [Sun, HeartPulse, Hand].map((Icon, i) => (
        <button
          key={i}
          className={'signal spot' + i}
          aria-pressed={clue === i}
          aria-label={labels[i]}
          onClick={() => choose(i)}
        >
          <Icon />
        </button>
      )),
      discuss: w(
        'What else might make a heart beat fast? Can the same clue mean two things?',
        '还有什么时候心会跳得很快？同一个信号可能有不同意思吗？',
      ),
      controls: (
        <>
          <div className="bits">
            {labels.map((s, i) => (
              <button key={i} aria-pressed={clue === i} onClick={() => choose(i)}>
                {s}
              </button>
            ))}
          </div>
          <Advance
            disabled={clue < 0}
            label={w('I need a minute.', '我需要停一会儿。')}
            onClick={next}
          />
        </>
      ),
    })
  if (step === 1)
    return show({
      picture: 'stage',
      heading: w('Breathe with a blossom', '跟着小花慢慢呼吸'),
      text: w(
        'Watch the flower open and close three times. Breathe at your own pace or just watch.',
        '看小花开合三次。用舒服的节奏呼吸，也可以只看一看。',
      ),
      overlay: (
        <div className="bloom">
          <img className={active && beats % 2 === 0 ? 'open' : ''} src={art('flower')} alt="" />
          <strong>
            {beats === 6
              ? w('All three!', '三次啦！')
              : !active
                ? w('A quiet moment', '安静一会儿')
                : beats % 2
                  ? w('Breathe out', '慢慢呼气')
                  : w('Breathe in', '轻轻吸气')}{' '}
            · {Math.floor(beats / 2)} / 3
          </strong>
        </div>
      ),
      discuss: w('What can a friend do while Pip takes a moment?', '皮皮休息时，朋友可以怎么陪他？'),
      controls: (
        <>
          {beats < 6 && (
            <button className="primary" onClick={() => play(!running)}>
              {running
                ? w('Pause', '暂停')
                : beats
                  ? w('Continue', '继续')
                  : w('Open the flower', '让小花开放')}
            </button>
          )}
          <button
            className={beats === 6 ? 'primary' : 'choice'}
            onClick={() => {
              play(false)
              next()
            }}
          >
            {w('I’m ready to check in', '我想看看皮皮现在怎么样了')}
          </button>
        </>
      ),
    })
  return show({
    picture: ready ? 'sing' : 'stage',
    heading: w('How shall we start?', '怎么唱出第一句呢？'),
    text: resting
      ? w(
          'Milo keeps your place. You can start when you feel ready.',
          '米洛替你留着位置。准备好了再开始。',
        )
      : ready
        ? w(
            'Milo hums the first note with Pip. Now the next one comes a little easier.',
            '米洛陪皮皮一起哼了第一个音。第二个音，好像容易一点了。',
          )
        : w(
            'Pip can still feel his heart. He gets to choose what happens next.',
            '皮皮还能感觉到心在跳。他可以自己决定下一步。',
          ),
    discuss: w(
      'How would you ask for a moment before answering in class?',
      '上课回答问题前，想多一点时间可以怎么说？',
    ),
    controls: resting ? (
      <Advance label={w('I’m ready now', '现在我准备好了')} onClick={() => rest(false)} />
    ) : ready ? (
      <Advance label={w('Finish the song', '一起唱完这首歌')} onClick={next} />
    ) : (
      <Choices
        items={[
          w('Hum one note together', '请米洛和我一起哼'),
          w('I can start softly', '我想小声唱第一句'),
          w('Give me a little longer', '我还想再等一下'),
        ]}
        pick={(i) => (i === 2 ? rest(true) : i === 0 ? decide(true) : next())}
      />
    ),
  })
}

export function Kites({ step, show, next }: SceneProps) {
  const w = useWords()
  const [a, setA] = useState(-1),
    [b, setB] = useState(-1),
    [reply, echo] = useState(-1)
  const starts = [w('Please stop pulling.', '请别拉了。'), w('Please ask first.', '请先问问我。')]
  const ends = [
    w('I’ll pass it when I’m done.', '我用完会递给你。'),
    w('I’ll cut you a piece.', '我会剪一段给你。'),
  ]
  const sentence = [starts[a], ends[b]].filter(Boolean).join(' ')
  const answer = a === 0 ? w('I’ll stop pulling.', '我先松手。') : w('I’ll ask first.', '我会先问你。')
  const mirror = [
    w('I’ll wait for you to finish.', '我等你用完。'),
    w('I’ll wait for my piece.', '我等你剪一段给我。'),
  ]
  if (step === 0)
    return show({
      picture: 'ribbon',
      heading: w('One ribbon, two paws', '一卷丝带，两双小手'),
      text: w(
        'Pip pulls on Milo’s ribbon. Pick one strip from each row to tell Pip what to stop and what you’ll do.',
        '米洛正在给风筝系尾巴，皮皮伸手就拉。每排挑一条，拼出米洛想说的话。',
      ),
      discuss: w('Can a request sound friendly and still be firm?', '语气可以很友好，意思也很坚定吗？'),
      overlay: sentence && <div className="quote">{sentence}</div>,
      speak: sentence,
      controls: (
        <>
          {[starts, ends].map((row, j) => (
            <div className={'bits ribbons row' + j} key={j}>
              {row.map((s, i) => (
                <button
                  key={i}
                  aria-pressed={(j ? b : a) === i}
                  onClick={() => {
                    if (j) setB(i)
                    else setA(i)
                    echo(-1)
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          ))}
          <Advance label={w('Tell Pip', '说给皮皮听')} disabled={a < 0 || b < 0} onClick={next} />
        </>
      ),
    })
  if (step === 1)
    return show({
      picture: 'ribbon',
      heading: w('What did Pip hear?', '皮皮听明白了吗？'),
      text:
        reply < 0
          ? w('Play Pip now. What did Milo offer to do?', '换你来演皮皮。米洛刚才答应怎么做？')
          : reply === b
            ? w(
                'Pip lets go. They have a plan for sharing the ribbon.',
                '皮皮松开了手。他们商量好了怎么分丝带。',
              )
            : w(
                'Listen again. Is Milo finishing first or cutting a piece?',
                '再听听米洛的话。他说的是等他用完，还是剪一段呢？',
              ),
      overlay: <div className="quote">{sentence}</div>,
      speak: sentence,
      discuss: w('How can Pip check that he heard it right?', '皮皮可以怎样确认自己听懂了？'),
      controls:
        reply === b ? (
          <Advance label={w('Tie the tail', '一起系尾巴')} onClick={next} />
        ) : (
          <Choices items={mirror.map((t) => answer + ' ' + t)} pick={echo} />
        ),
    })
  return show({
    picture: 'kite',
    heading: w('Now it’s your turn', '换个地方试一试'),
    text: w(
      'The kite is up! You start telling the story, but someone keeps interrupting. How can you finish your turn?',
      '风筝飞起来了！你刚想说说怎么做的，就有人一直插话。怎么请对方等一等？',
    ),
    discuss: w(
      'Which words did you keep from the ribbon story? Which did you change?',
      '刚才哪几个词还能用？哪些地方要换掉？',
    ),
    controls: (
      <Choices
        items={[
          w('Please let me finish. Then I’ll listen.', '请先让我说完。等会儿我会听你说。'),
          w('I’ll say it in my own words', '我想自己说一句'),
        ]}
        pick={next}
      />
    ),
  })
}

export function Post({ step, show, next }: SceneProps) {
  const w = useWords()
  const [direct, skip] = useState(false)
  const [open, unfold] = useState(false)
  const [stamp, mark] = useState(-1)
  const reasons = [
    w('They keep calling me a name I don’t like.', '他们一直叫我不喜欢的外号。'),
    w('I feel uncomfortable about the joke.', '这个玩笑让我不舒服。'),
  ]
  if (step === 0)
    return show({
      picture: 'mail',
      heading: w('A letter for whom?', '这封信是给谁的？'),
      text: open
        ? w(
            'The envelope says “Carrot Ears.” Milo wants to be called Milo. What could he do?',
            '信封上写着“胡萝卜耳朵”。米洛想让大家叫他的名字。他可以怎么做？',
          )
        : w(
            'Another blue envelope arrives. Milo recognizes the handwriting but looks worried. Tap the envelope.',
            '又来了一封蓝色的信。米洛认得这个笔迹，却皱起了眉。点开信封看看。',
          ),
      overlay: (
        <button
          className="postcard"
          onClick={() => unfold(true)}
          aria-label={w('Open letter', '打开信封')}
        >
          {open ? w('To Carrot Ears', '收信人　胡萝卜耳朵') : <Mail size={36} />}
        </button>
      ),
      discuss: w(
        'Whose choice is it whether a nickname feels okay?',
        '一个外号好不好听，谁的感受最重要？',
      ),
      controls: open ? (
        <Choices
          items={[
            w('I don’t like that name. Call me Milo.', '我不喜欢这个外号。请叫我米洛。'),
            w('I want Owl’s help right away.', '我想直接找猫头鹰老师。'),
          ]}
          pick={(i) => {
            skip(i === 1)
            next()
          }}
        />
      ) : (
        <Advance label={w('Open the envelope', '打开信封')} onClick={() => unfold(true)} />
      ),
    })
  if (step === 1)
    return show({
      picture: 'mail',
      heading: w('A note for Owl', '给老师寄一封信'),
      text: direct
        ? w(
            'Milo can go straight to Owl. Pick a stamp to tell her what happened.',
            '米洛可以直接去找老师。选一枚邮票，告诉她发生了什么。',
          )
        : w(
            'The nickname comes up again at lunch. Pick a stamp to tell Owl what happened.',
            '午餐时，他们又叫起了这个外号。选一枚邮票，告诉老师发生了什么。',
          ),
      overlay: stamp >= 0 && (
        <div className="quote">
          {reasons[stamp]} {w('Can you come with me?', '你能陪我一起去吗？')}
        </div>
      ),
      discuss: w(
        'If saying it out loud is hard, how could you let someone know?',
        '如果说不出口，还有什么办法让大人知道？',
      ),
      controls: (
        <>
          {reasons.map((r, i) => (
            <button className="choice stamp" key={i} aria-pressed={stamp === i} onClick={() => mark(i)}>
              {i ? <HeartPulse /> : <Mail />}
              {r}
              {stamp === i && <Check />}
            </button>
          ))}
          <Advance disabled={stamp < 0} label={w('Send to Owl', '寄给猫头鹰老师')} onClick={next} />
        </>
      ),
    })
  return show({
    picture: 'owl',
    heading: w('A letter back', '老师回信了！'),
    text: w(
      '“Thank you for telling me. I can help. What would you like the envelope to say?”',
      '“谢谢你告诉我。我愿意帮忙。你希望信封上怎么写呢？”',
    ),
    discuss: w(
      'Who could you go to at school if your first choice was busy?',
      '如果想找的老师正在忙，还可以去找谁？',
    ),
    controls: (
      <>
        <div className="note">
          <Sparkles />
          {w('Please call me Milo.', '请叫我米洛。')}
        </div>
        <button className="primary" onClick={next}>
          <Send />
          {w('Send my reply', '寄出回信')}
        </button>
      </>
    ),
  })
}
