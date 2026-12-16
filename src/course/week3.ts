import type { Words } from '../town/common'
export const week3 = (w: Words) => ({
  image: 'train',
  tuesday: [
    w('Request repair', '请求修理铺'),
    w(
      'Say a vague request. Ask a partner to turn it into one clear action.',
      '请一人把请求故意说得模糊，同桌修成一个能做出来的动作。',
    ),
    w('What if the answer is still no?', '如果对方还是不愿意呢？'),
  ],
  worksheet: [
    w('Draw the shared desk. Circle the trouble spot.', '画下两个人共用的桌面，圈出要调整的地方。'),
    w('What action would you like to ask for?', '你想请对方做哪一个动作？'),
    w('What else can you do if you hear no?', '如果听到“不”，你还可以怎样做？'),
  ],
  storyPrompt: w(
    'What could you ask for when the kite strings tangle?',
    '风筝线缠在一起时，可以提出什么请求？',
  ),
  banner: [
    w('Two ends of a kite', '风筝线的两端'),
    w('Request express', '请求小火车'),
    w('Repair a three-car message.', '修好三节车厢里的话'),
    w('Borrowing booth', '借物交换站'),
    w('The desk line', '桌上的分界线'),
  ],
  hook: [
    w('A drawing covers your notebook.', '同桌的画纸盖住了你的本子。'),
    w('“You always do this!”', '“你怎么总这样！”'),
    w(
      '“Your paper covers my book. Could you move it a little?”',
      '“纸盖住本子了，可以往旁边移一点吗？”',
    ),
    w('Please stop. Could you ___?', '请停一下。请你___，可以吗？'),
  ],
  care: [
    w(
      'State a limit directly. If it continues or feels unsafe, get a trusted adult.',
      '界限可以直接说。对方不停或让你害怕，直接找可信大人。',
    ),
    w('Use paper as a desk line. Point to cards to speak.', '用纸条代表桌面边界，可以指卡代替说话。'),
  ],
  activity: [
    w(
      'Make a paper desk. Draw an event and act it out with scraps. Make a clear request.',
      '两人用一张纸当桌面，抽事件卡，摆好纸片，练习具体请求。',
    ),
    w(
      'Add a reply card. Listen and find a workable next step.',
      '加一张回应卡，听清回答后换一个可行办法。',
    ),
    w('What if your partner says no to lending?', '如果对方拒绝借出东西，接下来怎么办？'),
  ],
  cut: [
    w('Event · Paper over line', '事件 · 纸越线了'),
    w('Event · Borrow eraser', '事件 · 想借橡皮'),
    w('Event · Sticker taken', '事件 · 贴纸被拿走'),
    w('Reply · Yes', '回应 · 可以'),
    w('Reply · Not lending now', '回应 · 现在不借'),
    w('Reply · Say it again', '回应 · 没听清'),
  ],
  move1: [
    w('Describe', '讲事实'),
    w('The paper covers my book.', '纸挡住了本子。'),
    w('Try dropping “always.”', '试着去掉“总是”。'),
  ],
  move2: [
    w('Set a limit', '说界限'),
    w('Leave my stickers here.', '请别动我的贴纸。'),
    w('Model a clear stop.', '示范简短清楚的“停”。'),
  ],
  move3: [
    w('Request', '提请求'),
    w('Please ask me first.', '请先问我好吗？'),
    w('Have the listener act it out.', '请伙伴演出听见的动作。'),
  ],
  move4: [
    w('Listen', '听回答'),
    w('Okay, I’ll use mine.', '好的，我用自己的。'),
    w('Practise accepting a no.', '再练一次接受拒绝。'),
  ],
  story1: [
    w('Pen', '借笔'),
    w('The pen is in use.', '笔还在用。'),
    w('I can ask again later.', '等你写完我再问。'),
  ],
  story2: [
    w('Sticker', '贴纸'),
    w('A friend peels it off.', '同伴擅自揭下贴纸。'),
    w('Stop. Give it back, please.', '请停下，把它还我。'),
  ],
  story3: [
    w('Kite', '风筝'),
    w('Both want the first turn.', '两个人都想先放。'),
    w('Take turns or fly two?', '轮流还是各放一只？'),
  ],
  mid: [
    w('Act it out', '动作翻译机'),
    w('Try acting out “be nicer.”', '试着表演“好一点”。'),
    w(
      'Now try “move the book left.” Swap speaker and actor.',
      '换成“请把书移到左边”，交换说和做的人。',
    ),
    w('Which words told you what to do?', '哪个请求让你知道具体要做什么？'),
  ],
  transfer: [
    w('Before borrowing', '借用之前'),
    w('Ask and wait before taking shared supplies.', '使用公用材料时，先问再等回答。'),
  ],
  challenge: [
    w('Busy brush', '画笔还在用'),
    w('You ask for a brush. Your partner says no.', '你问能不能借画笔，同伴说现在不行。'),
    w('There are crayons. You could also wait.', '还有一盒蜡笔，或者可以等一等。'),
    w('Notice respect for a no and a new plan.', '看孩子能否尊重拒绝并换方案。'),
  ],
  items: [w('A pen', '借一支笔'), w('A book', '借一本书'), w('A toy', '借玩偶')],
  family: [
    w('Ask your child to lend an object. Wait.', '大人演借东西的人，先等孩子回答。'),
    w(
      'Child says “not now.” Model another plan. Swap.',
      '孩子说“暂时不借”，大人示范另想办法。再换人。',
    ),
    w('What made it easier to say no?', '哪句话让拒绝也变得容易？'),
  ],
  q1: [
    w('What happened?', '发生了什么？'),
    w('Crowded desk', '桌面太挤'),
    w('Borrowing', '想借东西'),
    w('Need to stop', '需要停下'),
  ],
  q2: [
    w('What did I try?', '我试了什么？'),
    w('A limit', '说界限'),
    w('A request', '提请求'),
    w('Waiting', '等回答'),
  ],
  q3: [
    w('Next time?', '还想练什么？'),
    w('Be specific', '说具体'),
    w('Accept no', '接受拒绝'),
    w('Get help', '找大人'),
  ],
})
