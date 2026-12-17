import { useEffect } from 'react'
import { type Week, type Words } from '../town/common'
import { chapters } from '../town/catalog'
import { practice } from './scenes'
import { route, unit } from './units'

export function schedule(week: Week, w: Words, early = false) {
  const { hub, paths } = route(week)
  const { info, names } = unit(week, w)
  const t = practice(week, w)
  const book = chapters[week]
  const suffix = week === 5 && early ? '?hint=early' : ''
  const days = [
    [w(...book.name), w(...book.focus), book.image, paths[0] + suffix, w('Story', '听故事')],
    [t.name, t.goal, t.image, hub + '/practice' + suffix, w('Try it', '试一试')],
    [
      info?.banner[1] ?? w('Firefly Rescue', '萤火虫救援'),
      info?.banner[2] ?? w('Follow the lights.', '记住花朵亮起的顺序。'),
      info?.image ?? 'fireflies',
      paths[1] + suffix,
      w('Game', '玩游戏'),
    ],
    [
      info?.banner[3] ?? w('Trade places', '亲子交换日'),
      w('Solo or together.', '自己试，也能和家人练。'),
      info ? 'sofa' : 'fold',
      paths[2],
      w('At home', '生活练习'),
    ],
    [
      w('A new challenge', '新情境挑战'),
      w('Try a new scene and make a card.', '想个办法，做回顾卡。'),
      'diary',
      paths[3],
      w('Reflect', '做回顾卡'),
    ],
  ]
  return days.map(([name, goal, image, to, kind], i) => ({
    name,
    goal,
    image,
    to,
    kind,
    day: names[i],
  }))
}

const key = (week: Week) => 'bridge.tab.week.' + week
// Keep only a five-bit activity mask. An unavailable storage area must never block a lesson.
export function visited(week: Week) {
  try {
    return Number(sessionStorage.getItem(key(week))) & 31
  } catch {
    return 0
  }
}
export function clearWeek(week: Week) {
  try {
    sessionStorage.removeItem(key(week))
  } catch {
    /* optional */
  }
}
export function usePractised(week: Week, day: 1 | 2 | 3 | 4 | 5, finished: boolean) {
  useEffect(() => {
    if (finished)
      try {
        sessionStorage.setItem(key(week), String(visited(week) | (1 << (day - 1))))
      } catch {
        /* optional */
      }
  }, [finished, day, week])
}

export function debrief(week: Week, w: Words) {
  return [
    w(
      'The same rain, two colors. Ask which detail led to each feeling.',
      '同一场雨，两种颜色。追问“哪件事让他有这种心情？”',
    ),
    w(
      'Ask which body signal might mean “pause”. A gesture is enough.',
      '什么身体信号让你想暂停？允许孩子用手势回答。',
    ),
    w(
      'Ask for the shortest request that works. A quick “stop” counts.',
      '把小火车的三节话缩短，怎样说也能让对方听懂？可以直接说“停”。',
    ),
    w(
      'Use Pip, with no real names. Who else could help if the first adult is away?',
      '只讲皮皮，不点现实中的人。第一位大人不在，还能去找谁？',
    ),
    w(
      'Ask what the child did after a hint. Notice when they took over, regardless of how many lights they recalled.',
      '得到提示后，哪一步是自己接着做的？留意孩子怎样接手，不记背对了几盏灯。',
    ),
    w(
      'Switch roles after a miss. Check if a partner wants another turn before offering advice.',
      '投空后交换角色。给建议前，先问搭档还想不想继续。',
    ),
    w(
      'Hide the words and repeat a plan. Can the listener check a detail with the speaker?',
      '把纸杯盖住，换一句计划。听的人能向说话的人确认一处细节吗？',
    ),
    w(
      'Take a star to a new place. Ask when the words might work and who could help.',
      '让孩子把一颗星带去新地方。什么时候用得上？还可以找谁？',
    ),
  ][week - 1]
}
