import type { Words } from '../town/common'
export const week6 = (w: Words) => ({
  image: 'toss',
  tuesday: [
    w('Pass the mic', '赛后麦克风'),
    w(
      'Use a paper microphone. Report one action and wait for the racer’s reply.',
      '把纸卷当话筒，轮流当记者。每人只播报一个动作，再听选手回应。',
    ),
    w('What if the racer prefers quiet?', '怎样让赛后不愿说话的人也自在？'),
  ],
  worksheet: [
    w('Sketch the final move.', '用一幅图记录最后一个动作。'),
    w('Write one line to a player. Circle the action.', '你想对选手说哪句话？圈出里面的动作。'),
    w('How might your words change if the result flipped?', '如果比赛结果反过来，你会换哪句话？'),
  ],
  storyPrompt: w(
    'What did your friend do at the last bend?',
    '回想最后一个弯道。你想夸伙伴的哪个动作？',
  ),
  banner: [
    w('After the finish', '终点线之后'),
    w('Beanbag toss', '豆袋投投乐'),
    w('Pick a throw for the basket.', '选力度，试试投进篮子'),
    w('Paper ball cup', '纸团友谊赛'),
    w('Postgame reporters', '赛后小记者'),
  ],
  hook: [
    w('A paper boat slips behind just before the finish.', '只差一步，纸船被超过了。'),
    w('“You lost. Just quit.”', '“输了就别玩啦。”'),
    w('“I’m disappointed. You took that turn so well.”', '“我有点失落。你最后那个转弯真稳。”'),
    w('I feel ___. I noticed you ___.', '我感到___。我注意到你___。'),
  ],
  care: [
    w('No rankings or forced smiles, handshakes or rematches.', '不公布排名，不强迫微笑、握手或再赛。'),
    w(
      'Offer a reporter role. Slide paper boats with a finger.',
      '可以做解说或记动作，用手指移动纸船。',
    ),
  ],
  activity: [
    w(
      'Combine a result with an action. Report only what you saw. The racer names a feeling.',
      '抽赛果卡和动作卡，记者只播报看见的动作，运动员说一句感受。',
    ),
    w(
      'Change the result. Trade roles. Notice a specific effort.',
      '更换赛果，交换角色。记者给一句有细节的鼓励。',
    ),
    w('How could you ask for quiet time?', '如果现在想静一静，可以怎么说？'),
  ],
  cut: [
    w('Ahead', '结果 · 领先'),
    w('Behind', '结果 · 落后'),
    w('Tie', '结果 · 平局'),
    w('Found a route', '动作 · 找准方向'),
    w('Refolded boat', '动作 · 重新折好船'),
    w('Fixed a buoy', '动作 · 扶起浮标'),
  ],
  move1: [
    w('Describe', '说结果'),
    w('Red arrived first.', '红船先到了。'),
    w('Describe the finish only.', '只说终点顺序。'),
  ],
  move2: [
    w('Feel', '允许感受'),
    w('I’m still disappointed.', '我还在失望。'),
    w('Wait before cheering.', '等几秒，不催着开心。'),
  ],
  move3: [
    w('Notice effort', '看见努力'),
    w('You fixed the bow.', '你把船头修好了。'),
    w('Ask for a visible action.', '找一个具体动作。'),
  ],
  move4: [
    w('Decide', '选下一步'),
    w('I’ll sit this one out.', '我想先歇会儿。'),
    w('Offer rest or another try.', '提供休息和再试两种选择。'),
  ],
  story1: [
    w('Win', '赢了'),
    w('A friend packs up.', '朋友在收拾棋子。'),
    w('Thanks for playing.', '谢谢你和我玩。'),
  ],
  story2: [
    w('Loss', '输了'),
    w('Bunny wants to stop.', '小兔不想再比。'),
    w('I’ll take a break.', '我先歇一轮。'),
  ],
  story3: [
    w('Tie', '平局'),
    w('Both arrived together.', '两人都到了。'),
    w('I saw you steady the boat.', '我看见你稳住了船。'),
  ],
  mid: [
    w('Slow-motion replay', '慢镜头解说'),
    w('Turn “great job” into something visible.', '把“你真棒”变成一句能看见的事。'),
    w('Mime a slow throw. Your partner narrates. Swap.', '同桌慢动作演一个投篮，另一人描述，再换。'),
    w('Which action could you try again?', '哪一个动作值得再试？'),
  ],
  transfer: [
    w('Ten seconds', '赛后十秒'),
    w(
      'Wait after a game. Hear feelings before planning a rematch.',
      '游戏后留十秒，先听感受再决定是否继续。',
    ),
  ],
  challenge: [
    w('Puzzle race', '拼图比赛'),
    w(
      'Your team finishes. Another needs one piece. What could you say?',
      '你的队先拼完，另一队还差一块。你会说什么？',
    ),
    w('They want to find it themselves.', '另一队想自己找最后一块。'),
    w('Look for celebration with respect for others.', '观察孩子能否庆祝又尊重别人的选择。'),
  ],
  items: [w('Paper ball', '纸团投杯'), w('Paper slide', '纸片滑行'), w('Sock toss', '袜子投篮')],
  family: [
    w(
      'Take turns aiming a soft object at an empty basket or mark.',
      '用软物轮流对准空篮或桌面目标试一次。',
    ),
    w(
      'Skip scores. Notice one action each. Ask about another turn.',
      '不计分，各说一个注意到的动作，再问要不要继续。',
    ),
    w('What helps after a miss?', '没投中时，哪句话听起来舒服？'),
  ],
  q1: [
    w('My round?', '这一轮怎么样？'),
    w('A hit', '投中了'),
    w('Nearly', '差一点'),
    w('I reported', '我当解说'),
  ],
  q2: [
    w('Feeling?', '心情怎样？'),
    w('Happy', '开心'),
    w('Disappointed', '失落'),
    w('Mixed', '有点复杂'),
  ],
  q3: [
    w('Next?', '下一步呢？'),
    w('Rest', '休息'),
    w('Encourage', '鼓励伙伴'),
    w('Try differently', '换个办法'),
  ],
})
