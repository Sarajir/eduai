import type { Lang } from '../i18n/types'

export function familySteps(week: number, lang: Lang) {
  const w = (en: string, zh: string) => (lang === 'zh' ? zh : en)
  switch (week) {
    case 2:
      return [
        w(
          'Pretend it’s your turn to sing. Freeze just before the first note.',
          '假装轮到自己唱歌，在开唱前定格。',
        ),
        w(
          'Name one clue Pip might notice, like warm cheeks or tight paws.',
          '说说皮皮可能注意到的一个信号，比如脸发热、爪子攥紧。',
        ),
        w(
          'Take turns asking for a moment. Wait together before humming a tune.',
          '轮流说“我需要停一会儿”。等一等，再一起哼首歌。',
        ),
      ]
    case 3:
      return [
        w('Pick a pencil or ribbon. Pretend you both need it.', '找一支笔或一条丝带，假装两人都要用。'),
        w('Try “Please ask first. I’ll pass it when I’m done.”', '试试“请先问问我。我用完就递给你。”'),
        w(
          'The listener repeats the plan in their own words. Switch roles.',
          '听的人用自己的话说一遍约定，然后交换角色。',
        ),
      ]
    case 4:
      return [
        w(
          'Draw an envelope for Milo. Ask what name he wants on it.',
          '给米洛画个信封，问问他想让别人写什么名字。',
        ),
        w(
          'Practice “Please call me Milo.” Use the story instead of real nicknames.',
          '只用故事里的名字，练习“请叫我米洛”。',
        ),
        w(
          'Think of two trusted adults. Try “Someone keeps calling me a name. Can you help?”',
          '想两位信任的大人。试试“有人一直叫我外号，你能帮忙吗？”',
        ),
      ]
    case 6:
      return [
        w(
          'Fold two paper boats or roll two paper balls. Give them a gentle push.',
          '折两艘纸船，或揉两个纸球，轻轻推一推。',
        ),
        w(
          'Notice one thing the other person did well. Try “You folded those corners so carefully.”',
          '互相说一件对方做得好的事，比如“你把角折得特别整齐”。',
        ),
        w(
          'Pick one idea for a second try. Check how it feels to play again.',
          '各想一个下次可以试的办法。再玩一次，聊聊感受。',
        ),
      ]
    case 7:
      return [
        w(
          'Make one pile of places and one of surprises. Draw one of each.',
          '分别写几个地点和小插曲，分两堆，各抽一张。',
        ),
        w(
          'Use two toys to act it out. Try a feeling and a request.',
          '用两个玩偶演一演。说出一种感受，再提出一个请求。',
        ),
        w('Swap toys. Which line made it easier to respond?', '交换玩偶。哪句话让你更容易回应？'),
      ]
    case 8:
      return [
        w(
          'Pick a favorite scene. Draw it or act it out for half a minute.',
          '挑最喜欢的一幕，画下来或演半分钟。',
        ),
        w(
          'Say one line to keep. When could it help at home?',
          '说一句最想记住的话。什么时候在家里能用上？',
        ),
        w(
          'Think of a trusted adult and how to reach them. Celebrate the practice together.',
          '想想需要帮助时可以找哪位大人，怎样找到对方。一起庆祝吧！',
        ),
      ]
  }
  return week === 1
    ? [
        w(
          'Start with Milo. “His cake fell. How do you think he felt? What makes you think so?”',
          '先聊米洛。“蛋糕掉了，你觉得米洛是什么心情呀？为什么呢？”',
        ),
        w(
          'Share a small moment. “I felt disappointed because it rained on my walk.”',
          '大人也分享一件小事。“我有点失望，因为出去散步时下雨了。”',
        ),
        w(
          'Take turns finishing “I feel … because …”. It’s fine to keep talking about the bunny.',
          '轮流试试“我感到……因为……”。孩子不想讲自己的事，就继续聊小兔子。',
        ),
      ]
    : [
        w(
          'Choose a small task together, like folding a paper boat. Ask, “How sure do you feel?”',
          '一起选个小任务，比如折纸船。开始前问问：“你觉得有多大把握？”',
        ),
        w(
          'Let your child decide when to ask. Try “I’m stuck. Can you show me one step?” Then pause after that step.',
          '让孩子决定什么时候求助。试试“我卡住了，可以教我第一步吗？”大人示范一步就停一停。',
        ),
        w(
          'Swap roles and ask, “What helped you keep going?”',
          '交换角色，再聊聊：“刚才什么帮你继续试下去了？”',
        ),
      ]
}
