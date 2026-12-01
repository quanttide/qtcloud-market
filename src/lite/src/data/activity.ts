/**
 * 活动清单——源头是 profile 的 activity.md。
 * 活动不立项，从土里长；顺序是逻辑顺序：
 * 先演示验证「接得住」，再公开摊开，再放大，最后让人带人——
 * 每一步的素材和线索来自上一步，出口都接回演示。
 */

export type ActivityStatus = '进行中' | '未开始'

export interface Activity {
  name: string
  note: string
  status: ActivityStatus
}

export const activities: Activity[] = [
  {
    name: '演示',
    note: '把作品交到具体人面前、停在卡点，两句提示词压轴——这一步产出后面所有发布用的证据与话术。',
    status: '未开始',
  },
  {
    name: '自媒体发布',
    note: '官方发与学员自己发两条腿：录屏和作品一条条摊开，案例还在涨。',
    status: '进行中',
  },
  {
    name: '投放',
    note: '切学生作品的片段投出去，把陌生人接到演示线——素材仍从土里取，不外购制作。',
    status: '未开始',
  },
  {
    name: '拉新',
    note: '学员身边人、选人带动的种子：转化过的人带人回来，回流进循环。',
    status: '未开始',
  },
]
