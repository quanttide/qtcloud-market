/**
 * 内容清单：案例墙与过程记录——源头是 profile 的 content.md。
 * 数量即策略：堆数量就是可信度，不解释、把东西摆出来。
 * 库存十来个还在涨，这里先上档案里已知名字的。
 */

export type CaseKind = '作品' | '官方' | '过程'

export interface CaseItem {
  name: string
  kind: CaseKind
  summary: string
  /** 可玩链接——有就给「玩一下」，没链上的先只展示 */
  url?: string
  /** 在发 = 录屏已发/正在发；在改 = 作品还在改 */
  status: '在发' | '在改'
}

/** 案例墙（成品与官方对照锚）与过程记录分开两段摆 */
export const cases: CaseItem[] = [
  {
    name: '咖啡店游戏',
    kind: '作品',
    summary: '想开咖啡店的人被它钩住——每个作品是一个入口，堆得越多，钩住的人越宽。',
    status: '在发',
  },
  {
    name: '复刻夜市',
    kind: '作品',
    summary: '摆摊题材的游戏，链接一扔别人点开就能玩——作品是活的。',
    status: '在发',
  },
  {
    name: '互动小说',
    kind: '作品',
    summary: '吸引想写东西的人；还在改，改完就发。',
    status: '在改',
  },
  {
    name: '官方参考答案',
    kind: '官方',
    summary: '对照的锚：学生作品与它一一对照，成果可核查。',
    status: '在发',
  },
  {
    name: '复刻夜市（学习记录）',
    kind: '过程',
    summary: '学生自己写的学习记录，连着游戏一起发出来——过程同样是料，同样不用组织。',
    status: '在发',
  },
]

/** 库存口径（来自档案）：十来个案例，比开局的三四个翻了倍，还在涨 */
export const inventoryNote =
  '当前库存十来个（学生做的五六个、另一位学员一个、免费学员一个、加官方版本），比开局的三四个翻了倍，还在涨。'
