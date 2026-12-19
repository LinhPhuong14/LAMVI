// @vitest-environment jsdom
// /bvda: QR → chuỗi đèn (Tứ Linh bật, 4 bộ dàn ra, cung parabol, thu vào thư) → thư hiện, chạy chữ theo tốc độ viết → tự chiếu video giấy dó rồi Đông Hồ
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, screen, waitFor } from '@testing-library/react'
import { mockApi, renderAt } from '../test/renderApp.jsx'

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  mockApi({})
  HTMLMediaElement.prototype.load = vi.fn()
  HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve())
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

const video = () => document.querySelector('.bvda-frame video')
const src = () => video().querySelector('source').getAttribute('src')
const wait = (ms) => act(async () => { await vi.advanceTimersByTimeAsync(ms) })
const on = () => document.querySelectorAll('.bvda-w.is-on').length
const all = () => document.querySelectorAll('.bvda-w').length

describe('/bvda', () => {
  it('hiện QR; bấm vào QR thì đèn bay trước, thư hiện sau (không chồng nhau)', async () => {
    renderAt('/bvda')
    expect(await screen.findByRole('heading', { name: 'Thư chào Hội đồng' })).toBeTruthy()
    expect((await screen.findByAltText(/Mã QR/)).getAttribute('src')).toMatch(/^data:image\/png/)
    fireEvent.click(screen.getByRole('button', { name: /Mở thư/ }))
    // Chuỗi đèn chạy trước: 5 bộ đèn (Tứ Linh ở giữa), lá thư đã dựng nhưng ẩn (opacity 0), chưa viết chữ
    expect(document.querySelectorAll('.bvda-sl').length).toBe(5)
    expect(document.querySelector('.bvda-sl.is-lead').getAttribute('src')).toContain('tu-linh')
    expect(document.querySelector('.bvda-letter').classList.contains('is-pending')).toBe(true)
    await wait(3000)
    expect(on()).toBe(0)
    await wait(4700)
    expect(document.querySelector('.bvda-letter').classList.contains('is-shown')).toBe(true)
  })

  it('chữ chạy từng từ theo tốc độ viết, đọc xong tự chiếu giấy dó rồi Đông Hồ', async () => {
    renderAt('/bvda?xem=1')
    await waitFor(() => expect(document.querySelector('.bvda-letter')).not.toBeNull())
    await wait(7700)
    expect(document.querySelector('h1').textContent).toContain('Kính gửi quý thầy cô, gia đình, bạn bè và những người thân yêu,')
    expect(on()).toBe(0)
    await wait(275 * 5 + 10)
    expect(on()).toBeGreaterThanOrEqual(4)
    expect(on()).toBeLessThan(all())
    expect(video()).toBeNull()
    await wait(275 * all() + 50)
    expect(on()).toBe(all())
    expect(video()).toBeNull()
    await wait(2600)
    expect(video()).not.toBeNull()
    expect(src()).toContain('lang-giay-do')
    await act(async () => fireEvent.ended(video()))
    expect(src()).toContain('tranh-dong-ho')
    await act(async () => fireEvent.ended(video()))
    expect(screen.getByRole('button', { name: 'Xem lại video' })).toBeTruthy()
  })

  it('"Xem video ngay" bỏ qua chạy chữ; tự phát bị chặn tiếng thì phát tắt tiếng + nút Bật tiếng', async () => {
    HTMLMediaElement.prototype.play = vi.fn(function () {
      return this.muted ? Promise.resolve() : Promise.reject(new Error('NotAllowed'))
    })
    renderAt('/bvda?xem=1')
    await waitFor(() => expect(document.querySelector('.bvda-letter')).not.toBeNull())
    await wait(7700)
    fireEvent.click(screen.getByRole('button', { name: 'Xem video ngay' }))
    await wait(50)
    expect(video().muted).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Bật tiếng' }))
    expect(video().muted).toBe(false)
  })
})
