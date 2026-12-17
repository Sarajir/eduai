import type { Week, Words } from '../town/common'
export function practice(week: Week, w: Words) {
  const scenes = {
    1: () => ({
      name: w('Feeling clues', '心情放大镜'),
      goal: w('See it another way.', '同一件事，换个想法。'),
      image: 'oops',
      rounds: [
        [
          w(
            'Milo sees an empty plate. What was he hoping for?',
            '米洛看到一块空盘子。他刚才在想什么？',
          ),
          w('Save a slice for Pip', '想给皮皮留一块'),
          w('He might feel sad. There is nothing left for Pip.', '他可能有点失落。想留的蛋糕没有了。'),
          w('Guests would like it', '希望客人喜欢蛋糕'),
          w('He might feel proud. They ate every crumb!', '他可能很得意。大家吃得一块不剩！'),
        ],
        [
          w('Pip watches the rain. What was his plan?', '皮皮盯着窗外的雨。他准备做什么？'),
          w('Jump in puddles', '穿雨靴踩水'),
          w('More rain means more puddles. He might be excited.', '雨越大，水坑越多。他可能很兴奋。'),
          w('Carry a drawing to school', '带纸画去学校'),
          w('Paper gets wet. He might worry about the picture.', '纸画怕水。他可能担心画被淋湿。'),
        ],
        [
          w(
            'Bunny holds a gift tightly. How could you tell how he feels?',
            '小兔把礼物抱得紧紧的。你想怎么知道他的心情？',
          ),
          w('Guess he is happy', '猜猜他很高兴'),
          w('Maybe. What if he is afraid of dropping it?', '这是一个猜想。要是他怕礼物掉了呢？'),
          w('Ask how he feels', '问他现在感觉怎样'),
          w('He can tell you or take a moment to think.', '他可以告诉你，也可以先想一想。'),
        ],
      ],
      transfer: [
        w(
          'The bell rings. One friend runs in. Another walks slowly. How might they feel?',
          '上课铃响了，一个朋友跑进教室，另一个慢慢走。两人可能在想什么？',
        ),
        w('What was each hoping to do?', '想想他们各自盼着什么。'),
        w(
          '“I’m happy to see my friend.” “I’m sad to leave my drawing.”',
          '“我想见同桌，所以很开心。”“我还想接着画，有点舍不得。”',
        ),
      ],
    }),
    2: () => ({
      name: w('Body radar', '身体小雷达'),
      goal: w('Find a comfortable pace.', '发现信号，选个节奏。'),
      image: 'sing',
      rounds: [
        [
          w(
            'Pip just ran onstage. His heart is fast. What do you notice?',
            '皮皮刚跑上台，心跳很快。你注意到什么？',
          ),
          w('He ran fast', '他跑得很快'),
          w('Running can do that. You could ask Pip.', '跑步也会让心跳加快。可以先问问他。'),
          w('He must be afraid', '他一定害怕'),
          w('A fast heart alone cannot tell us how he feels.', '只知道心跳快，还不知道他的心情。'),
        ],
        [
          w('Bunny gives the pause signal. What can the band do?', '小兔举起暂停手势。乐队怎么办？'),
          w('Play a few more beats', '再敲几下'),
          w('Bunny is waiting. Try one quiet beat.', '小兔正在等大家停。试着一起安静一拍。'),
          w('Put the sticks down', '放下鼓棒，看看他'),
          w('You saw the signal. Bunny has time to decide.', '你看到了信号。他有时间决定下一步。'),
        ],
        [
          w('Bunny needs a moment. Speak for him.', '小兔还没准备好。试着替他说一句。'),
          w('I’ll listen first', '我先听一轮'),
          w('You can join when ready.', '你可以先听，等准备好再加入。'),
          w('I’ll hum softly', '我想轻轻哼'),
          w('A small sound can be a good first step.', '先试一个小声音也可以。'),
        ],
      ],
      transfer: [
        w(
          'Your turn to read. You hold the book tightly. What could you do?',
          '讲故事轮到你了，手里把书攥得很紧。你可以怎么做？',
        ),
        w('Try a signal a partner could see.', '试着做一个别人看得懂的手势。'),
        w('“I need a moment. Then I’ll read the first line.”', '“我想先停一下，等会儿读第一句。”'),
      ],
    }),
    3: () => ({
      name: w('Request repair', '请求修理铺'),
      goal: w('Make a request clear.', '让搭档听懂要做什么。'),
      image: 'kite',
      rounds: [
        [
          w(
            'A kite string covers your drawing. What could you say?',
            '桌边的风筝线压住了画纸。你想怎么说？',
          ),
          w('Fix it, please', '你弄好一点'),
          w('Your friend may need to know which part.', '伙伴还不知道要动哪里。可以指一指线。'),
          w('Move the string right, please', '请把线往右挪一点'),
          w('Now your friend knows what to move and where.', '伙伴知道要动什么，也知道往哪儿挪。'),
        ],
        [
          w('Deer takes your paper without asking.', '小鹿没问就拿走了你的剪纸。'),
          w('Stop. Give it back, please', '停一下，请把剪纸还我'),
          w('One clear sentence can be enough.', '一句话就可以把界限说清楚。'),
          w('Explain everything first', '我得先解释三件事'),
          w('You can say stop now or get an adult.', '可以先说停，需要时直接找大人。'),
        ],
        [
          w('A friend says no to lending a marker.', '朋友不想借出彩笔。怎么办？'),
          w('Use my pencil', '换自己的铅笔'),
          w('You heard their answer and found a new way.', '你听见了对方的回答，也找到了办法。'),
          w('Keep asking until they agree', '再问到他答应'),
          w('They said no. Give them space.', '他已经说了不。给他一点空间吧。'),
        ],
      ],
      transfer: [
        w(
          'A bag is on your chair again. What could you say?',
          '同桌总把书包放到你的椅子上。你会说哪一句？',
        ),
        w('Where could the bag go?', '说清楚你希望书包放到哪里。'),
        w(
          '“I need my seat. Please move your bag beside the desk.”',
          '“我想坐下，请把书包移到桌子旁。”',
        ),
      ],
    }),
    4: () => ({
      name: w('Walk with me', '陪伴小队'),
      goal: w('Help a friend find support.', '陪朋友找到帮手。'),
      image: 'owl',
      rounds: [
        [
          w('Deer dislikes a nickname. What can you do?', '小鹿说不喜欢别人叫的外号。你怎么办？'),
          w('Ask to hear it again', '请他再说一遍外号'),
          w(
            'No need to repeat it. Ask what name Deer likes.',
            '不用重复不喜欢的称呼。可以问他喜欢什么名字。',
          ),
          w('Ask what to call Deer', '问他想被怎么叫'),
          w('Use the name Deer chooses.', '听完后，用他喜欢的名字叫他。'),
        ],
        [
          w('Deer wants to talk to a teacher privately.', '小鹿想找老师，又不想在大家面前讲。'),
          w('Help pass a note', '陪他递一张纸条'),
          w('It can just say “Can we talk privately?”', '可以只写“我想单独聊聊”。'),
          w('Let the class guess why', '让全班猜怎么了'),
          w('Deer wants privacy. Let Deer choose.', '他想私下说。先把选择留给他。'),
        ],
        [
          w('The teacher is busy. Deer still needs help.', '老师正在忙，小鹿还需要帮忙。'),
          w('Only wait for this teacher', '只能等这位老师'),
          w('You can also tell another trusted adult.', '还可以去找另一位可信的大人。'),
          w('Find the teacher on duty', '一起去找值班老师'),
          w('You can get help right away.', '不必先和对方争论，可以直接求助。'),
        ],
      ],
      transfer: [
        w(
          'Bunny hears an unwanted name at the field. How could you help?',
          '小兔在球场上又听到不喜欢的称呼。怎样陪他求助？',
        ),
        w('Leave names out. No need to repeat the nickname.', '不必说出外号，也不用说真实姓名。'),
        w(
          '“I can come with you to the coach or another trusted adult.”',
          '“我可以陪你去找教练。教练不在，我们就找值班老师。”',
        ),
      ],
    }),
    5: () => ({
      name: w('Help detectives', '求助小侦探'),
      goal: w('Spot the tricky part.', '找出卡在哪里。'),
      image: 'builders',
      rounds: [
        [
          w('Ari can do the math but stops at “pair.”', '小安会算数，可是读到“一对”就停下了。'),
          w('Solve it for me', '帮我算出答案'),
          w('Ari still wonders what “pair” means.', '有了答案，小安还不知道“一对”的意思。'),
          w('What does “pair” mean?', '“一对”是什么意思？'),
          w(
            'Two socks make a pair. Ari can do the math now.',
            '两只袜子凑成一对。现在小安可以自己算啦。',
          ),
        ],
        [
          w('Milo wants to fold a boat. The first fold is tricky.', '米洛想自己折船，只看不懂第一步。'),
          w('Show just the first fold?', '能只示范第一折吗？'),
          w('The paper comes back. Milo can try.', '伙伴示范后把纸还给米洛。轮到他试了。'),
          w('Make the boat for me', '请替我把船折完'),
          w(
            'The boat is ready. How could Milo still practise the first fold?',
            '船做好了。米洛还想试试第一折，可以怎么问？',
          ),
        ],
        [
          w('Pip can fit the roof, but the base wobbles.', '皮皮会装屋顶，可是底座一直晃。'),
          w('Explain how to fit the roof', '给我讲一遍屋顶怎么装'),
          w('Pip knows that part. What keeps moving?', '屋顶他会装。还有什么在晃？'),
          w('Hold the base while I fit the roof?', '我装屋顶，你扶住下面好吗？'),
          w('With the base steady, Pip adds the roof.', '搭档扶稳了底座，皮皮自己安好了屋顶。'),
        ],
      ],
      transfer: [
        w(
          'You can tie the bow but the wrapping keeps slipping. What could you ask?',
          '你会系蝴蝶结，可是包裹的纸一直散开。想请搭档做什么？',
        ),
        w('Which part would you like to do yourself?', '哪一步你想留给自己？'),
        w('“Could you hold the paper while I tie the bow?”', '“请你按住纸角，我来系蝴蝶结。”'),
      ],
    }),
    6: () => ({
      name: w('After the race', '赛后麦克风'),
      goal: w('Notice the effort.', '说出你看到的努力。'),
      image: 'friends',
      rounds: [
        [
          w('Bunny’s boat is behind. What did you see?', '小兔的船落后了。你是小记者，看见了什么？'),
          w('Bunny is bad at this', '小兔很差劲'),
          w('That is a judgment. What did the camera see?', '这是评价。试试只讲镜头拍到的动作。'),
          w('Bunny fixed the bow', '他把船头重新折好了'),
          w('That detail shows the effort.', '这个细节让大家看见了他的努力。'),
        ],
        [
          w('A friend loses and wants quiet.', '朋友输了一轮，想安静一会儿。'),
          w('Okay, I’ll wait here', '好，我在这儿等你'),
          w('They can come back when ready.', '朋友可以按自己的节奏回来。'),
          w('Smile! Play again now', '快笑一个，再来一轮'),
          w('They asked for a break. Give them time.', '他现在想休息，先听听他的选择。'),
        ],
        [
          w('Your boat arrives first.', '自己的船先到岸了。'),
          w('Why are you so slow?', '你怎么这么慢'),
          w(
            'That might sting. What else could you say?',
            '这句话可能让朋友更难过。什么话能让两个人都舒服些？',
          ),
          w('I’m happy! Thanks for playing', '我好开心，谢谢你和我玩'),
          w('You can celebrate and thank your friend.', '你可以庆祝，也可以感谢朋友。'),
        ],
      ],
      transfer: [
        w(
          'Your friend’s tower fell just before the end. What could you say?',
          '搭积木比赛结束了，朋友的塔最后一刻倒了。你可以怎么回应？',
        ),
        w('What did you see them do?', '他做了哪个你能看见的动作？'),
        w(
          '“I saw you try twice to build the bridge. Want a break?”',
          '“我看见你试了两次才搭好桥面。想休息一下吗？”',
        ),
      ],
    }),
    7: () => ({
      name: w('Listen closely', '听清那句话'),
      goal: w('Catch a change in meaning.', '抓住改变意思的词。'),
      image: 'swap',
      rounds: [
        [
          w('“I want to watch first.” What could you echo?', '“我想先看一会儿。”伙伴听成了什么？'),
          w('You don’t want to play', '你不想玩了'),
          w('Watching first still leaves room to join.', '“先看”还留着之后加入的机会。'),
          w('You want to watch first, right?', '你想先看看，对吗？'),
          w('You kept “first” and checked.', '你保留了“先”，也在等对方确认。'),
        ],
        [
          w('“Let’s draw tomorrow.” What can you check?', '“我们明天再画吧。”要确认哪个细节？'),
          w('Tomorrow, right?', '明天，是吗？'),
          w('You noticed the time. Wait for a reply.', '你听到了时间。等搭档点头再定。'),
          w('You don’t like drawing?', '你不喜欢画画？'),
          w('They mentioned time. Check the day first.', '他只提到了时间。可以先问问是今天还是明天。'),
        ],
        [
          w('“I said the red pen.” You took blue.', '“我说的是红笔。”刚才你拿了蓝笔。'),
          w('But I like blue', '可我喜欢蓝色'),
          w('Hear their choice first.', '先听完他想用哪一支，再说自己的想法。'),
          w('Oh, the red one, right?', '哦，你要红色的，对吗？'),
          w('You echoed the correction.', '你把更正过的细节说回去了。'),
        ],
      ],
      transfer: [
        w(
          '“I’ll draw the background alone. We can draw people together later.” What did you hear?',
          '朋友说“我想一个人画背景，等会儿再一起画人物”。你会怎么确认？',
        ),
        w('Which part is shared? When?', '想一想，哪部分一起画？什么时候？'),
        w(
          '“You do the background first. Then we draw people together, right?”',
          '“你先画背景，再一起画人，对吗？”',
        ),
      ],
    }),
    8: () => ({
      name: w('Skill suitcase', '本领旅行箱'),
      goal: w('Pack a useful phrase.', '挑一句带去新地方。'),
      image: 'lantern',
      rounds: [
        [
          w('Pip needs a break during rehearsal.', '第一次排练，皮皮想停一停。哪句话可以带上？'),
          w('Give me a moment, please', '请等我一会儿'),
          w('Add the pause sign from the band.', '可以配上小乐队里用过的暂停手势。'),
          w('I won’t lend my crayons', '我不想借彩笔'),
          w(
            'That works for borrowing. What does Pip need now?',
            '这句话适合借东西时。排练时皮皮需要什么？',
          ),
        ],
        [
          w('A new friend heard only the last rule.', '新同学只听见规则的最后一句。'),
          w('Let’s hurry and start', '赶紧开始吧'),
          w('What part did they miss?', '规则还没听清。可以先问哪一步？'),
          w('Can we hear the beginning again?', '能再说一次开头吗？'),
          w('A specific request helps them get started.', '这次要的是开头，听完就能试一试。'),
        ],
        [
          w('Bunny told an adult. It still happens.', '小兔已经告诉过一位大人，但事情还在发生。'),
          w('Tell another trusted adult', '告诉另一位可信大人'),
          w('You can say “I still need help.”', '可以继续说“我还需要帮助”。'),
          w('Keep it all inside', '自己默默忍着'),
          w(
            'You do not have to handle it alone. Ask for help now.',
            '不需要一个人承担，可以马上找人帮忙。',
          ),
        ],
      ],
      transfer: [
        w(
          'At a new club you missed a direction and the leader is away. Which words will you take?',
          '第一次去新的兴趣班，你没听清要求，也找不到带队老师。你准备带上哪句话？',
        ),
        w('Think of a trusted adult and a backup.', '想一位可以问的大人，再想个备用办法。'),
        w(
          '“Could you say that again?” I can ask another staff member too.',
          '“可以再说一遍吗？”老师不在时，我可以问另一位工作人员。',
        ),
      ],
    }),
  }
  return scenes[week]()
}
