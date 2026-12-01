/**
 * 关键信息——按 qtcloud 核心定位（隐性经验显性化、显性经验系统化）重组，
 * 有意识地展示要点，不整段搬宣传册原文。
 */

export interface Item {
  name: string
  note: string
}

/** 学员端/业务档案投影站：产品官网的实物入口 */
export const LITE_URL = 'https://lite.market.cloud.quanttide.com/'

export const problems: Item[] = [
  {
    name: '经验锁在人脑',
    note: '打法、话术、找人的门道，全在老板和老销售脑子里——人一走，公司就不知道怎么获客。',
  },
  {
    name: '证据锁在墙内',
    note: '案例、氛围、真实做法躺在内部群里，市场看不见，客户分不出你和别人有什么两样。',
  },
  {
    name: '工具接不住',
    note: '营销 SaaS 记「发了多少、点了多少」，不存「为什么对谁这么说」；文档存了没人照着用，很快就烂。',
  },
]

export const steps: Item[] = [
  {
    name: '显性化',
    note: '把说不清的打法提炼成能看、能查、能传的档案：卖给谁、说什么、去哪找、什么时候动，一段一段逼出来。',
  },
  {
    name: '系统化',
    note: '档案不是文件堆——活动从档案长、案例从循环长，新人照档案接班，越用越准。',
  },
]

export const gains: Item[] = [
  {
    name: '一本活档案',
    note: '画像、内容、渠道、活动四段齐全，全公司随时看、随时更。',
  },
  {
    name: '离了谁都能转',
    note: '老带新读档上手，同样的讨论不用重讲；老王请假，系统不请假。',
  },
  {
    name: '对外一面墙',
    note: '档案投影成公开的业务档案站，把墙内的证据摆给市场看。',
  },
]

export const showcase: Item = {
  name: '真实业务档案',
  note: 'AI 编程班的画像、内容、渠道、活动摆在一个站上——先看实物，再谈别的。',
}
