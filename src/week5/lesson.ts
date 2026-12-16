import type { Words } from '../town/common'

export const teacher = '/teacher?week=5'
export const hub = '/week/5'
export const paths = ['/learn/5', hub + '/fireflies', hub + '/home', hub + '/card']
export const starts = [0, 7, 8, 9, 10]
export function lesson(w: Words) {
  const ladder = [
    [w('Try differently', '换种办法'), w('I’ll turn the picture around.', '我想把图转过来再看看。')],
    [w('Clarify', '问清意思'), w('What does “across” mean?', '“横放”是什么意思？')],
    [w('Ask for a clue', '要个提示'), w('Which piece should I look at?', '我应该先看哪一块？')],
    [w('See one step', '看一步'), w('Could you show me just the first fold?', '可以只示范第一折吗？')],
    [w('Work together', '一起做'), w('Can we hold the two ends together?', '我们能一起扶住两头吗？')],
  ]
  const names = [
    w('Mon', '周一'),
    w('Tue', '周二'),
    w('Wed', '周三'),
    w('Thu', '周四'),
    w('Fri', '周五'),
  ]
  const focus = w('Asking for just enough help', '我需要怎样的帮助？')
  const motto = w(
    '“I’ve tried ___. I’m stuck on ___. Could you ___?”',
    '“我试了……，卡在……，可以请你……吗？”',
  )
  const safety = w(
    'Choose any kind of help. If you feel unsafe, hurt or bullied, go to a trusted adult right away.',
    '按需要任选一种帮助。受伤、被欺负或感到不安全时，直接找可信任的大人。',
  )
  const prep = [
    [
      w('01 · Set the goal', '01 · 今天的目标'),
      w(
        'Listen for a child naming the tricky part, asking for something specific and trying the next step. Pointing counts.',
        '留意孩子能否指出卡住的地方，提出具体请求，再试下一步。用手指给同伴看也算。',
      ),
    ],
    [
      w('02 · Set out supplies', '02 · 摆好材料'),
      w(
        'One sheet to fold. Per pair, cut out the six cards on page 4. Keep both picture cards hidden. Copy page 5 per child.',
        '准备一张折纸。每两人剪一套第 4 页的六张卡，将两张图样卡反扣。每人一份第 5 页练习单。',
      ),
    ],
    [
      w('03 · Pair up', '03 · 两人一组'),
      w(
        'Place a book between partners. The architect sees a picture. The builder has four shapes. Swap roles and pictures halfway.',
        '用书挡在两人中间。建筑师看图，搭建师拿四张图形卡。中途交换角色，换另一张图。',
      ),
    ],
    [w('04 · Rehearse one line', '04 · 试说一句'), motto],
    [
      w('05 · Offer alternatives', '05 · 给孩子选择'),
      w(
        'Let students point, draw, use their home language or observe first. For a challenge, ask what they could do with a smaller clue.',
        '允许指认、画图、用熟悉的语言或先旁观。进阶时追问，少给一点线索能做到哪一步？',
      ),
    ],
  ]
  const main = [
    [
      '0–5',
      w('Model a snag · slides 1–2', '教师示范 · 课件 1–2'),
      w(
        'Fold a sheet in half. Pause. “I can line up the edges, but which way do I fold now?” Contrast “Do it for me” with asking for a single fold.',
        '把纸对折后停下。“我会把边对齐，接下来朝哪边折呢？”再说“你替我折好吧”，请全班比较两个请求。',
      ),
      w(
        '“They both want help.” Ask which request tells you where to start.',
        '学生可能说“都在求助”。追问“听到哪一句，你更知道从哪里帮起？”',
      ),
    ],
    [
      '5–10',
      w('Help menu · slide 3', '五种选择 · 课件 3'),
      w(
        'Read the poster together. Cover a word in the directions. “What help would make the next step possible?” Let students point to an option.',
        '一起读海报。遮住说明中的一个词，问“现在怎样帮你，你就能继续？”可以指选一张卡。',
      ),
      w(
        'If someone chooses a full demonstration, ask where to pause so they can take over.',
        '有人想看完整示范，就问“我在哪里停一下，你想接着做？”',
      ),
    ],
    [
      '10–15',
      w('Secret Builder A · slide 4', '秘密建筑师 A · 课件 4'),
      w(
        'Architect describes A without showing it. Builder arranges pieces. Pause after each clue. Compare with the picture only after the builder is ready.',
        '建筑师看图 A，只说不展示。搭建师摆图。每给一条线索就停一下，等搭建师说准备好了再揭图核对。',
      ),
      w(
        'If a pair goes quiet, point to one piece and ask “What do we know about this one?”',
        '如果两人都沉默，指一张卡问“关于这块，我们已经知道什么？”',
      ),
    ],
    [
      '15–20',
      w('Swap roles · slide 5', '交换角色 · 课件 5'),
      w(
        'Trade places and use B. Before giving a clue ask “Would you like a hint, a demonstration or some time?” Respect the answer.',
        '交换角色，用图 B。给提示前先问“你想要线索、示范，还是一点时间？”尊重对方的选择。',
      ),
      w(
        'If one child takes over, return the pieces. Invite the builder to choose the next move.',
        '如果同伴接手了全部操作，把卡片还给搭建师，请他决定下一步。',
      ),
    ],
    [
      '20–25',
      w('Exit ticket · slides 6–7', '离堂小条 · 课件 6–7'),
      w(
        'Draw or say one tricky part and the words that helped. Model the home question. Send page 7 home. Keep the game route a surprise.',
        '画或说出卡点和有用的一句话。示范家庭问题，带回第 7 页，预留迷宫路线让孩子自己探索。',
      ),
      w(
        'Ask “After that clue, what did you do yourself?” Offer a quiet response instead of public sharing.',
        '追问“得到线索后，你自己又做了什么？”可以私下回答。',
      ),
    ],
  ]
  const cases = [
    [
      w('A word is new', '有个词不认识'),
      w('Ari knows the math but not the word “pair.”', '小安会计算，但不懂“一对”的意思。'),
      w('Could you explain “pair” without solving it?', '请解释一下“一对”，先别算，好吗？'),
    ],
    [
      w('A tricky beginning', '不知道怎么开始'),
      w(
        'Milo has never folded a boat. The first picture confuses him.',
        '米洛从没折过船，看不懂第一幅图。',
      ),
      w('Can you show one fold and let me try?', '能示范第一折，再让我试试吗？'),
    ],
    [
      w('The tower wobbles', '塔总在晃'),
      w('Pip can place the roof if the base stays still.', '如果底座不动，皮皮就能放好屋顶。'),
      w('Can you hold the base while I add the roof?', '我装屋顶时，可以帮我扶住底座吗？'),
    ],
  ]
  const days = [
    [
      w('Secret Builder', '秘密建筑师'),
      '25',
      w(
        'Use a paper fold and two hidden patterns to practise specific requests.',
        '从折纸示范到两轮搭建，让学生把“我不会”说得更具体。',
      ),
      w(
        'At home · Treehouse Trail. Bring back one moment when a clue helped or you chose to try alone.',
        '回家玩树屋探险。明天说一说，哪次你用了线索，哪次你想自己试？',
      ),
    ],
    [
      w('Help detectives', '求助小侦探'),
      '5',
      w(
        '1 min · Recall one tricky moment from class or the maze. 3 min · Read the three case cards. Partners choose a request and explain why. 1 min · Change one detail and ask again.',
        '1 分钟回忆搭建或迷宫中的一个卡点。3 分钟读三张情境卡，同桌说一句请求并说明理由。最后 1 分钟换一个条件再问。',
      ),
      w(
        'If Ari now knows the word but not the first step, would you offer the same help?',
        '如果小安已经懂了词义，却不知道第一步怎么算，还需要同一种帮助吗？',
      ),
    ],
    [
      w('How much is enough?', '帮到哪里刚刚好？'),
      '8',
      w(
        '2 min · Ask someone to continue a circle–square pattern. Respond three ways on slide 9. 4 min · Pairs try the three responses in turn. 2 min · Ask when the learner could take over.',
        '2 分钟请一位学生接着画圆形、方形交替的图案，按第 9 张课件演三种回应。4 分钟同伴轮换尝试。2 分钟讨论哪里能把笔交回去。',
      ),
      w(
        'At home · Firefly Rescue. Notice whether a slower replay or one clue helps you continue.',
        '回家玩萤火虫救援。留意慢放和只看一步，哪种更适合这一次？',
      ),
    ],
    [
      w('Use it today', '今天就用一次'),
      '3',
      w(
        'During regular work, ask “Where are you stuck?” Wait. Offer the requested support, then hand the task back. Invite a volunteer to compare with the fireflies or the pattern.',
        '在日常作业中问“你卡在哪里？”等一等，按需帮忙，再把任务交还给学生。请自愿者对照昨天的图案或萤火虫游戏。',
      ),
      w(
        'At home · Swap roles for three minutes. Bring a spoken or drawn reflection. Playing online is optional.',
        '回家交换角色练三分钟。明天可以口述或带一幅画，不要求玩过线上游戏。',
      ),
    ],
    [
      w('A new puzzle', '陌生任务挑战'),
      '7',
      w(
        '3 min · Present the mystery on slide 11 with the help menu covered. Observe before prompting. 2 min · Ask what information was missing. 2 min · Share a home or class example and choose a strategy.',
        '3 分钟展示课件 11，收起海报，先观察再提示。2 分钟说说缺了什么信息。2 分钟分享一个家里或课堂的例子，选出下次的策略。',
      ),
      w(
        'Give the missing clue on request or after a pause. The bird is left of the star. The leaf is right of it. Accept more than one order until the clue is given.',
        '学生追问或稍等片刻后给线索“小鸟在星星左边”。树叶在右边。给出线索前，两种顺序都合理。',
      ),
    ],
  ]
  const watch = [
    [
      w('Identifies the tricky part', '指出具体卡点'),
      w(
        'Ask the class to point to the last step that made sense.',
        '下一次让大家指一指最后看懂的那一步。',
      ),
    ],
    [
      w('Makes a specific request', '提出具体请求'),
      w(
        'Use two puppets to finish “I understand ___ but I need ___.”',
        '下次让两个木偶轮流补完“我懂了……，还需要……”。',
      ),
    ],
    [
      w('Chooses the kind of help', '选择合适的帮助'),
      w(
        'Offer a choice of a clue or one demonstration. Compare what comes next.',
        '让同学任选提示或一步示范，再比较之后能做什么。',
      ),
    ],
    [
      w('Resumes after support', '获得帮助后继续尝试'),
      w(
        'Practise pausing and handing the pencil back after one step.',
        '下一次示范一步后停下，把笔还给搭档。',
      ),
    ],
  ]
  return { focus, names, ladder, safety, main, days, prep, cases, watch, motto }
}
