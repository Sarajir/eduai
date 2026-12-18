import type { Week, Words } from '../town/common'

// The ten-minute version uses the opening scene instead of the cut-outs.
export function firstLesson(week: Week, w: Words) {
  const plans = {
    1: {
      goal: w(
        'Listen for a feeling and a reason. Two children can have different answers.',
        '听孩子说出一种感受和一个理由。同一件事可以有不同感受。',
      ),
      setup: w(
        'Per pair, separate the three places from the three wishes.',
        '每两人一套。三张地点卡放左边，三张愿望卡放右边。',
      ),
      ask: w(
        '“Sports day is postponed. I was hoping to run. How might I feel? What if I wanted another day to practise?”',
        '“运动会延期了。我一直盼着跑接力，你猜我会怎么想？要是我还想多练一天呢？”',
      ),
      model: w(
        '“I feel disappointed because I wanted to run today.” Let a child give a different reason.',
        '“我有点失望，因为今天跑不了接力了。”请孩子试着换个理由。',
      ),
      short: w(
        'One partner wants to race. One wants more practice. Each gives a feeling and a reason. Swap.',
        '同桌一人盼比赛，一人想多练。各说一次“我感到……因为……”，再交换愿望。',
      ),
      rescue: w(
        '“Everyone is sad.” → “Which friend might be relieved? What were they hoping for?”',
        '孩子说“大家都难过”，就问“谁可能松了一口气？他原来盼着什么？”',
      ),
      question: w('“What made the same rain feel different?”', '“同一场雨，两人为什么心情不同？”'),
      observe: w('Listen for a wish.', '听听孩子有没有提到各自的愿望。'),
    },
    2: {
      goal: w(
        'Notice a body signal, choose a response and respect a pause.',
        '能指出一个身体信号，选择下一步，并在搭档示意时停下。',
      ),
      setup: w(
        'Per pair, put three signal cards face down and three choice cards face up.',
        '每两人一套。三张信号卡反扣，三张选择卡朝上。',
      ),
      ask: w(
        '“Pip is about to sing. His palms feel damp. What could he tell the band?”',
        '“皮皮要上台唱歌了，手心湿湿的。他能怎样告诉乐队自己需要什么？”',
      ),
      model: w(
        'Hold up a palm. “My hands feel damp. I want to watch first.” Wait for a signal to start.',
        '举起手掌说“我的手心湿了，想先看一轮”。等皮皮示意再开始。',
      ),
      short: w(
        'One child taps a rhythm. The other signals a pause and chooses to rest or restart. Swap.',
        '一人轻敲节拍，一人示意暂停，决定休息还是继续。换人再试。',
      ),
      rescue: w(
        'If someone says “Hurry up,” ask “What did the hand signal ask us to do?” Wait together.',
        '有人催“快点”，就问“刚才那个手势在请我们做什么？”一起等一等。',
      ),
      question: w('“Show me a signal the band could notice.”', '“做一个乐队能看懂的手势吧。”'),
      observe: w('Check that the band stops.', '留意同伴有没有真的停下。'),
    },
    3: {
      goal: w(
        'Listen for a request the other person can act on, and a plan if they decline.',
        '孩子能说清希望对方做什么，也能在对方拒绝后换个办法。',
      ),
      setup: w(
        'Per pair, sort the event and reply cards. Lay down two sheets as a desk boundary.',
        '每两人一套，事件卡和回应卡分开放。用两张纸摆出桌面分界线。',
      ),
      ask: w(
        '“My partner’s paper covers my notebook. What could I ask them to move?”',
        '“同桌的画纸盖住了我的本子。我想让他挪什么？往哪里挪？”',
      ),
      model: w(
        'Move the paper as you say “Could you slide your paper over a little?”',
        '边说“请把画纸往旁边移一点好吗？”边挪纸，让孩子看见动作。',
      ),
      short: w(
        'Use a pretend pencil. Ask to borrow it. Answer “I’m using it.” Choose an alternative, then swap.',
        '假装借一支笔。搭档说“我还在用”，借笔的人换个办法，再互换角色。',
      ),
      rescue: w(
        '“Stop it!” → Respect the stop first. Later ask “Which action would help?”',
        '听到“停！”先停下。等孩子准备好，再问“对方做哪个动作会有帮助？”',
      ),
      question: w('“They need the pen. What can you do now?”', '“同桌还要用笔，你可以怎么办？”'),
      observe: w('Accept waiting or asking elsewhere.', '等一等或另找一支都可以。'),
    },
    4: {
      goal: w(
        'Use the name a character chooses and know another way to get help.',
        '能按角色的意愿称呼对方，并知道需要时还可以找谁帮忙。',
      ),
      setup: w(
        'Per group of three, split the role and name cards. Use invented names only.',
        '每三人一套，角色和名字卡分开放。只用卡上的虚构名字。',
      ),
      ask: w(
        '“The announcer got Squirrel’s name wrong. What can we ask before trying again?”',
        '“播音员叫错了小松鼠的名字。重读之前，可以先问哪句话？”',
      ),
      model: w(
        '“What would you like me to call you?” Pause. “Thanks, Chestnut. Let me try again.”',
        '“你想让我怎么叫你？”等对方回答。“谢谢你，栗子。我再读一次。”',
      ),
      short: w(
        'In pairs, one chooses a pretend name. The announcer checks and reads it back. Swap roles.',
        '同桌一人扮松鼠，自选虚构名字。播音员先问，再重读。交换角色。',
      ),
      rescue: w(
        'If a real name comes up, pause. “Let’s keep this about Squirrel. We can talk privately.”',
        '有人说起真实同学时，先停下。“这里先讲松鼠的故事。你的事，我们可以单独聊。”',
      ),
      question: w(
        '“If the first adult is away, where can Squirrel go?”',
        '“第一位大人不在，松鼠可以去哪儿？”',
      ),
      observe: w('Accept asking another adult directly.', '允许直接找另一位可信任的大人。'),
    },
    5: {
      goal: w(
        'Notice whether a child can point to a tricky step, request help and take the task back.',
        '观察孩子能否指出卡点、提出具体请求，并在得到帮助后自己接着做。',
      ),
      setup: w(
        'Bring paper to fold. Per pair, stand up a book. Hide A and B. Give the builder pieces 1–4.',
        '备一张折纸。每两人一套，立一本书遮挡。图 A、B 反扣，搭建师拿 1–4 号卡。',
      ),
      ask: w(
        '“I can fold this sheet in half. I’m stuck on this corner. What could I ask you to show me?”',
        '“我会把纸对折，可这个角不知道往哪儿折。我可以请你示范哪一步？”',
      ),
      model: w(
        'Compare “Do it for me” with “Show me just this fold.” Point to the corner and take the paper back.',
        '比较“帮我折完”和“只示范这一折好吗？”指着纸角，示范后把纸交还。',
      ),
      short: w(
        'One partner begins a fold, asks for one clue, then finishes the move. Swap. Mimicking is fine.',
        '一人折到卡住处，请搭档只提示一步，然后自己接着折。交换角色。没有纸就比动作。',
      ),
      rescue: w(
        'If a partner takes over, ask “Where can you stop so your partner can try?” Hand it back.',
        '搭档全做完了，就问“在哪一步停下，伙伴就能接着自己试？”把材料还给他。',
      ),
      question: w('“After the clue, what did you do yourself?”', '“得到提示后，哪一步是你自己做的？”'),
      observe: w(
        'Listen for an action, even if the build is unfinished.',
        '听一个具体动作，没搭完也可以。',
      ),
    },
    6: {
      goal: w(
        'Name a feeling after a race and notice something specific a partner did.',
        '能说出赛后感受，还能描述搭档做的一个具体动作。',
      ),
      setup: w(
        'Per pair, sort the result and action cards. One finger can play the boat.',
        '每两人一套。赛果卡和动作卡分开放，用手指当小船。',
      ),
      ask: w(
        '“My boat was overtaken just before the finish. What might I feel? What did the other sailor do well?”',
        '“快到终点，我的纸船被超过了。我可能有什么感受？对方刚刚做了什么？”',
      ),
      model: w(
        '“I’m disappointed. I saw how steadily you made that last turn.” Trace the turn with a finger.',
        '“我有点失落。我看到你最后转弯特别稳。”用手指演一次转弯。',
      ),
      short: w(
        'Race two fingers. One child reports a move. The other names a feeling. Swap after a tie.',
        '两根手指赛船。一人描述动作，一人说感受。第二次平局，互换角色。',
      ),
      rescue: w(
        '“Great job!” → “What did you actually see them do?” Let a quiet child point.',
        '孩子只说“真棒”，就问“你刚才看见他做了什么？”也可以用手指演给大家看。',
      ),
      question: w('“A friend wants a break. What could you say?”', '“朋友想歇一会儿，你会怎么说？”'),
      observe: w('Listen for respect for that choice.', '听听孩子是否愿意尊重对方的选择。'),
    },
    7: {
      goal: w(
        'Check a detail with a speaker and revise it when corrected.',
        '能复述一个细节，向对方确认，听到更正后再说一次。',
      ),
      setup: w(
        'Each sheet serves three pairs. Give each pair matching letters. Keep the cards private.',
        '一套供三对同桌。按 A、B、C 配对，每对拿同字母的两张卡，各看自己一张。',
      ),
      ask: w(
        '“Bunny said ‘Leave it out for now.’ Fox packed the drawing. What could Fox check?”',
        '“小兔说‘先别收’，狐狸却把画装进包了。狐狸可以先确认什么？”',
      ),
      model: w(
        '“You want it on the desk, right?” Let Bunny answer before packing anything.',
        '“你想把画留在桌上，对吗？”等小兔回答，先别收画。',
      ),
      short: w(
        'One child says when to put the picture away. The listener checks the time. Change it and repeat.',
        '一人说什么时候收画，另一人复述并确认。换个时间，再来一次。',
      ),
      rescue: w(
        'If the listener guesses a motive, ask “Which words did you hear? Which part could you check?”',
        '孩子开始猜动机时，问“你听到了哪几个字？哪一处还需要问问他？”',
      ),
      question: w('“What changed after your partner corrected you?”', '“搭档纠正后，你改了哪个细节？”'),
      observe: w('Listen for the revised detail.', '请孩子说出改过的那一句。'),
    },
    8: {
      goal: w(
        'Select a useful phrase for a new setting and identify someone who could help.',
        '能把学过的一句话用在新地方，并想到可以找谁帮忙。',
      ),
      setup: w(
        'Set up three stations. Split one sheet among them, one scene and one exhibit per station.',
        '全班设三个展台，共用一套卡。每个展台放一张情境卡和一张展品卡。',
      ),
      ask: w(
        '“Deer starts a new class tomorrow. If you could send just one sentence along, what would it be?”',
        '“小鹿明天要去新班级，只能带走一句话。你想送给他哪一句？”',
      ),
      model: w(
        '“If I miss a rule, I can ask ‘Could you show me once?’” Act out asking an adult.',
        '“没听清规则时，我会说‘可以示范一次吗？’”演一遍去找老师的过程。',
      ),
      short: w(
        'Try one phrase on stage and in a new game. Partners change one word to fit the new place.',
        '先想象第一次登台，再想象加入新游戏。同桌把原句改一处，试试看还能不能用。',
      ),
      rescue: w(
        '“I forgot.” → Offer two choices. “Would a pause or a clue help Deer here?”',
        '孩子说“忘了”，就给两个选择。“小鹿在这里需要暂停，还是要个提示？”',
      ),
      question: w(
        '“Who else could help if the first person was away?”',
        '“第一个人不在，还能去哪里找谁？”',
      ),
      observe: w('A role or place is enough.', '说出地点或角色即可，不用说姓名。'),
    },
  }
  const selected = plans[week]
  return { ...selected, exit: selected.question + w(' ', '') + selected.observe }
}
