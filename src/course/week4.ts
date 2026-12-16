import type { Words } from '../town/common'
export const week4 = (w: Words) => ({
  image: 'guide',
  tuesday: [
    w('Walk with me', '陪伴小队'),
    w(
      'Take turns playing a friend. Offer company and wait for their answer.',
      '同桌轮流演愿意陪伴的朋友。说一句邀请，等对方决定。',
    ),
    w('How could you ask for privacy without sharing details?', '不想说出细节，可以怎样请求私下谈？'),
  ],
  worksheet: [
    w('Give the character a name it likes.', '给故事角色起一个它喜欢的名字。'),
    w(
      'Draw a note asking to talk privately. Leave names off.',
      '画一张请求私下谈话的纸条，不写真实姓名。',
    ),
    w('Where else could the character go for help?', '第一位大人不在，角色还可以去哪里？'),
  ],
  storyPrompt: w(
    'What does Milo want the teacher to know? What else could he do?',
    '小兔想让老师知道什么？送信以外还能怎么做？',
  ),
  banner: [
    w('Call me by my name', '叫我喜欢的名字'),
    w('Lantern paths', '灯笼带路'),
    w('Light a path to help.', '点亮通往大人的路'),
    w('Two safe lights', '两盏安心灯'),
    w('Name radio', '名字广播站'),
  ],
  hook: [
    w('The announcer used a name Squirrel dislikes.', '播音员读错了小松鼠的名字。'),
    w('“Everyone calls you that.”', '“大家都这样叫你呀。”'),
    w('“What should I call you? Let me try again.”', '“你想让我怎么叫你？我再说一遍。”'),
    w('Please call me ___. I need help with ___.', '请叫我___。我需要你帮我___。'),
  ],
  care: [
    w(
      'Use fictional characters. Skip hurtful words. You can go straight to a trusted adult.',
      '只用虚构角色，别重复伤人的外号。可以立刻找可信大人。',
    ),
    w(
      'Accept drawings or a quiet conversation. Never call on a child to disclose.',
      '孩子可以交一张画或私下说，不点名分享。',
    ),
  ],
  activity: [
    w(
      'Match a character to a name. Ask permission before announcing it.',
      '抽一张角色卡配一张名字卡。播音员先询问，再按角色意愿播报。',
    ),
    w(
      'The character changes their mind. Correct the name. A witness offers to walk to a teacher.',
      '角色改变想法。播音员更正，旁观者演示陪角色去找老师。',
    ),
    w('How else could you ask for help privately?', '如果不想当场开口，还有哪条路？'),
  ],
  cut: [
    w('Squirrel', '角色 · 松鼠'),
    w('Deer', '角色 · 小鹿'),
    w('Hedgehog', '角色 · 刺猬'),
    w('Chestnut', '名字 · 栗子'),
    w('Sunny', '名字 · 晨晨'),
    w('Leaf', '名字 · 小叶'),
  ],
  move1: [
    w('Ask', '先询问'),
    w('What name do you like?', '你喜欢哪个称呼？'),
    w('Wait for the answer.', '先听回答，再重复一次。'),
  ],
  move2: [
    w('Respect', '尊重变化'),
    w('I’ll call you Leaf.', '好，我以后叫你小叶。'),
    w('Try the new name immediately.', '练习马上改口。'),
  ],
  move3: [
    w('Seek help', '找大人'),
    w('Could we speak in private?', '老师，我想私下说件事。'),
    w('Model handing over a note.', '示范如何递纸条。'),
  ],
  move4: [
    w('Try again', '再找一位'),
    w('I still need help.', '我还需要帮助。'),
    w('Think privately of a second adult.', '私下想另一位能帮忙的大人。'),
  ],
  story1: [
    w('Roll call', '点名时'),
    w('A name is misread.', '老师念错了一次。'),
    w('Tell the teacher privately.', '可以悄悄告诉老师。'),
  ],
  story2: [
    w('Repeated', '一再发生'),
    w('It keeps happening.', '有人反复用不喜欢的称呼。'),
    w('Go straight to a trusted adult.', '直接找可信大人。'),
  ],
  story3: [
    w('Nearby', '旁边听到'),
    w('Deer looks for company.', '同伴想陪小鹿。'),
    w('May I walk with you?', '我能陪你去办公室吗？'),
  ],
  mid: [
    w('Quiet mailbox', '无声信箱'),
    w('Deer wants privacy.', '小鹿不想在大家面前说。'),
    w(
      'Use a drawing, an envelope or words to ask for a private talk.',
      '用画、空白信封或一句话演示请求私下谈。',
    ),
    w('What could the adult say?', '大人怎样回应能让小鹿放心？'),
  ],
  transfer: [
    w('New names', '听见新称呼'),
    w('Ask how each character wants to be addressed.', '小组活动里先询问角色想被怎样称呼。'),
  ],
  challenge: [
    w('Recess change', '课间换班'),
    w('The usual teacher is away. Deer needs help.', '值班老师不在，小鹿还需要帮助。'),
    w('Go to a staffed office and ask another trusted adult.', '去有老师的办公室，找另一位可信大人。'),
    w('Accept direct help without requiring confrontation.', '接受直接求助，不要求先制止对方。'),
  ],
  items: [w('Classroom', '在教室'), w('Playground', '在操场'), w('Home', '在家')],
  family: [
    w('Pick two objects for trusted adults. No names.', '用两样小东西代表两位可信大人，不写名字。'),
    w(
      'Remove one. Point to the other and ask for help. Put both back.',
      '大人移走一件，孩子指另一件，练一句求助。再把两件放回去。',
    ),
    w('If the first adult missed it, what else could you do?', '第一位大人没听见，还能怎样让人知道？'),
  ],
  q1: [
    w('What did they want?', '角色想做什么？'),
    w('Fix a name', '更正称呼'),
    w('Talk privately', '私下谈谈'),
    w('Company', '请人陪同'),
  ],
  q2: [
    w('How to tell?', '可以怎么说？'),
    w('Speak', '直接说'),
    w('A note', '递纸条'),
    w('Point', '指一指'),
  ],
  q3: [
    w('Who else?', '还能找谁？'),
    w('School adult', '学校大人'),
    w('Home adult', '家里大人'),
    w('Another trusted adult', '另一位可信大人'),
  ],
})
