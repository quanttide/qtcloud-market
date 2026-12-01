/**
 * 画像清单——源头是 profile 的 persona.md。
 * 业务 > 画像、内容、渠道、活动：画像排最前，从模糊到精确。
 */

export interface Persona {
  name: string
  note: string
}

export const personas: Persona[] = [
  {
    name: '浅用 AI 的未编程者',
    note: '有过浅浅的 AI 使用经验、但没有做过编程的人：用过 AI，却把编程当成一道自己跨不过的门槛。',
  },
  {
    name: '门槛是纸糊的',
    note: '浅用 AI 是入口——跟着做完一个实践项目就明白，门槛不是真的，是没动手之前的一层错觉；说「门槛是纸糊的」不如让他看到同画像的人发出来的活作品。',
  },
  {
    name: '现场验证',
    note: '学生自述「第一次用 gpt 是被它的简洁吸引」「后面考虑 ds，便宜」——价格敏感、自己摸路的初学者，与本画像一致。',
  },
]
