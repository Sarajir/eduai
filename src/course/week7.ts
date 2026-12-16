import type { Words } from '../town/common'
export const week7 = (w: Words) => ({
  image: 'phone',
  tuesday: [
    w('Echo relay', '原话接力'),
    w(
      'Say a line softly. A partner paraphrases it. The speaker can correct a detail.',
      '说话人轻读一句，听的人换种说法传回去，原说话人决定需不需要改。',
    ),
    w('What detail did you check?', '你确认的是哪一个细节？'),
  ],
  worksheet: [
    w('Draw what the speaker meant.', '第一格画出角色说的内容。'),
    w('Draw what the listener heard. Circle a difference.', '第二格画出搭档听成的内容，圈出差别。'),
    w('What question would clear it up?', '你会问哪句话来核对？'),
  ],
  storyPrompt: w('What changed when the puppets traded places?', '木偶换位以后，哪一句话让故事变了？'),
  banner: [
    w('The other half', '听见另一半故事'),
    w('Tin-can telephone', '纸杯传声筒'),
    w('Catch the changed detail.', '听出哪一处传错了'),
    w('Echo drawing', '家庭回声画'),
    w('Two-sided comic', '双面漫画'),
  ],
  hook: [
    w('Bunny says “leave it.” Fox packs the drawing.', '小兔说“先别收”，狐狸已经把画放进书包。'),
    w('“You don’t want to go home.”', '“你不想回家。”'),
    w('“You want it on the desk. Did I hear you right?”', '“你想把画留在桌上，对吗？”'),
    w('I heard ___. Did I get it right?', '我听到你说___。我听对了吗？'),
  ],
  care: [
    w('Use fictional voices. Avoid imitating accents.', '可以用虚构角色，不模仿别人的口音。'),
    w('Draw two panels. Point to the one to change.', '先画两格漫画，让搭档指出要改的一格。'),
  ],
  activity: [
    w(
      'Match letters. Read your own card only. Speak, then echo before replying.',
      '找相同字母的两张卡，每人只看自己一张。各说一句，先复述再回应。',
    ),
    w(
      'Swap cards. Change one detail. Listen for a correction and try again.',
      '交换卡片，故意改动一个细节。听见更正后重新说一遍。',
    ),
    w('Which words did your partner change?', '对方刚才纠正的是哪几个字？'),
  ],
  cut: [
    w('A · Dry my drawing', 'A · 我想把画晾干'),
    w('A · Clear the desk', 'A · 我要清理桌面'),
    w('B · Sit by window', 'B · 我想坐窗边'),
    w('B · Close curtains', 'B · 我想拉上窗帘'),
    w('C · Read quietly', 'C · 我想安静看书'),
    w('C · Practise singing', 'C · 我想练合唱'),
  ],
  move1: [
    w('Wait', '听完'),
    w('Go on.', '你接着说。'),
    w('Let the speaker finish.', '等说话人点头再接。'),
  ],
  move2: [
    w('Echo', '复述'),
    w('You want the paint to dry.', '你想晾干画。'),
    w('Keep the original action.', '让伙伴保留原来的动作。'),
  ],
  move3: [
    w('Check', '确认'),
    w('Is that right?', '我听对了吗？'),
    w('Pause for corrections.', '给对方时间更正。'),
  ],
  move4: [
    w('Repair', '改说法'),
    w('Just one corner, then.', '原来只要留一角。'),
    w('Repeat the corrected detail.', '把改正的细节放回句子里。'),
  ],
  story1: [
    w('Watch', '想旁观'),
    w('I want to watch first.', '我想先看一轮。'),
    w('Watch one round, right?', '你想先看看，对吗？'),
  ],
  story2: [
    w('Time', '时间变了'),
    w('Tomorrow, not today.', '我说明天，不是今天。'),
    w('Tomorrow it is.', '好，明天。'),
  ],
  story3: [
    w('Step', '只要一步'),
    w('Show just the first step.', '请只示范第一步。'),
    w('You want to do the rest?', '你想自己做后面的？'),
  ],
  mid: [
    w('Missing words', '找回丢掉的词'),
    w('“Listen to one song” or “sing one song”?', '“我想先听一首”和“我想唱一首”。'),
    w(
      'Change a verb or time. Ask a partner to echo the repair.',
      '两人轮流替换动作或时间，请对方复述更正。',
    ),
    w('Which word changed the meaning?', '哪一个词改变了意思？'),
  ],
  transfer: [
    w('Before adding', '接话之前'),
    w(
      'Echo a partner’s idea and check it before adding yours.',
      '讨论中先复述同伴的意见，等确认再补充。',
    ),
  ],
  challenge: [
    w('Last ticket', '最后一张票'),
    w(
      '“Go ahead. I’ll wait for the next show.” What did you hear?',
      '朋友说“你先去，我等下一场”。你听到了什么？',
    ),
    w('Your friend wants to go at a different time.', '朋友想看演出，只是时间不同。'),
    w('Listen for a check before assuming.', '留意孩子是否向朋友确认自己的猜想。'),
  ],
  items: [
    w('Cat by window', '窗边的小猫'),
    w('Boat under bridge', '桥下的小船'),
    w('Star on tree', '树上的星星'),
  ],
  family: [
    w(
      'Describe a scene. Echo it before drawing without looking.',
      '一个人描述位置，另一个人先复述再画，先不看原图。',
    ),
    w(
      'Move one detail. Check it, draw again and compare.',
      '说话人改一个位置，听者确认后添一笔。再对照两幅画。',
    ),
    w('Which word helped you fix the picture?', '哪个词帮你改对了画？'),
  ],
  q1: [w('Speaker?', '谁在说？'), w('Me', '我'), w('Partner', '搭档'), w('Character', '故事角色')],
  q2: [
    w('What changed?', '听见什么变了？'),
    w('Action', '动作'),
    w('Place', '位置'),
    w('Time', '时间'),
  ],
  q3: [w('Next?', '还想练哪一步？'), w('Wait', '听完'), w('Check', '确认'), w('Try again', '重新说')],
})
