export const weeks = [1, 2, 3, 4, 5, 6, 7, 8] as const
export type Week = (typeof weeks)[number]
export function validWeek(value: string | null | undefined): Week | undefined {
  return weeks.find((n) => String(n) === value)
}
type Pair = [string, string]
type Chapter = {
  name: Pair
  image: string
  last: string
  host: 'bunny' | 'fox'
  count: number
  finish: Pair
  takeaway: Pair
  focus: Pair
  guide: Pair
  notice: Pair
}

export const chapters: Record<Week, Chapter> = {
  1: {
    name: ['Strawberry Cake', '草莓蛋糕店'],
    image: 'bake',
    last: 'together',
    host: 'bunny',
    count: 7,
    finish: ['A cake to share!', '一起分享蛋糕吧！'],
    takeaway: [
      'Milo and Pip made a new cake together. Try telling someone how you feel and why, in your own words.',
      '米洛和皮皮一起做了个新蛋糕。试着用自己的话告诉别人，你有什么感受，为什么。',
    ],
    focus: ['Naming feelings', '辨认并表达情绪'],
    guide: [
      'Model “I feel … because …”. Invite different explanations for how each friend might feel. No one needs to share a personal story.',
      '先示范“我感到……因为……”。邀请孩子从两位朋友的角度给出不同解释，不必分享私人经历。',
    ],
    notice: [
      'Can children name a feeling and explain it in a new situation, independently or after a model?',
      '换个新情境，孩子能否独立说出感受和原因？是否需要示范？',
    ],
  },
  2: {
    name: ['Garden Concert', '花园音乐会'],
    image: 'stage',
    last: 'sing',
    host: 'fox',
    count: 3,
    finish: ['Pip found his voice!', '皮皮唱起来了！'],
    takeaway: [
      'Pip waited until he was ready. Even with a flutter in his tummy, he could hum the first note.',
      '皮皮等到自己准备好了。虽然肚子里还有小蝴蝶在飞，他还是轻轻哼出了第一个音。',
    ],
    focus: ['Body signals', '留意身体信号'],
    guide: [
      'Freeze just before the song. Point out a clue, then model asking for a pause. Watching the flower is fine too.',
      '在开唱前定格，请孩子找身体线索，示范如何提出暂停。也可以只看花朵开合。',
    ],
    notice: [
      'Can students notice a signal and ask for a moment before speaking?',
      '孩子能否描述一个身体信号，并在开口前为自己争取一点时间？',
    ],
  },
  3: {
    name: ['Ribbon Rescue', '风筝工坊'],
    image: 'ribbon',
    last: 'kite',
    host: 'bunny',
    count: 3,
    finish: ['Ready to fly!', '风筝飞起来了！'],
    takeaway: [
      'Pip waited for an answer. When Milo was done, they tied the last ribbon on together.',
      '皮皮先等米洛回答。等米洛用完了，他们一起系上了最后一条丝带。',
    ],
    focus: ['Requests and boundaries', '说出界限和请求'],
    guide: [
      'Have one partner ask for a change. Ask the listener to repeat the request before touching the ribbon.',
      '一人说出请求，另一人先复述听见的内容，再决定能不能拿丝带。',
    ],
    notice: [
      'Did the listener hear both what to stop and what to do next?',
      '倾听的人听懂了要停下什么、接下来怎么做吗？',
    ],
  },
  4: {
    name: ['Dear Milo', '小镇邮局'],
    image: 'mail',
    last: 'owl',
    host: 'bunny',
    count: 3,
    finish: ['Owl is listening', '猫头鹰老师听见了'],
    takeaway: [
      'Owl sat down with Milo and offered to go with him. If one grown-up cannot help, you can tell another.',
      '猫头鹰老师坐下来听米洛说，还愿意陪他一起去。如果一位大人帮不上忙，可以再找另一位。',
    ],
    focus: ['Names and trusted adults', '外号与求助'],
    guide: [
      'Agree on an available trusted adult. Use only the fictional name. Children can go straight to an adult.',
      '先明确今天可以找哪位大人。只演虚构的情境，允许孩子直接求助。',
    ],
    notice: [
      'Can students ask to be called by their name and identify someone to help?',
      '孩子能否说出想被怎样称呼，知道谁可以帮忙？',
    ],
  },
  5: {
    name: ['Treehouse Trail', '树屋探险'],
    image: 'pip',
    last: 'pip',
    host: 'fox',
    count: 5,
    finish: ['You found the way!', '你找到路啦！'],
    takeaway: [
      'When you get stuck, you can ask for just one small step, then try the rest yourself.',
      '卡住时，可以请别人提示第一步，剩下的自己试试看。',
    ],
    focus: ['Asking for help', '主动求助'],
    guide: [
      'Model “Can you show me just one step?” Let students decide when to ask for a hint. Compare the two trails without scoring speed.',
      '示范“可以只提示我一步吗？”让孩子自己决定何时求助。比较两条路线的体验，不评比速度。',
    ],
    notice: [
      'What did students try before seeking help? Did a single cue help them continue independently?',
      '求助之前大家尝试了什么？得到一个提示后，能否继续独立完成？',
    ],
  },
  6: {
    name: ['Paper Boat Race', '纸船比赛'],
    image: 'boats',
    last: 'friends',
    host: 'fox',
    count: 3,
    finish: ['Two boats, two friends', '船靠岸了，好朋友还在'],
    takeaway: [
      'Pip and Milo are folding new boats. They each have an idea to try next time.',
      '皮皮和米洛又折起了纸船。他们都想到了下次可以试试的小办法。',
    ],
    focus: ['Winning and losing', '面对输赢'],
    guide: [
      'Let students navigate, then try a specific compliment and a kind sentence to themselves. Allow disappointment.',
      '先让孩子自己掌舵，再练习具体地肯定对手、鼓励自己。允许失望。',
    ],
    notice: [
      'Can children describe a friend’s effort and pick something to try again?',
      '孩子能否说出对方的具体努力，并想出自己下次愿意再试的事？',
    ],
  },
  7: {
    name: ['Puppet Pals', '木偶小剧场'],
    image: 'puppets',
    last: 'swap',
    host: 'bunny',
    count: 3,
    finish: ['Curtain call!', '木偶谢幕啦！'],
    takeaway: [
      'One scene sounded different from the other side. Try it again with a new pair of cards.',
      '同一件事，换个角色说起来就不太一样。下次再抽两张卡试试吧。',
    ],
    focus: ['Listening and role-play', '综合表达与换位倾听'],
    guide: [
      'Draw a place and a surprise. Use two lines, then swap speakers. Offer the timer only if the group wants it.',
      '抽地点卡和事件卡，练两句话，再互换角色。小组可以自行选择是否计时。',
    ],
    notice: [
      'Which line changed the conversation? Did the second speaker respond to it?',
      '哪一句改变了对话？另一个角色听见后是怎么回应的？',
    ],
  },
  8: {
    name: ['Lantern Night', '星灯庆典'],
    image: 'festival',
    last: 'lantern',
    host: 'fox',
    count: 3,
    finish: ['The town lights up!', '小桥镇亮起来了！'],
    takeaway: [
      'Take your favorite line home. Tell someone when you might use it.',
      '把最想记住的那句话带回家，聊聊你会在什么时候用上它。',
    ],
    focus: ['Celebrating and asking for support', '分享成果和支持资源'],
    guide: [
      'Invite a short skit, a quiet rehearsal or a drawing. Let children name a trusted adult privately, without submitting names.',
      '可以演一段、安静排练或画下来。请孩子私下想好一位可信任的大人，不收集名字。',
    ],
    notice: [
      'Can students use a favorite line in a scene and identify an adult who can help?',
      '孩子能否在情境里用出喜欢的句子，并想到一位能提供帮助的大人？',
    ],
  },
}
