import type { Words } from '../town/common'
export const week8 = (w: Words) => ({
  image: 'stars',
  tuesday: [
    w('Phrase hunt', '台词寻宝'),
    w(
      'Choose a line from an earlier week for each scene. Invite other ways to say it.',
      '从前几周找一句话配给每个情境。请志愿者试试不同答案。',
    ),
    w('Could the same line work somewhere else?', '换一个地方，这句话还合适吗？'),
  ],
  worksheet: [
    w('Draw a place to use your skill.', '画一个你想带着本领去的地方。'),
    w('Write one useful sentence for a character.', '给故事角色写一句用得上的话。'),
    w(
      'Draw two places to find trusted adults. Leave names off.',
      '画两处可以找到可信大人的地方，不写姓名。',
    ),
  ],
  storyPrompt: w('Which line from the festival would you keep?', '庆典里最想留住哪一句话？'),
  banner: [
    w('Carry the light', '把星光带回家'),
    w('Star paths', '星空连线'),
    w('Connect a phrase to a helper.', '连起一句话和一位帮手'),
    w('Pocket stars', '口袋里的星星'),
    w('Town museum', '小镇博物馆'),
  ],
  hook: [
    w('Deer starts a new class with room for one sentence.', '小鹿明天要去新班级，只能带一句话。'),
    w('“I know everything.”', '“我什么都会了。”'),
    w('“If I’m stuck, I can ask for one step.”', '“不懂时，我会说‘能示范一步吗？’”'),
    w('When ___, I can say ___ or go to ___.', '当___时，我可以说___，还可以找___。'),
  ],
  care: [
    w(
      'Keep names private. Go directly to a trusted adult if needed.',
      '不收集真实名字或隐私。需要帮助时可以直接告诉可信大人。',
    ),
    w('Draw alone, ask a partner to read or visit quietly.', '可以独自画展品、请同伴代读或安静参观。'),
  ],
  activity: [
    w(
      'Give each group a scene and exhibit card. Show a familiar line through art or talk.',
      '三组各领一对场景和展品卡。用画或对话展示一句以前学过的话。',
    ),
    w(
      'Visit a new exhibit. Move its line to a different setting. Adapt as needed.',
      '换展台。参观者挑一个不同场景，试着用这句话或改写它。',
    ),
    w('Would the same line work somewhere else?', '换个地方，这句话还管用吗？'),
  ],
  cut: [
    w('First performance', '场景 · 第一次上台'),
    w('Pause sign', '展品 · 暂停手势'),
    w('Unclear rules', '场景 · 规则不清楚'),
    w('Help note', '展品 · 求助纸条'),
    w('Upset friend', '场景 · 朋友不开心'),
    w('Listening comic', '展品 · 倾听漫画'),
  ],
  move1: [
    w('Set a scene', '挑个场景'),
    w('I missed the rules.', '我没听懂规则。'),
    w('Offer two settings.', '给两个场景让孩子选。'),
  ],
  move2: [
    w('Pick words', '选一句话'),
    w('Please say it slowly.', '请再说慢一点。'),
    w('Adapt one poster line.', '从海报挑一句再改。'),
  ],
  move3: [
    w('Find support', '找到支持'),
    w('I can tell a teacher.', '我可以告诉老师。'),
    w('Think privately of a trusted adult.', '私下想一位可信大人。'),
  ],
  move4: [
    w('Backup', '留个备选'),
    w('I can try another adult.', '我还可以找另一位大人。'),
    w('Rehearse asking again.', '练习换人继续求助。'),
  ],
  story1: [
    w('Pause', '想暂停'),
    w('Nervous on stage.', '上台前有点紧张。'),
    w('Could you wait?', '能等我一下吗？'),
  ],
  story2: [
    w('Clarify', '想澄清'),
    w('I heard the last line.', '只听到最后一句。'),
    w('Could you repeat that?', '可以再说一遍吗？'),
  ],
  story3: [
    w('Support', '想求助'),
    w('It is still happening.', '事情还没解决。'),
    w('I still need help.', '我还需要你帮忙。'),
  ],
  mid: [
    w('Travelling words', '一句话旅行'),
    w('Take “please stop” to the playground.', '把教室里的“请停一下”带到操场。'),
    w('Draw a scene. A friend adapts the line. Swap.', '一人抽场景，一人改台词，再换人。'),
    w('When would you go straight to an adult?', '什么情况下需要直接找大人？'),
  ],
  transfer: [
    w('Quiet map', '悄悄想一想'),
    w(
      'Think of two places to find trusted adults. Keep names private.',
      '想好两个可以找到可信大人的地方，不必说出名字。',
    ),
  ],
  challenge: [
    w('New arrival', '新同学来了'),
    w(
      'A new friend missed the rules and cannot find the leader.',
      '新朋友没听懂游戏，还找不到带队老师。',
    ),
    w('Another teacher is on duty.', '附近有另一位值班老师。'),
    w(
      'Listen for useful words and another route to help.',
      '观察是否能选一句话，再找到另一条求助路径。',
    ),
  ],
  items: [
    w('Draw a star', '画一颗星'),
    w('Fold a card', '折一张卡'),
    w('Make a hand star', '用手比星星'),
  ],
  family: [
    w(
      'Picture a place to use your skill. Draw it or keep it private.',
      '在星星旁画一个会用到本领的地方，或悄悄想一想。',
    ),
    w(
      'A grown-up acts as helper. Try a line. Choose a backup privately.',
      '大人扮演帮手，孩子试说一句。再想一个备用帮手，不用写名字。',
    ),
    w('Where else could the words work?', '以后在哪里能再用这句话？'),
  ],
  q1: [w('Where?', '带去哪里？'), w('Class', '教室'), w('Home', '家里'), w('Playground', '操场')],
  q2: [
    w('My skill?', '带走什么？'),
    w('Pause sign', '暂停手势'),
    w('Ask for help', '求助句'),
    w('Listen', '倾听方法'),
  ],
  q3: [
    w('Next?', '下一步呢？'),
    w('Try it', '试一次'),
    w('Tell an adult', '告诉可信大人'),
    w('Try another helper', '找另一位帮手'),
  ],
})
