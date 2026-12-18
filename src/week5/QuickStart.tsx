import { Link, useSearchParams } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowUpRight, BookOpen, Printer, Tv } from 'lucide-react'
import { useState } from 'react'
import { art, useWords, type Week } from '../town/common'
import { weeks } from '../town/catalog'
import { firstLesson } from '../course/firstLesson'
import { unit, route } from '../course/units'
import { starts } from './lesson'
import './quick.css'

const site = 'https://sarajir.github.io/eduai/teacher'

export function QuickStart({ week, guide = false }: { week: Week; guide?: boolean }) {
  const w = useWords()
  const { names, days, focus, info, safety, image, prep } = unit(week, w)
  const { hub, teacher } = route(week)
  const plan = firstLesson(week, w)
  const [params] = useSearchParams()
  const [short, select] = useState(!guide && params.get('length') === '10')
  const q = (i: number) => hub + '/kit?page=' + i
  const slide = (i: number, condensed = false) =>
    hub + '/slides?slide=' + i + (condensed ? '&length=10' : '')
  const first =
    info?.activity[0] ??
    w(
      'One child describes A from behind the book. The other arranges 1–4 in a square. Ask for a clue before comparing.',
      '建筑师隔着书描述图 A，搭建师用四张卡摆成两行两列。需要时请搭档提示，再对图。',
    )
  const second =
    info?.activity[1] ??
    w(
      'Swap roles for B. Ask “One clue, one step or more time?” Then hand the task back.',
      '交换角色，换图 B。问“你要提示、示范一步，还是再想想？”让搭档自己接着摆。',
    )
  const full = [
    ['0–5', '1–2', w('Open', '开场'), plan.ask],
    ['5–10', '3', w('Model', '示范'), plan.model],
    ['10–15', '4', w('Try', '试一轮'), first],
    ['15–20', '5', w('Switch', '换一换'), second],
    ['20–25', '6–7', w('Close', '收尾'), plan.exit],
  ]
  const brief = [
    ['0–2', '1', w('Ask', '开场'), plan.ask],
    ['2–4', '2', w('Model', '示范'), plan.model],
    ['4–8', '3', w('Try', '练习'), plan.short],
    ['8–10', '4', w('Close', '收尾'), plan.exit],
  ]
  function timeline(rows: string[][], type: string) {
    return (
      <div className={'qsSteps ' + type}>
        {rows.map(([time, num, name, detail]) => (
          <div className="qsRow" key={time}>
            <div>
              <b>
                {time} {w('min', '分')}
              </b>
              <Link to={slide(parseInt(num), type.includes('qsBrief'))}>
                {w('Slide ', '课件 ')}
                {num}
                <ArrowUpRight className="no-print" size={14} />
              </Link>
            </div>
            <p>
              <strong>{name}</strong> {detail}
            </p>
          </div>
        ))}
      </div>
    )
  }
  return (
    <article className={'w5paper quickPage' + (short ? ' shortLesson' : '')}>
      <header>
        BRIDGE TOWN / {w('TEACHER QUICK START', '教师快速上手指南')}
        <span>
          {w('WEEK ' + week, '第 ' + week + ' 周')}
          {!guide && ' · 01 / 08'}
        </span>
      </header>
      <div className="qsHead">
        <img alt="" src={art(image)} />
        <div>
          <small>
            {w('Grades 2–4', '二至四年级')} / {focus}
          </small>
          <h2>{days[0][0]}</h2>
          <p>{plan.goal}</p>
        </div>
      </div>
      <div className="qsPicker no-print">
        <div role="group" aria-label={w('Lesson length', '选择课堂时长')}>
          {[false, true].map((f) => (
            <button key={String(f)} aria-pressed={short === f} onClick={() => select(f)}>
              {f ? w('10 min · no copies', '10 分钟免打印') : w('25 min · full lesson', '25 分钟主课')}
            </button>
          ))}
        </div>
        <Link className="qsGo" to={slide(1, short)}>
          <Tv size={17} />
          {short ? w('10-min slides', '投屏精简课') : w('Open slides', '投屏上课')}
        </Link>
      </div>
      <div className="qsPrep qsLong">
        <h3>{w('Before class', '课前准备')}</h3>
        <p>
          <Link to={q(4)}>{w('p. 4', '第 4 页')}</Link> {plan.setup}
        </p>
        <p>
          <Link to={q(5)}>{w('p. 5', '第 5 页')}</Link>{' '}
          {w(
            'One per child, or draw on scrap paper. Display p. 6. Send p. 7 or the week link home.',
            '每人一张，也可用白纸。第 6 页展示一张，第 7 页每家一张或发本周链接。',
          )}
        </p>
      </div>
      <div className="qsPrep qsBrief no-print">
        <h3>{w('No copies needed', '不用打印')}</h3>
        <p>
          {w(
            'Pair up. Read the opening aloud. Use the four short slides if you like. Children can answer by pointing, drawing or speaking.',
            '同桌结对，读出开场白即可。也可以投屏四张精简课件。允许口述、指认或画图。',
          )}
        </p>
      </div>
      <h3 className="qsLong">
        {w('Teach in 25 minutes', '25 分钟主课')}
        <small>{w('Full script on p. 2', '详细教案见教材第 2 页')}</small>
      </h3>
      <h3 className="qsBrief no-print">{w('Teach in 10 minutes', '10 分钟精简课')}</h3>
      {timeline(full, 'qsLong')}
      {timeline(brief, 'qsBrief no-print')}
      <div className="qsSupport">
        <b>{w('If they get stuck', '学生卡住时')}</b> {plan.rescue}
      </div>
      <div className="qsFast qsLong">
        <h3>{w('Only 10 minutes? No printing needed.', '只有 10 分钟？不用打印。')}</h3>
        <p>
          {w(
            'Open for 2 min, model for 2, try for 4 and close for 2. Replace both card rounds with this activity.',
            '开场 2 分钟，示范 2 分钟，练习 4 分钟，收尾 2 分钟。用下面的练习替代两轮卡片活动。',
          )}
        </p>
        <p>{plan.short}</p>
      </div>
      <div className="qsAfter">
        <h3>{w('Before they leave', '下课前')}</h3>
        <p>
          {w(
            'Invite a spoken answer or a drawing (p. 5 optional). On p. 8 note one thing the class did independently or after a cue. Leave names out.',
            '口头回答或画图均可，也可选做第 5 页一题。第 8 页记一条全班表现，区分独立做到和提示后做到，不记姓名。',
          )}
        </p>
        <p>
          {info?.care[1] ??
            w(
              'Accept a gesture, a drawing or a first round of watching.',
              '可以指认、画图，或先看一轮。',
            )}{' '}
          {safety}
        </p>
      </div>
      <details className="no-print qsMore">
        <summary>{w('More preparation and adaptations', '更多备课细节与不同学习需要')}</summary>
        {prep.map(([title, detail]) => (
          <p key={title}>
            <b>{title}</b> {detail}
          </p>
        ))}
      </details>
      <div className="qsStrip">
        <b>{w('Full deck', '整周课件')}</b>
        {days.map((d, i) => (
          <Link key={i} to={slide(starts[i] + 1)}>
            <strong>
              {names[i]} · {d[1]}
              {w('m', '分')}
            </strong>
            <span>
              {w('Slide ', '课件 ')}
              {['1–7', '8', '9', '10', '11–12'][i]}
            </span>
          </Link>
        ))}
      </div>
      <div className="qsFoot">
        <Link to={teacher}>
          {w('Teacher workspace', '教师工作台')} / sarajir.github.io/eduai/teacher?week={week}
        </Link>
        <Link to={q(3)}>{w('Tue–Fri plans · p. 3', '周二至五详见教材第 3 页')}</Link>
      </div>
    </article>
  )
}
export function GuideIntro() {
  const w = useWords()
  const rows = [
    [
      w('Mon', '周一'),
      '25',
      '1–7',
      w('Model the words, practise in pairs and swap roles.', '示范一句，学生分角色练两轮。'),
      w('Story', '互动绘本'),
    ],
    [
      w('Tue', '周二'),
      '5',
      '8',
      w('Give a new example and compare two responses.', '给一个情境，比较两种说法。'),
      w('Three choices to explore', '三个小情境'),
    ],
    [
      w('Wed', '周三'),
      '8',
      '9',
      w('Rehearse in class. Ask about a choice in the game later.', '课堂演练，游戏留到课后。'),
      w('Game', '主题游戏'),
    ],
    [
      w('Thu', '周四'),
      '3',
      '10',
      w('Demonstrate once. Offer a solo version.', '示范一次，可独自练或找搭档。'),
      w('At home', '生活练习'),
    ],
    [
      w('Fri', '周五'),
      '7',
      '11–12',
      w('Wait for a first attempt. Reveal a clue only as needed.', '先等孩子想，再按需展示线索。'),
      w('New scene & card', '新情境和回顾卡'),
    ],
  ]
  return (
    <article className="w5paper quickPage guideIntro">
      <header>
        BRIDGE TOWN / SAME-WEEK BRIDGE<span>{w('GRADES 2–4', '小学二至四年级')}</span>
      </header>
      <div className="qsHead">
        <img alt="" src={art('guide')} />
        <div>
          <small>{w('8 weeks · 5 lessons per week', '小桥镇 / 八周，每周五课')}</small>
          <h2>{w('Teacher quick start', '教师快速上手指南')}</h2>
          <p>
            {w(
              'Start with Week 1. Each week teaches one skill in class and gives children a chance to try it elsewhere.',
              '第一次用，从第 1 周开始。每周练一项本领，课堂上试一试，回家换个情境再用一次。',
            )}
          </p>
        </div>
      </div>
      <div className="qsEntry">
        <div>
          <h3>{w('Before your first class', '第一次打开平台')}</h3>
          <p>
            {w(
              'Choose a week in the teacher workspace. Open the kit for printouts and project the slides. Use the arrow keys to advance. Children need no accounts or devices in class.',
              '扫码进教师工作台，选周次。点「整周教学包」备材料，点「课堂课件」投屏，用左右键翻页。学生上课不用注册或拿设备。',
            )}
          </p>
          <a href={site}>sarajir.github.io/eduai/teacher</a>
        </div>
        <QRCodeSVG size={78} marginSize={2} value={site} />
      </div>
      <h3>
        {w('What goes where?', '拿到 8 页教学包，哪些要发？')}
        <small>{w('Page numbers refer to the weekly kit.', '下列页码指各周教材。')}</small>
      </h3>
      {[
        [
          w('Keep', '老师留用'),
          w('pp. 1–3, 8', '第 1–3、8 页'),
          w(
            'Quick start, Monday plan, four short practices and class observations.',
            '依次是快速上手、周一教案、四次短练习、课堂观察。',
          ),
        ],
        [
          w('Cut', '小组剪卡'),
          w('p. 4', '第 4 页'),
          w(
            'Cut six cards per sheet. Check your week’s grouping before copying.',
            '每张剪六张卡。先看本周分组，再决定印几份。',
          ),
        ],
        [
          w('Give out', '学生练习'),
          w('p. 5', '第 5 页'),
          w(
            'One per child. Pick one task, or let children draw on plain paper.',
            '每人一份。选一题即可，也可用白纸画。',
          ),
        ],
        [
          w('Display', '全班展示'),
          w('p. 6', '第 6 页'),
          w(
            'Show one poster or write the model sentence on the board.',
            '展示一张海报，或在黑板写下示范句。',
          ),
        ],
        [
          w('Send home', '带回家'),
          w('p. 7', '第 7 页'),
          w(
            'One per family or share the week link. No printer? Use the 10-minute plan.',
            '每家一份或分享整周链接。没打印机可直接上 10 分钟课。',
          ),
        ],
      ].map(([t, n, d]) => (
        <div className="qsIndex" key={n}>
          <b>{t}</b>
          <span>{n}</span>
          <span>{d}</span>
        </div>
      ))}
      <h3>
        {w('One skill across five days', '一节主课，四次短练习')}
        <small>{w('48 classroom minutes · suggested', '建议课内共 48 分钟')}</small>
      </h3>
      <table>
        <thead>
          <tr>
            {[
              w('Day', '日期'),
              w('Min', '分钟'),
              w('Slide', '课件'),
              w('In class', '老师带着做'),
              w('Optional at home', '课后可选'),
            ].map((t) => (
              <th key={t}>{t}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c) => (
                <td key={c}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <h3>{w('After class', '下课后，怎样把活动发给孩子？')}</h3>
      <p>
        {w(
          'In the teacher workspace choose the day. Preview the activity, then copy the link under Share this week or show the QR code. Choose Full week to send one link for all five lessons. Offline, use the paper task.',
          '在教师工作台选日期，先点「儿童预览」。在「分享本周活动」核对日期，再复制链接或展示二维码。选「整周」一次发五课。离线时可用纸质家庭任务。',
        )}
      </p>
      <p className="qsFamily">
        <b>{w('Sample message · ', '家长群示例 · ')}</b>
        {w(
          '“We tried two feelings about the same rainy day. Ask your child what each friend had hoped for. A short chat is enough. No photo or sign-off needed.”',
          '“今天我们聊了同一场雨带来的不同心情。可以问问孩子，两位小伙伴原来各盼着什么？聊两句就好，不用拍照打卡。”',
        )}
      </p>
      <div className="qsSupport">
        {w(
          'If a child passes, offer drawing or watching. Keep private stories out of group discussion. If a child raises a safety concern, follow your school’s safeguarding procedures.',
          '允许孩子旁观、画图或跳过。涉及真实隐私时，停止全班追问，课后单独跟进。出现安全风险时立即按学校保护流程处理。',
        )}
      </div>
      <div className="qsFoot">
        {w(
          'The next eight pages are one sheet per week.',
          '后面八页，每周一张，拿本周那张进教室即可。',
        )}
        <span>BRIDGE TOWN / 01</span>
      </div>
    </article>
  )
}

export function GuideBook() {
  const w = useWords()
  return (
    <>
      <nav className="qsJumps no-print" aria-label={w('Choose a week', '选择周次')}>
        {weeks.map((n) => (
          <Link key={n} to={route(n).hub + '/kit?page=1'}>
            <BookOpen size={16} />
            {w('Week ' + n, '第 ' + n + ' 周')}
          </Link>
        ))}
        {location.protocol !== 'file:' && (
          <a href={import.meta.env.BASE_URL + 'teacher-guides/quick-start-' + w('en', 'zh') + '.pdf'} download>
            {w('Download PDF', '下载 PDF')}
          </a>
        )}
        <button onClick={() => window.print()}>
          <Printer size={16} />
          {w('Print guide', '打印指南')}
        </button>
      </nav>
      <GuideIntro />
      {weeks.map((n) => (
        <QuickStart key={n} week={n} guide />
      ))}
    </>
  )
}
