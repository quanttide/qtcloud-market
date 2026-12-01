/**
 * 渠道入口与市场信号——源头是 profile 的 channel.md。
 * 站是公开的：只上面向公众的面（从哪进来、已有的公开信号），
 * 投放与拉新的内部策略不上站。
 */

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
