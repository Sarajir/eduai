import { schedule, debrief } from '../course/days'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Clock,
  Presentation,
  Printer,
  ArrowRight,
  ChevronRight,
  ClipboardCheck,
  BookOpen,
} from 'lucide-react'
import { route, unit } from '../course/units'
import type { Week } from '../town/catalog'
import { starts } from './lesson'
import { useWords, art } from '../town/common'

export function WeekDesk({ week }: { week: Week }) {
  const { hub } = route(week)
  const w = useWords()
  const [params, set] = useSearchParams()
  const { names, days, focus, main, cases, prep, watch, info, image } = unit(week, w)
  const day = Math.max(0, names.map((_, i) => String(i)).indexOf(params.get('day') || '0'))
  const [grades, record] = useState<number[]>([-1, -1, -1, -1])
  const labels = [
    w('Not seen yet', '暂未观察到'),
    w('With a cue', '提示后做到'),
    w('On their own', '独立做到'),
  ]
  const first = grades.findIndex((n) => n === 0 || n === 1)
  const tip =
    first >= 0
      ? watch[first][1]
      : grades.every((n) => n === 2)
        ? w(
            'Try a different subject next week. Let students decide how much support they want.',
            '下周换一门学科，请孩子自己决定需要哪种支持。',
          )
        : ''
  const written = grades
    .map((n, i) => (n < 0 ? '' : watch[i][0] + ' · ' + labels[n]))
    .filter(Boolean)
    .join(' / ')
  const [title, min, task, follow] = days[day]
  const child = schedule(week, w, params.get('hint') === 'early')[day]
  const prompts = [
    w(
      'Where did the character have a choice? Stop there before showing the ending.',
      '故事里，主角在哪一步需要做选择？讲到这里先停下，让孩子猜猜。',
    ),
    w(
      'Invite two ways to respond. Ask what each one might change.',
      '让孩子试两种说法，再问一句“接下来有什么不一样？”',
    ),
    debrief(week, w),
    w(
      'Offer a solo rehearsal. A fictional example is enough.',
      '可以独自演一遍，也可以和家人练。允许用虚构的例子。',
    ),
    w(
      'Try the new scene before offering a hint. Note what the class did independently and with help.',
      '先给新情境，留时间让孩子尝试，再按需提示。分开记录全班自主想到的办法和提示后想到的办法。',
    ),
  ]
  return (
    <section className="w5desk">
      <div className="w5hero">
        <img src={art(image)} alt="" />
        <div>
          <strong>{w('WEEK ' + week + ' / GRADES 2–4', '第 ' + week + ' 周 / 二至四年级')}</strong>
          <h2>{focus}</h2>
          <p>
            {w(
              '25 minutes on Monday, then four short practices. Keep the games for home.',
              '周一主课 25 分钟，接着四次短练习。课堂练表达，回家玩游戏。',
            )}
          </p>
          <div className="desk-actions">
            <Link className="present" to={hub + '/kit?page=1'}>
              <Clock />
              {w('Teacher quick start', '教师快速上手')}
            </Link>
            <Link to={hub + '/slides'}>
              <Presentation />
              {w('Teach with slides', '课堂课件')}
            </Link>
            <Link to={hub + '/kit'}>
              <Printer />
              {w('Print kit', '整周教学包')}
            </Link>
          </div>
        </div>
      </div>
      <div className="qsWelcome">
        <BookOpen size={21} />
        <div>
          <strong>{w('First time here?', '第一次用？')}</strong>{' '}
          {w(
            'Open this week’s guide for a script, a print list and a 10-minute option.',
            '先看本周第一页，照着开场白就能上课。也有 10 分钟免打印方案。',
          )}
        </div>
        <Link to={hub + '/kit?guide=all'}>
          {w('Eight-week guide', '八周使用指南')} <ArrowRight size={16} />
        </Link>
      </div>
      <div className="w5days">
        {names.map((n, i) => (
          <button
            key={i}
            aria-pressed={i === day}
            onClick={() => {
              params.set('day', String(i))
              set(params, { replace: true })
            }}
          >
            {n} <small>{days[i][1]} min</small>
          </button>
        ))}
      </div>
      <article className="w5plan">
        <div>
          <h2>
            {title} · {min} min
          </h2>
          <p>{task}</p>
        </div>
        <Link to={hub + '/slides?slide=' + (starts[day] + 1)}>
          {w('Present this part', '投屏这一节')} <ChevronRight />
        </Link>
      </article>
      {!day &&
        main.map(([time, label, line, response], i) => (
          <details key={time}>
            <summary>
              <strong>{time} min</strong> {label}
            </summary>
            <p>{line}</p>
            <p>{response}</p>
            <Link to={hub + '/slides?slide=' + [1, 3, 4, 5, 6][i]}>
              {w('Show slide', '打开对应课件')} →
            </Link>
          </details>
        ))}
      {day === 1 &&
        cases.map(([name, story, say]) => (
          <details key={name}>
            <summary>
              {name} · {story}
            </summary>
            <p>{say}</p>
          </details>
        ))}
      <div className="w5aside">{follow}</div>
      <div className="teacherLink">
        <div>
          <strong>
            {w('Class to home · Lesson ', '课后衔接 · 第 ')}
            {day + 1}
            {w('', ' 课')}
          </strong>
          <p>{prompts[day]}</p>
        </div>
        <Link to={child.to}>
          {w('Preview · ', '儿童预览 · ')}
          {child.name} <ArrowRight size={18} />
        </Link>
      </div>
      <div className="w5nav">
        <Link to={hub + '/kit?page=' + [4, 3, 3, 7, 5][day]}>
          <BookOpen />
          {
            [
              info ? w('Class cards', '活动卡') : w('Builder cards', '搭建卡'),
              w('Case cards', '情境卡'),
              w('Response guide', '回应指南'),
              w('Family sheet', '家庭任务单'),
              w('Student sheet', '学生练习单'),
            ][day]
          }
        </Link>
        <Link to={hub + '/kit?page=6'}>{w('Poster', '课堂海报')}</Link>
        <Link to={hub + (params.get('hint') === 'early' ? '?hint=early' : '')}>
          {w('Student activities', '儿童本周活动')} <ArrowRight />
        </Link>
      </div>
      <details>
        <summary>{w('Adapt for different learners', '不同学习需要的调整')}</summary>
        <p>{prep[4][1]}</p>
        <p>
          {info
            ? w(
                'No printer? Read the six cards on screen or copy them by hand.',
                '没有打印机？展示第 4 页或手抄六张卡即可。',
              )
            : w(
                'No printer? Draw the two patterns on scrap paper. Use four marked squares. A partner can describe each piece for a student who cannot see the picture.',
                '没有打印机就手绘两张图和四张方卡。看不清图时，请同伴逐块描述。',
              )}
        </p>
      </details>
      <details key={day === 4 ? 'friday' : 'other'} open={day === 4}>
        <summary>
          <ClipboardCheck />
          {w('Class observations & next steps', '班级观察与下一步')}
        </summary>
        <p>
          {w(
            'Select what you saw most often. No names. Review your notes in the log before saving.',
            '选择班级最常见的表现，不记姓名。带入日志后可编辑并保存。',
          )}
        </p>
        {watch.map(([q], i) => (
          <label className="w5row" key={i}>
            {q}
            <select
              value={grades[i]}
              onChange={(e) => record(grades.map((v, j) => (i === j ? Number(e.target.value) : v)))}
            >
              <option value={-1}>{w('Skip', '留空')}</option>
              {labels.map((t, n) => (
                <option key={n} value={n}>
                  {t}
                </option>
              ))}
            </select>
          </label>
        ))}
        {tip && <div className="w5aside">{tip}</div>}
        <Link className="w5nav" to={'/log?week=' + week} state={{ observations: written, tip }}>
          {w('Review in log', '带入第 ' + week + ' 周日志')} →
        </Link>
      </details>
    </section>
  )
}
