import { chapters, type Week } from '../town/catalog'
import { type Words, title } from '../town/common'
import { lesson } from '../week5/lesson'
import { week1 } from './week1'
import { week2 } from './week2'
import { week3 } from './week3'
import { week4 } from './week4'
import { week6 } from './week6'
import { week7 } from './week7'
import { week8 } from './week8'
const sources = { 1: week1, 2: week2, 3: week3, 4: week4, 6: week6, 7: week7, 8: week8 }
export function route(week: Week) {
  const hub = '/week/' + week
  return {
    hub,
    teacher: '/teacher?week=' + week,
    paths: [
      '/learn/' + week,
      hub + (week === 5 ? '/fireflies' : '/game'),
      hub + '/home',
      hub + '/card',
    ],
  }
}
export function unit(week: Week, w: Words) {
  const { names } = lesson(w)
  const book = chapters[week]
  const info = week === 5 ? null : sources[week](w)
  if (!info) return { ...lesson(w), info, image: 'builders' }
  const { banner, hook, care, activity, mid, transfer, challenge, family } = info
  const focus = w(...book.focus),
    motto = hook[3],
    safety = care[0]
  const moves = [info.move1, info.move2, info.move3, info.move4]
  const ladder = moves.map(([a, b]) => [a, b])
  const watch = moves.map(([a, , b]) => [a, b])
  const cases = [info.story1, info.story2, info.story3]
  const prep = [
    [w('01 · Listen for', '01 · 本周观察'), w(...book.notice)],
    [
      w('02 · Prepare', '02 · 准备材料'),
      week === 7
        ? w(
            'One sheet of page 4 per three pairs. Match the letters. Copy p. 5 per child and display p. 6.',
            '每三对同桌共用一份第 4 页，按字母配对。每人一份第 5 页，展示第 6 页。',
          )
        : week === 8
          ? w(
              'One sheet of page 4 for three stations. Copy p. 5 per child and display p. 6.',
              '三个展台共用一份第 4 页。每人一份第 5 页，展示第 6 页。',
            )
          : w(
              'One copy of page 4 per group. Cut six cards. Copy page 5 per student. Display page 6.',
              '每组一份第 4 页，剪出六张卡。每人一份第 5 页，展示第 6 页。',
            ),
    ],
    [w('03 · Rehearse', '03 · 试讲'), hook[0] + ' ' + hook[2]],
    [w('04 · Try this line', '04 · 示范句'), motto],
    [w('05 · Make room for choice', '05 · 支持不同需要'), care[1]],
  ]
  const main = [
    [
      '0–5',
      w('Story · slides 1–2', '故事 · 课件 1–2'),
      hook[0] +
        ' ' +
        w('Read both lines. What changes for the listener?', '读出两句话，听的人会觉得哪里不一样？'),
      hook[1] + ' → ' + hook[2],
    ],
    [
      '5–10',
      w('Model · slide 3', '示范 · 课件 3'),
      w(
        'Point to each move and model it aloud. Invite a partner to change one phrase.',
        '依次指向海报上的动作并示范。请搭档换成自己的说法。',
      ),
      motto,
    ],
    ['10–15', banner[4] + w(' · slide 4', ' · 课件 4'), activity[0], activity[2]],
    ['15–20', w('New role · slide 5', '再试一次 · 课件 5'), activity[1], care[1]],
    [
      '20–25',
      w('Wrap up · slides 6–7', '离堂 · 课件 6–7'),
      w(
        'Draw or complete one answer on page 5. Invite a volunteer to share. Send home page 7.',
        '在第 5 页选一题写或画。自愿分享，带第 7 页回家。',
      ),
      w(...book.notice),
    ],
  ]
  const days = [
    [
      banner[4],
      '25',
      hook[0] + ' ' + activity[0],
      w('At home · ', '回家玩') + title(week, w) + ' · ' + info.storyPrompt,
    ],
    [
      info.tuesday[0],
      '5',
      w(
        '1 min to recall, 3 min in pairs, 1 min to share. ',
        '回想 1 分钟，两人练 3 分钟，分享 1 分钟。',
      ) + info.tuesday[1],
      info.tuesday[2],
    ],
    [
      mid[0],
      '8',
      '2 min · ' + mid[1] + '  4 min · ' + mid[2] + '  2 min · ' + mid[3],
      w('At home · ', '回家玩') + banner[1] + ' · ' + banner[2],
    ],
    [
      transfer[0],
      '3',
      transfer[1] +
        ' ' +
        w(
          'Give pairs one minute each, then invite one example.',
          '每人试 1 分钟，最后 1 分钟自愿分享。',
        ),
      w('At home · ', '回家试试') + banner[3] + ' · ' + family[2],
    ],
    [
      challenge[0],
      '7',
      '3 min · ' +
        challenge[1] +
        ' ' +
        w(
          'Wait before the clue. Spend 2 min comparing responses and 2 min on a story card or drawing.',
          '先观察再给线索。2 分钟比较回应，2 分钟做回顾卡或画画。',
        ),
      w('Clue · ', '线索 · ') + challenge[2] + ' ' + challenge[3],
    ],
  ]
  return {
    info,
    image: info.image,
    focus,
    motto,
    safety,
    prep,
    days,
    main,
    watch,
    ladder,
    cases,
    names,
  }
}
export function slidesFor(week: Week, w: Words) {
  const { info, ladder, cases } = unit(week, w)
  if (!info) return null
  const { image, banner, hook, activity, mid, transfer, challenge, family } = info
  const { image: first, last } = chapters[week]
  return [
    [banner[4], image, hook[0], w('What do you notice?', '你注意到了什么？')],
    [
      w('Hear the difference', '听听有什么不同'),
      first,
      hook[1],
      hook[2],
      w('What changed?', '哪里变了？'),
    ],
    [w('Words to try', '换我试一试'), 'menu', ...ladder.map((a) => a.join(' · '))],
    [banner[4], image, activity[0]],
    [w('Try a twist', '换个角度'), last, activity[1], activity[2]],
    [w('One line to keep', '带走一句话'), 'diary', hook[3], info.worksheet[0]],
    [
      title(week, w),
      first,
      w('Play at home or use today’s story.', '在家玩一次，也可以回想课堂故事。'),
      info.storyPrompt,
    ],
    [info.tuesday[0], last, ...cases.map((a) => a[1]), info.tuesday[1]],
    [mid[0], image, ...mid.slice(1)],
    [transfer[0], 'sofa', transfer[1], family[2]],
    [challenge[0], 'circle', challenge[1], w('What could you do?', '你会怎么做？')],
    [
      banner[0],
      'diary',
      info.worksheet[2],
      w('Tell, draw or think quietly.', '说给同伴听、画下来或悄悄想一想。'),
    ],
  ]
}
