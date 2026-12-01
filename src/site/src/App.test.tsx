import '@testing-library/jest-dom/vitest'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { problems, steps, gains, LITE_URL } from './content'

describe('产品官网', () => {
  it('四段按序：为什么需要 → 怎么做 → 得到什么 → 先看实物', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      '量潮营销云',
    )
    const headings = screen.getAllByRole('heading', { level: 2 })
    expect(headings.map((h) => h.textContent)).toEqual([
      '为什么需要',
      '怎么做',
      '得到什么',
      '先看实物',
    ])
  })

  it('关键信息齐：三个事实、两步、三个得到', () => {
    expect(problems).toHaveLength(3)
    expect(steps).toHaveLength(2)
    expect(gains).toHaveLength(3)
    expect(steps.map((s) => s.name)).toEqual(['显性化', '系统化'])
  })

  it('首屏点题：核心定位与白话各一句', () => {
    render(<App />)

    expect(screen.getByText(/隐性经验显性化、显性经验系统化/)).toBeInTheDocument()
    expect(
      screen.getByText(/公司怕的不是没发帖，是老王请假就不知道怎么获客/),
    ).toBeInTheDocument()
  })

  it('实物入口指向业务档案投影站', () => {
    render(<App />)

    const link = screen.getByRole('link', { name: /看业务档案/ })
    expect(link).toHaveAttribute('href', LITE_URL)
    expect(LITE_URL).toBe('https://lite.market.cloud.quanttide.com/')
  })
})
