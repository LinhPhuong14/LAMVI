// @vitest-environment jsdom
// /bvda: QR → chuỗi đèn (Tứ Linh bật, 4 bộ dàn ra, cung parabol, thu vào thư) → thư hiện, chạy chữ theo tốc độ viết → tự chiếu video video câu chuyện LAMVI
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
    // Màn đầu (D-180): lời mời ổn định chỗ ngồi; bấm vào thẻ mới sang trang QR
    expect(await screen.findByRole('heading', { name: /take their seats/ })).toBeTruthy()
    expect(screen.queryByAltText(/Mã QR/)).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(await screen.findByRole('heading', { name: 'Tâm Tình của LAMVI' })).toBeTruthy()
    expect((await screen.findByAltText(/Mã QR/)).getAttribute('src')).toMatch(/^data:image\/png/)
    fireEvent.click(screen.getByRole('button', { name: /Mở thư/ }))
    // Chuỗi đèn chạy trước: 5 bộ đèn (Tứ Linh ở giữa), lá thư đã dựng nhưng ẩn (opacity 0), chưa viết chữ
    expect(document.querySelectorAll('.bvda-sl:not(.is-dim)').length).toBe(5)
    expect(document.querySelectorAll('.bvda-sl.is-dim').length).toBe(1) // lớp "tắt" của Tứ Linh (D-177)
    expect(document.querySelector('.bvda-sl.is-lead').getAttribute('src')).toContain('tu-linh')
    expect(document.querySelector('.bvda-letter').classList.contains('is-pending')).toBe(true)
    await wait(3000)
    expect(on()).toBe(0)
    await wait(4700)
    expect(document.querySelector('.bvda-letter').classList.contains('is-shown')).toBe(true)
  })

  it('chữ chạy từng từ theo tốc độ viết, đọc xong tự chiếu video câu chuyện LAMVI', async () => {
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
    expect(src()).toContain('cau-chuyen')
    await act(async () => fireEvent.ended(video()))
    expect(screen.queryByRole('button', { name: 'Xem lại video' })).toBeNull()
    expect(screen.queryByText(/Xin cảm ơn Hội đồng/)).toBeNull()
    expect(video()).not.toBeNull()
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

  it('giọng đọc: tự phát được thì chữ chạy theo giọng, hết giọng đọc nghỉ rồi chiếu video; nút Tắt tiếng/Bật tiếng', async () => {
    let t = 0
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function () {
      this.dispatchEvent(new Event('play'))
      return Promise.resolve()
    })
    vi.spyOn(HTMLMediaElement.prototype, 'paused', 'get').mockReturnValue(false)
    vi.spyOn(HTMLMediaElement.prototype, 'duration', 'get').mockReturnValue(60)
    vi.spyOn(HTMLMediaElement.prototype, 'currentTime', 'get').mockImplementation(() => t)
    vi.spyOn(HTMLMediaElement.prototype, 'currentTime', 'set').mockImplementation((v) => {
      t = v
    })
    renderAt('/bvda?xem=1')
    await waitFor(() => expect(document.querySelector('.bvda-letter')).not.toBeNull())
    await wait(7700)
    expect(document.querySelector('audio').getAttribute('src')).toBe('/audio/bvda-letter.mp3')
    expect(on()).toBeLessThan(3)
    t = 30
    await wait(200)
    expect(on()).toBeGreaterThan(all() * 0.35)
    expect(on()).toBeLessThan(all() * 0.65)
    const mute = screen.getByRole('button', { name: 'Tắt tiếng' })
    fireEvent.click(mute)
    expect(document.querySelector('audio').muted).toBe(true)
    expect(screen.getByRole('button', { name: 'Bật tiếng' })).toBeTruthy()
    t = 60
    await act(async () => fireEvent.ended(document.querySelector('audio')))
    await wait(200)
    expect(on()).toBe(all())
    await wait(2600)
    expect(src()).toContain('cau-chuyen')
  })

  it('giọng đọc bị chặn: chữ vẫn chạy 275 ms mỗi từ và có nút Nghe giọng đọc, bấm thì phát lại từ đầu', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.reject(new Error('NotAllowed')))
    renderAt('/bvda?xem=1')
    await waitFor(() => expect(document.querySelector('.bvda-letter')).not.toBeNull())
    await wait(7700)
    await wait(275 * 5)
    expect(on()).toBeGreaterThan(2)
    const call = screen.getByRole('button', { name: 'Nghe giọng đọc' })
    play.mockImplementation(() => Promise.resolve())
    vi.spyOn(HTMLMediaElement.prototype, 'paused', 'get').mockReturnValue(false)
    fireEvent.click(call)
    await wait(50)
    expect(screen.getByRole('button', { name: 'Tắt tiếng' })).toBeTruthy()
  })

  it('giọng đọc bị chặn: chạm bất kỳ đâu trên trang lần đầu thì bật tiếng và đọc từ đầu (D-172)', async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() => Promise.reject(new Error('NotAllowed')))
    renderAt('/bvda?xem=1')
    await waitFor(() => expect(document.querySelector('.bvda-letter')).not.toBeNull())
    await wait(7700)
    await wait(275 * 5)
    expect(screen.getByRole('button', { name: 'Nghe giọng đọc' })).toBeTruthy()
    play.mockImplementation(() => Promise.resolve())
    vi.spyOn(HTMLMediaElement.prototype, 'paused', 'get').mockReturnValue(false)
    fireEvent.pointerDown(document.body)
    await wait(50)
    expect(screen.getByRole('button', { name: 'Tắt tiếng' })).toBeTruthy()
  })
})
