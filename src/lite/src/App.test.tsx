import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { cases } from './data/content'
import { activities } from './data/activity'
import { entries, signals } from './data/channel'

describe('案例摊晒站', () => {
  it('五段按序：案例墙 → 过程记录 → 活动 → 入口 → 市场信号', () => {
    render(<App />)

    const headings = screen.getAllByRole('heading', { level: 2 })
    expect(headings.map((h) => h.textContent)).toEqual([
      '案例墙',
      '过程记录',
      '活动（按顺序）',
      '入口',
      '市场信号',
    ])
  })

  it('活动按逻辑顺序：演示最先，拉新收尾', () => {
    expect(activities.map((a) => a.name)).toEqual([
      '演示',
      '自媒体发布',
      '投放',
      '拉新',
    ])
  })

  it('案例分墙与过程：墙四张、过程一张', () => {
    const wall = cases.filter((item) => item.kind !== '过程')
    const processes = cases.filter((item) => item.kind === '过程')

    expect(wall).toHaveLength(4)
    expect(processes).toHaveLength(1)
  })

  it('活动都标状态：一个进行中、三个未开始', () => {
    render(<App />)

    expect(screen.getAllByText('进行中')).toHaveLength(1)
    expect(screen.getAllByText('未开始')).toHaveLength(3)
  })

  it('入口给学员端链接，市场信号有据', () => {
    render(<App />)

    const link = screen.getByRole('link', { name: /去上课/ })
    expect(link).toHaveAttribute('href', 'https://lite.class.quanttide.com/')
    expect(entries[0].url).toBe('https://lite.class.quanttide.com/')
    expect(signals).toHaveLength(1)
    expect(signals[0]).toContain('500+ 阅读')
  })
})
