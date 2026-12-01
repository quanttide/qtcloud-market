/**
 * 渠道清单、入口与市场信号——源头是 profile 的 channel.md。
 * 业务 > 画像、内容、渠道、活动：渠道排第三。
 */

export interface Channel {
  name: string
  note: string
}

export const channels: Channel[] = [
  {
    name: '短视频平台投放',
    note: '把素材往短视频平台投，一个一个发，仿抖音小游戏：先放一部分给用户看，到高潮部分吊胃口，引导进来体验——投的是钩子不是大纲。',
  },
  {
    name: '人员拉新',
    note: '动员参与过课程的人员拉新：他们自己走完了「门槛是纸糊的」全过程，是最有说服力的证人；拉新用券计价，放进价目表按件计价。',
  },
  {
    name: '去哪找人',
    note: '不去程序员堆里找：小红书、抖音搜「AI 编程」「不会代码做网站」「AI 做小游戏」，发帖的和评论的都是目标——投放与找人是同一个动作，视频发出去，评论区就是名单。',
  },
  {
    name: '评论区收口',
    note: '固定一句置顶回复/私信话术，把人接到演示那条线上——名单不会自己动。',
  },
]

/** 入口：有链接的渲染成链接，没链接的只展示 */
export interface Entry {
  label: string
  url?: string
  note: string
}

export const entries: Entry[] = [
  {
    label: '学员端',
    url: 'https://lite.class.quanttide.com/',
    note: '已上线的课都在那里，从这里进去。',
  },
  {
    label: '小红书',
    note: '学生作品原型的自然内容发在那儿——作品自己带传播，链接可玩即渠道。',
  },
]

/** 市场信号：已有的公开反馈，来自档案的流量盘点 */
export const signals: string[] = [
  '小红书一条学生作品原型的自然帖子 500+ 阅读、几十个赞——市场对「学生做出来的东西」明确感兴趣。',
]
