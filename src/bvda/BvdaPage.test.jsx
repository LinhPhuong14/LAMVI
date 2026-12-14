// @vitest-environment jsdom
// /bvda: QR → thư chào Hội đồng → video giấy dó rồi tới Đông Hồ tự chiếu liền nhau
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, screen, waitFor } from '@testing-library/react'
import { mockApi, renderAt } from '../test/renderApp.jsx'

beforeEach(() => {
  mockApi({})
  HTMLMediaElement.prototype.load = vi.fn()
  HTMLMediaElement.prototype.play = vi.fn(() => Promise.resolve())
})

const video = () => document.querySelector('.bvda-frame video')
const src = () => video().querySelector('source').getAttribute('src')

describe('/bvda', () => {
  it('hiện QR trỏ tới ?xem=1, bấm vào mở thư', async () => {
    renderAt('/bvda')
    expect(await screen.findByRole('heading', { name: 'Thư chào Hội đồng' })).toBeTruthy()
    const img = await screen.findByAltText(/Mã QR/)
    expect(img.getAttribute('src')).toMatch(/^data:image\/png/)
    fireEvent.click(screen.getByRole('button', { name: /Mở thư/ }))
    expect(screen.getByText('Kính gửi Hội đồng,')).toBeTruthy()
  })

  it('quét QR (?xem=1) vào thẳng thư, rồi giấy dó chiếu trước, hết thì Đông Hồ liền sau', async () => {
    renderAt('/bvda?xem=1')
    expect(await screen.findByText('Kính gửi Hội đồng,')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Xem video' }))
    await waitFor(() => expect(video()).not.toBeNull())
    expect(src()).toContain('lang-giay-do')
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled()
    await act(async () => fireEvent.ended(video()))
    expect(src()).toContain('tranh-dong-ho')
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalledTimes(2)
    await act(async () => fireEvent.ended(video()))
    expect(screen.getByRole('button', { name: 'Xem lại video' })).toBeTruthy()
  })
})
