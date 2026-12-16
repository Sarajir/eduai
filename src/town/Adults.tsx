import { WeekDesk } from '../week5/Teacher'
import { chapters, validWeek, weeks } from './catalog'
import { familySteps } from '../data/family'
import { useI18n } from '../i18n/context'
import { useState } from 'react'
import { Link, useParams, useSearchParams, Navigate } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import {
  ArrowRight,
  Check,
  Copy,
  Printer,
  Presentation,
  BookOpen,
  Heart,
  Eye,
  ClipboardList,
} from 'lucide-react'
import { TownBar } from './Town'
import { art, useWords, shareUrl, title, weekName, type Week } from './common'

function Share({ week, suffix }: { week: Week; suffix: string }) {
  const w = useWords()
  const [choice, select] = useState(0)
  const [result, set] = useState('')
  const links =
    week === 5
      ? [
          [w('All activities', '整周'), 'week/5' + suffix],
          [w('Maze', '迷宫'), 'learn/5' + suffix],
          [w('Fireflies', '萤火虫'), 'week/5/fireflies'],
          [w('Family', '家庭任务'), 'week/5/home'],
          [w('Story card', '回顾卡'), 'week/5/card'],
        ]
      : [
          [w('All activities', '整周'), 'week/' + week],
          [w('Student story', '儿童故事'), 'learn/' + week],
          [w('Game', '新游戏'), 'week/' + week + '/game'],
          [w('Home', '家庭任务'), 'week/' + week + '/home'],
          [w('Story card', '回顾卡'), 'week/' + week + '/card'],
          [w('Family activity', '家庭共练'), 'family/' + week],
        ]
  const path = links[choice][1]
  if (location.protocol === 'file:')
    return (
      <section>
        <h2>{w('Offline preview', '离线预览')}</h2>
        <p>
          {w(
            'Play together on this device. To share links or QR codes, open the hosted version.',
            '可以在这台设备上一起体验。分享链接或二维码需要使用网站版本。',
          )}
        </p>
      </section>
    )
  const url = shareUrl(path)
  async function copy() {
    try {
      await navigator.clipboard.writeText(url)
      set('ok')
    } catch {
      set('manual')
    }
  }
  return (
    <div className="sharebox">
      <div>
        <h2>{w('Share this week', '分享本周活动')}</h2>
        <div className="switcher">
          {links.map(([title], v) => (
            <button
              key={String(v)}
              aria-pressed={v === choice}
              onClick={() => {
                select(v)
                set('')
              }}
            >
              {title}
            </button>
          ))}
        </div>
        <div className="addr">
          <input
            aria-label={w('Activity URL', '活动链接')}
            readOnly
            onFocus={(e) => e.target.select()}
            value={url}
          />
          <button onClick={copy}>
            {result === 'ok' ? <Check /> : <Copy />}
            {result === 'ok' ? w('Copied', '已复制') : w('Copy', '复制')}
          </button>
        </div>
        <small>
          {result === 'manual'
            ? w('Select the address to copy it.', '请选择地址并复制。')
            : ['127.0.0.1', 'localhost'].includes(location.hostname)
              ? w(
                  'Local preview. Links work on this computer only.',
                  '本地预览，链接仅在这台电脑上可用。',
                )
              : w('Scan to open. No sign-in needed.', '扫码即可体验，无需登录。')}
        </small>
      </div>
      <QRCodeSVG size={115} value={url} title={w('Activity QR code', '活动二维码')} />
    </div>
  )
}
export function Teacher() {
  const w = useWords()
  const [params, set] = useSearchParams()
  const week = validWeek(params.get('week')) ?? 1
  const book = chapters[week]
  const early = week === 5 && params.get('hint') === 'early'
  const suffix = early ? '?hint=early' : ''
  return (
    <div className="desk">
      <div className="desk-top">
        <h1>{w('Teacher workspace', '教师工作台')}</h1>
        <Link to="/guide">
          {w('Toolkit overview', '原版工具总览')} <ArrowRight size={18} />
        </Link>
      </div>
      <p>
        {w(
          'Choose a story for grades 2–4. Open the matching lesson, classroom screen or family practice.',
          '适合二至四年级。选一周，开始课堂投屏或准备同一主题的家庭练习。',
        )}
      </p>
      <div className="switcher">
        {weeks.map((i) => (
          <button key={i} aria-pressed={week === i} onClick={() => set({ week: String(i) })}>
            {weekName(i, w)} · {title(i, w)}
          </button>
        ))}
      </div>
      <WeekDesk key={week} week={week} />
      {week === 5 ? (
        <>
          <h2>{w('Optional · Present the original maze', '可选拓展 · 原版树屋迷宫')}</h2>
        </>
      ) : (
        <h2>{w('Optional · Original story', '可选拓展 · 原版故事')}</h2>
      )}
      <div className="lesson">
        <img src={art(book.image)} alt="" />
        <section>
          <strong>
            {weekName(week, w)} · {w(...book.focus)}
          </strong>
          <h2>{title(week, w)}</h2>
          <p>{w(...book.guide)}</p>
          {week === 5 && (
            <div className="timing">
              <strong>{w('First move hint', '第一步提示')}</strong>
              <label>
                <input
                  type="radio"
                  name="timing"
                  checked={!early}
                  onChange={() => set({ week: '5' })}
                />
                {w('On request', '主动求助时')}
              </label>
              <label>
                <input
                  type="radio"
                  name="timing"
                  checked={early}
                  onChange={() => set({ week: '5', hint: 'early' })}
                />
                {w('At the start', '开始时显示')}
              </label>
            </div>
          )}
          <div className="desk-actions">
            <Link className="present" to={'/classroom/' + week + suffix}>
              <Presentation />
              {week === 5 ? w('Project maze', '迷宫投屏') : w('Present to class', '课堂投屏')}
            </Link>
            <Link to={'/learn/' + week + suffix}>
              <Eye />
              {w('Preview story', '预览故事')}
            </Link>
            <Link to={'/family/' + week}>
              <Heart />
              {w('Family activity', '家庭共练')}
            </Link>
          </div>
        </section>
      </div>
      <div className="deskgrid">
        <section>
          <h2>{w('Before and after class', '课前与课后')}</h2>
          <Link to={'/generator?week=' + week}>
            <Printer />
            {w('Customize handouts', '自定义练习单')}
            <ArrowRight />
          </Link>
          <Link to={'/program#week-' + week}>
            <BookOpen />
            {w('View the eight-week curriculum', '查看八周课程')}
            <ArrowRight />
          </Link>
          <Link to={'/log?week=' + week}>
            <ClipboardList />
            {w('Record class observations', '记录课堂观察')}
            <ArrowRight />
          </Link>
        </section>
        <Share week={week} suffix={suffix} key={week + suffix} />
      </div>
      <section className="advice">
        <strong>{w('One thing to notice', '本周观察重点')}</strong> · {w(...book.notice)}{' '}
        {w(
          'Record group patterns only. Keep names out of your notes.',
          '只记班级整体表现，不记录姓名。',
        )}
      </section>
    </div>
  )
}
export function Family() {
  const w = useWords()
  const { week } = useParams()
  const { lang } = useI18n()
  const n = validWeek(week)
  if (week && !n) return <Navigate to="/family" replace />
  const steps = familySteps(n ?? 1, lang)
  return (
    <main className={'town inside week' + (week || 1)}>
      <TownBar
        back={week ? '/family' : '/'}
        label={week ? w('Families', '家长') : undefined}
        read={week ? steps.join(' ') : undefined}
      />
      <section className="family">
        <div className="eyebrow">
          <Heart />
          {w('At home · 3 minutes', '家庭共练 · 3 分钟')}
        </div>
        {week ? (
          <>
            <h1>{title(n ?? 1, w)}</h1>
            <ol>
              {steps.map((s, i) => (
                <li key={i}>
                  <span>{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <div className="desk-actions no-print">
              {n !== 5 && (
                <>
                  <Link to={'/week/' + n + '/home'}>{w('Family task', '家庭任务')}</Link>
                  <Link to={'/week/' + n}>{w('Full week', '本周全部活动')}</Link>
                </>
              )}
              {n === 5 && (
                <>
                  <Link to="/week/5/home">{w('Switch roles', '亲子交换日')}</Link>
                  <Link to="/week/5">{w('Full week', '本周全部活动')}</Link>
                </>
              )}
              <Link to={'/learn/' + week} className="present">
                <BookOpen />
                {w('Play together', '一起玩故事')}
              </Link>
              <button onClick={() => window.print()}>
                <Printer />
                {w('Print', '打印')}
              </button>
            </div>
          </>
        ) : (
          <>
            <h1>{w('Try it together', '和孩子一起试试')}</h1>
            <p>
              {w(
                'Pick the story from class. Take a quiet moment after dinner to try one little activity.',
                '选一个课堂故事，晚饭后找个安静的时间一起练一练。',
              )}
            </p>
            {weeks.map((i) => (
              <Link className="choice" key={i} to={'/family/' + i}>
                <img width={68} alt="" src={art(chapters[i].image)} />
                {weekName(i, w)} · {title(i, w)}
                <ArrowRight />
              </Link>
            ))}
          </>
        )}
      </section>
    </main>
  )
}
