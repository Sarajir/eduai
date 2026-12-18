import { QuickStart, GuideBook } from './QuickStart'
import { schedule, debrief } from '../course/days'
import { useSearchParams, Link } from 'react-router-dom'
import { Printer } from 'lucide-react'
import { TownBar } from '../town/Town'
import { useWords, art, shareUrl } from '../town/common'
import { unit, route } from '../course/units'
import { type Week } from '../town/catalog'
import { QRCodeSVG } from 'qrcode.react'
import { useI18n } from '../i18n/context'
import { familySteps } from '../data/family'

function Blocks({ pattern }: { pattern: string }) {
  return (
    <div className="w5blocks">
      {Array.from(pattern).map((c, i) => (
        <b key={i} className={'piece' + c}>
          {c}
        </b>
      ))}
    </div>
  )
}

export function Kit({ week = 5 }: { week?: Week }) {
  const { hub, teacher } = route(week)
  const w = useWords(),
    { lang } = useI18n()
  const [params, search] = useSearchParams()
  const { days, main, ladder, safety, motto, focus, watch, names, cases, info } = unit(week, w)
  if (params.get('guide') === 'all')
    return (
      <main className="town week5 w5kit">
        <TownBar back={teacher} label={w('Teacher', '教师端')}>
          <Link className="bubble" to={hub + '/kit?page=1'}>
            {w('This week', '本周指南')}
          </Link>
        </TownBar>
        <GuideBook />
      </main>
    )
  const titles = [
    w('Teacher quick start', '教师快速上手'),
    names[0] + ' · ' + days[0][0],
    w('Four short practices', '四次短练习'),
    info
      ? w('Cut apart · Activity cards', '剪一剪 · 活动卡')
      : w('Cut apart · Builder cards', '剪一剪 · 搭建卡'),
    w('My practice sheet', '我的练习单'),
    info ? focus : w('What could help me?', '我需要怎样的帮助？'),
    w('Bring it home', '本周家庭任务'),
    w('Observation guide', '课堂观察与下一步'),
  ]
  const chosen = Number(params.get('page')) || 0
  const page = titles[chosen - 1] ? chosen : 0
  const link =
    location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname)
      ? ''
      : shareUrl('week/' + week)
  const parts = [
    <QuickStart key={'intro-' + week} week={week} />,
    <>
      {main.map(([time, head, say, reply]) => (
        <section key={time}>
          <h3>
            {time} min {head}
          </h3>
          <p>{say}</p>
          <aside>{reply}</aside>
        </section>
      ))}
      <p>{motto}</p>
    </>,
    <>
      {days.slice(1).map(([title, time, start, last], i) => (
        <section key={title}>
          <h3>
            {names[i + 1]} · {title} {time} min
          </h3>
          <p>{start}</p>
          {i === 0 &&
            cases.map(([, s, r]) => (
              <div className="w5case" key={s}>
                {s} → {r}
              </div>
            ))}
          {!info && i === 1 && (
            <p>
              {w(
                'Compare “Figure it out,” “I’ll finish it,” and “What repeats in the first two shapes?”',
                '比较“你自己想”“我替你画完”“前两个图形是怎么重复的？”',
              )}
            </p>
          )}
          {!info && i === 3 && (
            <p>
              {w(
                'Place a bird, a leaf and a star in one row. Only the middle spot is known. The star sits there.',
                '小鸟、星星、树叶排一行。只知道星星在中间，能确定唯一顺序吗？',
              )}
            </p>
          )}
          <aside>{last}</aside>
        </section>
      ))}
    </>,
    info ? (
      <>
        <p>{info.activity[0]}</p>
        <div className="w5cut bridgeCut">
          {info.cut.map((c, i) => (
            <div key={c}>
              <img src={art(['flower', 'star', 'bunny', 'house', 'fox', 'tree'][i])} alt="" />
              {c}
            </div>
          ))}
        </div>
        <aside>{info.activity[1]}</aside>
        <p>{info.activity[2]}</p>
      </>
    ) : (
      <>
        <p>
          {w(
            'Cut on dashed lines. Only the architect sees the top two cards. Give the builder the four pieces below. Match a two-by-two grid. Swap for B.',
            '沿虚线剪开。建筑师保管上方两张图样卡，搭建师拿下方四张图形卡，摆成两行两列。第二轮换图 B 并互换角色。',
          )}
        </p>
        <div className="w5cut">
          {['1234', '3421'].map((pattern, i) => (
            <div key={i}>
              {i ? 'B' : 'A'}
              <Blocks pattern={pattern} />
            </div>
          ))}
          {'1234'.split('').map((n) => (
            <div key={n}>
              <Blocks pattern={n} />
            </div>
          ))}
        </div>
        <aside>
          {w(
            'Use the numbers if the colors are hard to see. No scissors? Copy each pattern and number four scraps of paper.',
            '黑白打印或不易辨色时可以用数字。没有剪刀就抄下图样，在四张小纸片上编号。',
          )}
        </aside>
      </>
    ),
    <>
      {(info
        ? info.worksheet
        : [
            w('What part could you do already?', '哪一步你已经会了？'),
            w('Circle or draw the part that was tricky.', '圈出或画出你卡住的地方。'),
            w('What did you do after the clue?', '得到线索后，你自己做了什么？'),
          ]
      ).map((q, i) => (
        <section key={q}>
          <h3>
            {i + 1} · {q}
          </h3>
          <div className="w5blank" />
        </section>
      ))}
      <div className="w5ticket">
        <h3>{w('Cut here · Exit ticket', '沿线剪下 · 离堂小条')}</h3>
        <p>{motto}</p>
        <p>{ladder.map((a) => '□ ' + a[0]).join(' ')}</p>
        <div className="w5blank" />
      </div>
    </>,
    <>
      <p>
        {info
          ? motto
          : w('Start anywhere. Change your mind whenever you need to.', '从任意一项开始，想换就换。')}
      </p>
      <div className="w5poster">
        {ladder.map(([a, b], i) => (
          <section key={a}>
            <img src={art(['star', 'bunny', 'flower', 'fox', 'house'][i])} alt="" />
            <div>
              <h3>{a}</h3>
              <p>{b}</p>
            </div>
          </section>
        ))}
      </div>
      <aside>{safety}</aside>
    </>,
    <>
      <div className="w5intro">
        <img src={art(info ? 'sofa' : 'fold')} alt="" />
        <div>
          <h3>{focus}</h3>
          <p>{motto}</p>
          <p>
            {schedule(week, w)
              .map((c) => c.day + ' · ' + c.name)
              .join(' / ')}
          </p>
        </div>
      </div>
      {(info
        ? [w('Choose one · ', '任选一项 · ') + info.items.join(' / '), ...info.family.slice(0, 2)]
        : familySteps(5, lang)
      ).map((line, i) => (
        <p key={line}>
          {i + 1} {line}
        </p>
      ))}
      <aside>
        {info
          ? w(
              'Try one activity in three minutes, with or without a device. A class example works too.',
              '任选一项，三分钟即可，不需要屏幕。也可以回顾课堂上的例子。',
            )
          : w(
              'No screen? Tap three objects in order and invite your child to copy. Offer a slower repeat or just the next object.',
              '不用屏幕也能玩。依次轻敲三样物品，请孩子模仿。按需要慢放或只提示下一个。',
            )}
      </aside>
      {link && (
        <div className="w5qr">
          <QRCodeSVG size={80} value={link} />
          {link}
        </div>
      )}
      <div className="w5ticket">
        <h3>{w('Friday · Take a question back', '周五 · 带回课堂')}</h3>
        <p>
          {info
            ? info.family[2]
            : w(
                'Which clue helped you continue? Draw or tell a story from home or school. No names needed.',
                '哪条线索让你能继续？画下来，或讲一件家里、学校发生的事。不用写姓名。',
              )}
        </p>
        <div className="w5blank" />
      </div>
    </>,
    <>
      <p>
        {w(
          'Mark a class pattern only. Leave blank if no opportunity occurred. Use the suggestion for one short follow-up.',
          '只记录班级整体表现。没有观察机会就留空。先选一项做下次短练习。',
        )}
      </p>
      <aside>
        {w('After the game · ', '游戏后的追问 · ')}
        {debrief(week, w)}
      </aside>
      {watch.map(([item, tip]) => (
        <section key={item}>
          <h3>{item}</h3>
          <p>
            {w(
              '□ Not seen yet  □ With a cue  □ Independently',
              '□ 暂未观察到  □ 提示后做到  □ 独立做到',
            )}
          </p>
          <aside>{tip}</aside>
        </section>
      ))}
      <h3>{w('What will I change next time?', '下次准备调整什么？')}</h3>
      <div className="w5blank" />
      <p>
        {info
          ? info.challenge[3]
          : w(
              'Asking for help is a skill. Do not score children by the number of hints used.',
              '求助本身就是能力，不用提示次数给孩子打分。',
            )}
      </p>
    </>,
  ]
  return (
    <main className="town week5 w5kit">
      <TownBar back={teacher} label={w('Teacher', '教师端')}>
        <button className="bubble" onClick={() => window.print()}>
          <Printer />
          {page ? w('Print page', '打印本页') : w('Print kit', '打印整套')}
        </button>
      </TownBar>
      <div className="w5tools no-print">
        <select
          aria-label={w('Choose material', '选择教材')}
          value={page}
          onChange={(e) => search({ page: e.target.value }, { replace: true })}
        >
          <option value={0}>{w('Full kit · 8 pages', '整套教材 · 8 页')}</option>
          {titles.map((s, i) => (
            <option value={i + 1} key={s}>
              {i + 1} · {s}
            </option>
          ))}
        </select>
        <Link to={hub + '/kit?guide=all'}>{w('All quick starts', '全八周指南')}</Link>
        <Link to={hub + '/slides'}>{w('Class slides', '课件')} →</Link>
      </div>
      {page === 1 && (
        <div className="qsJumps no-print">
          <Link to={hub + '/kit'}>{w('Full teaching kit', '整周教学包')}</Link>
          <Link to={hub + '/kit?page=4'}>{w('Cards · p. 4', '活动卡 · 第 4 页')}</Link>
          <Link to={hub + '/kit?page=5'}>{w('Worksheet · p. 5', '练习单 · 第 5 页')}</Link>
          <Link to={hub + '/kit?page=7'}>{w('Home · p. 7', '家庭任务 · 第 7 页')}</Link>
        </div>
      )}
      {parts.map((body, i) =>
        page && page !== i + 1 ? null : i === 0 ? (
          body
        ) : (
          <article className="w5paper" key={i}>
            <header>
              BRIDGE TOWN / {w('WEEK ' + week, '第 ' + week + ' 周')} <span>0{i + 1} / 08</span>
            </header>
            <h2>{titles[i]}</h2>
            {body}
          </article>
        ),
      )}
    </main>
  )
}
