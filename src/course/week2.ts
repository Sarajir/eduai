import type { Words } from '../town/common'
export const week2 = (w: Words) => ({
  image: 'drum',
  tuesday: [
    w('Freeze frame', '动作定格'),
    w(
      'Mime each clue, freeze and show a card for the pace you want.',
      '逐一读情境，让学生定格角色的动作，再举卡表示想要的节奏。',
    ),
    w('Can one sign mean different things?', '同一个信号一定代表同一种心情吗？'),
  ],
  worksheet: [
    w('Draw Pip and mark a body signal.', '在纸人上画出皮皮注意到的身体信号。'),
    w('Draw a signal that could mean pause.', '画一个能让同伴看懂的暂停手势。'),
    w('How would you like to rejoin when ready?', '准备好时，你想怎样重新加入？'),
  ],
  storyPrompt: w(
    'How could Pip tell the band what he needs?',
    '在开唱之前，皮皮可以怎么告诉大家他需要什么？',
  ),
  banner: [
    w('A pause in the garden', '花园里的休止符'),
    w('Little drummer', '小小鼓手'),
    w('Pause or change the tempo.', '随时暂停，自己选速度'),
    w('Living room band', '客厅指挥家'),
    w('Silent rehearsal', '静音排练'),
  ],
  hook: [
    w('Pip is next. His palms feel damp.', '皮皮快上台了，手心湿湿的。'),
    w('“Hurry up and sing!”', '“别紧张，快唱呀！”'),
    w('“My palms feel damp. I’d like a moment.”', '“我的手心湿了。我想先站一会儿。”'),
    w('I notice ___. I’d like to ___.', '我注意到___，我想先___。'),
  ],
  care: [
    w(
      'Eyes open, watch or pass. Tell an adult if you feel unwell.',
      '可以睁眼、旁观或跳过。身体不舒服就告诉大人。',
    ),
    w(
      'Accept a card, a gesture or quiet watching. No touching others.',
      '允许学生举卡、摆手或静看。不要碰同伴身体。',
    ),
  ],
  activity: [
    w(
      'Pick a body clue for Pip. A friend lays out three choices and waits.',
      '一人抽信号卡扮皮皮，另一人摆出三张选择卡，先等他选。',
    ),
    w(
      'Freeze at the conductor’s sign. Let Pip decide when to rejoin.',
      '指挥举起暂停手势，全组停下。由皮皮决定何时回来。',
    ),
    w('What can we do while Pip waits?', '如果还没准备好，我们可以先做什么？'),
  ],
  cut: [
    w('Clue · Damp palms', '信号 · 手心湿'),
    w('Clue · Tight shoulders', '信号 · 肩膀紧'),
    w('Clue · Fast heartbeat', '信号 · 心跳快'),
    w('Choice · Rest', '选择 · 休息'),
    w('Choice · Slow down', '选择 · 慢一点'),
    w('Choice · Watch first', '选择 · 先看一轮'),
  ],
  move1: [
    w('Notice', '留意信号'),
    w('My shoulders feel tight.', '我的肩膀绷紧了。'),
    w('Point to a spot on a paper figure.', '在纸人上指出部位。'),
  ],
  move2: [
    w('Pause', '表达暂停'),
    w('I’d like a break.', '我想停一停。'),
    w('Agree on a stop signal.', '和全班约定一个停的手势。'),
  ],
  move3: [
    w('Choose', '选择办法'),
    w('I’ll try more softly.', '我想轻一点试。'),
    w('Offer watching or a slower pace.', '给出旁观和放慢两个选项。'),
  ],
  move4: [
    w('Rejoin', '决定回来'),
    w('I’ll hum one line.', '这次我只哼一句。'),
    w('Offer a smaller way back in.', '让学生决定加入多少。'),
  ],
  story1: [
    w('Run', '跑步后'),
    w('Does a fast heart mean nerves?', '心跳很快就一定紧张吗？'),
    w('Running can speed it up too.', '跑步也会让心跳变快。'),
  ],
  story2: [
    w('Drum', '敲鼓时'),
    w('Bunny covers her ears.', '小兔捂住耳朵。'),
    w('Softer or a break?', '要小声一点，还是想休息？'),
  ],
  story3: [
    w('Reading', '朗读前'),
    w('Deer wants to listen first.', '小鹿想先听别人读。'),
    w('Listen, then choose.', '可以先听，再选择。'),
  ],
  mid: [
    w('Silent signals', '无声信号灯'),
    w('Tap twice and signal a pause.', '手指轻敲两下，再举手暂停。'),
    w(
      'Take turns conducting fast, slow and stop. Gestures are enough.',
      '同桌轮流指挥快、慢、停，也可只做手势。',
    ),
    w('Who decides when to restart?', '谁来决定下一拍何时开始？'),
  ],
  transfer: [
    w('Wait a beat', '留一拍'),
    w('Before sharing, offer time to say “I need a moment.”', '发言前留几秒，可说“我想等一等”。'),
  ],
  challenge: [
    w('First solo', '第一次领唱'),
    w(
      'Cat has a tight tummy before singing. How can she tell her partner?',
      '小猫上台前肚子发紧。怎样让搭档知道？',
    ),
    w('Use a hand signal or sing only the last line.', '可以用约好的手势，或只唱最后一句。'),
    w('Notice whether partners honour the pause.', '接纳不同选择，观察同伴是否真的停下。'),
  ],
  items: [w('Tap the table', '敲桌面'), w('Wave', '摆摆手'), w('Hum', '轻轻哼唱')],
  family: [
    w('Invent a stop sign. A grown-up copies your beat.', '孩子约定一个暂停手势，大人跟着节奏。'),
    w('Signal a break. Choose slower, swap or finish.', '孩子随时叫停，再决定慢一点、换人或结束。'),
    w('What helped you feel ready?', '什么让你觉得可以继续了？'),
  ],
  q1: [
    w('Where was the clue?', '角色注意到哪里？'),
    w('Palms', '手心'),
    w('Shoulders', '肩膀'),
    w('Tummy', '肚子'),
  ],
  q2: [
    w('What did they choose?', '角色选择了什么？'),
    w('Rest', '停一下'),
    w('Slow down', '慢一点'),
    w('Watch', '先看看'),
  ],
  q3: [
    w('Next time?', '下次想怎么说？'),
    w('Please wait', '请等一等'),
    w('Softer please', '轻一点'),
    w('I’m ready', '我准备好了'),
  ],
})
