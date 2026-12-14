import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CRAFT_FILMS } from '../data/craftFilms.js'
import { pickFilmSrc } from '../lib/filmSrc.js'
import '@fontsource-variable/fraunces'
import '@fontsource/dancing-script/latin-700.css'
import '@fontsource/dancing-script/vietnamese-700.css'
import '@fontsource/patrick-hand/latin-400.css'
import '@fontsource/patrick-hand/vietnamese-400.css'
import './bvda.css'

// Trang /bvda (bảo vệ đồ án): QR → (quét) thư chào hội đồng → hai video tự chiếu liền nhau.
// [ASSUMPTION] Lời chào do BA soạn tạm theo tinh thần thương hiệu; người dùng chỉnh lại nội dung khi có bản chính thức.
const BVDA_LETTER = {
  greeting: 'Kính gửi Hội đồng,',
  body: [
    'Xin chào quý thầy cô và quý thành viên Hội đồng. Chúng em là nhóm LAMVI, rất vui và biết ơn khi được trình bày dự án trước Hội đồng hôm nay.',
    'LAMVI bắt đầu từ một chiếc đèn giấy dó mang tranh Đông Hồ, nơi nghề giấy của làng nghề truyền thống gặp một lời nhắn gửi hôm nay. Mỗi chiếc đèn đi kèm một phong thư QR để người tặng gửi đi lời chúc của riêng mình.',
    'Sau lá thư này là hai đoạn phim ngắn về làng giấy dó và tranh Đông Hồ: những con người và công đoạn đã làm nên chiếc đèn. Xin mời Hội đồng cùng xem.',
  ],
  closing: 'Trân trọng,',
  signature: 'Nhóm LAMVI',
}

// Hai video chiếu theo thứ tự: làng nghề giấy dó trước, tranh Đông Hồ liền sau
const BVDA_FILMS = [
  { key: 'giay-do', film: CRAFT_FILMS.paper, title: 'Làng nghề giấy dó' },
  { key: 'dong-ho', film: CRAFT_FILMS.dongho, title: 'Tranh Đông Hồ' },
]

const subscribe = () => () => {}

// Đốm sáng bay lên — vị trí cố định theo chỉ số (SSR ổn định), giống phong thư web
const MOTES = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 41 + 5) % 100}%`,
  size: `${3 + ((i * 7) % 7)}px`,
  dur: `${11 + ((i * 5) % 9)}s`,
  delay: `${-((i * 1.7) % 14).toFixed(1)}s`,
}))

// Đèn catalog lơ lửng, toả sáng sau tờ giấy
const Lamp = ({ slug, side }) => <img className={`bvda-lamp is-${side}`} src={`/images/lamps/${slug}-cutout.webp`} alt="" width="120" height="286" loading="eager" decoding="async" />

// Đèn trời (đèn lồng thả ánh sáng) bay lên khi mở thư: vẽ bằng CSS, không dùng đèn LAMVI
const RELEASE_MS = 3600
const LANTERNS = [
  { left: '10%', w: 34, delay: 0, dur: 3.4 },
  { left: '78%', w: 44, delay: 0.2, dur: 3.6 },
  { left: '28%', w: 28, delay: 0.4, dur: 3.2 },
  { left: '62%', w: 30, delay: 0.6, dur: 3.4 },
  { left: '46%', w: 38, delay: 0.8, dur: 3.6 },
  { left: '88%', w: 24, delay: 1, dur: 3.2 },
  { left: '4%', w: 26, delay: 1.1, dur: 3.3 },
]
const Risers = () => (
  <div className="bvda-risers" aria-hidden="true">
    {LANTERNS.map((r) => (
      <i key={r.left} style={{ left: r.left, width: r.w, height: r.w * 1.3, animationDelay: `${r.delay}s`, animationDuration: `${r.dur}s` }} />
    ))}
  </div>
)

// Mây vân (mây cuộn) kiểu hoạ tiết Việt: đầu xoắn ốc, thân lượn sóng, nét đôi — vẽ tay bằng SVG, không dùng chữ Hán hay mái cung điện
const Van = ({ className, flip }) => (
  <svg className={`bvda-van ${className}`} style={flip ? { transform: 'scaleX(-1)' } : undefined} viewBox="0 0 240 90" aria-hidden="true">
    <g fill="none">
      <path d="M52 58c-14 0-24-9-24-21s9-21 21-21 19 8 19 18-7 15-15 15-12-6-12-12 5-9 9-9" />
      <path d="M58 64c24 0 34-12 58-12s30 12 52 12 28-9 42-9" />
      <path d="M66 74c20 0 30-9 50-9s26 9 44 9 24-6 36-6" />
      <path d="M186 55c-9-1-14-7-14-14s6-13 13-13 12 5 12 11-4 9-9 9-7-3-7-6 2-5 5-5" />
    </g>
  </svg>
)
const VAN = [
  { cls: 'v1', flip: false },
  { cls: 'v2', flip: true },
  { cls: 'v3', flip: false },
  { cls: 'v4', flip: true },
  { cls: 'v5', flip: false },
  { cls: 'v6', flip: true },
]
// Dải mây xoắn lặp ở chân trang
const VanBand = () => (
  <svg className="bvda-van-band" width="100%" height="34" aria-hidden="true">
    <defs>
      <pattern id="bvda-van-tile" width="96" height="34" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path d="M6 26c10 0 14-6 22-6s10 6 18 6 12-5 20-5 10 5 18 5" />
          <path d="M30 20c-6 0-9-4-9-8s4-8 9-8 8 3 8 7-3 6-6 6-5-2-5-4 2-3 3-3" />
          <path d="M78 21c-5 0-8-3-8-7s3-7 8-7 7 3 7 6-3 5-5 5-4-2-4-3" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="34" fill="url(#bvda-van-tile)" />
  </svg>
)
// Hoạ tiết góc thiệp, nét mảnh caramel
const Corner = ({ pos }) => (
  <svg className={`bvda-corner is-${pos}`} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M2 38V8Q2 2 8 2h30M8 38V14Q8 8 14 8h24" fill="none" />
    <circle cx="14" cy="14" r="2" />
  </svg>
)
// Hoa sen giữa hai nét mảnh: đường phân cách tinh tế (hoạ tiết sen theo design rules)
const Lotus = ({ className = '' }) => (
  <svg className={`bvda-lotus ${className}`.trim()} viewBox="0 0 120 20" aria-hidden="true">
    <path d="M2 10h44M74 10h44" fill="none" />
    <path d="M60 3c3 3 5 6 5 10-2-1-4-1-5 0-1-1-3-1-5 0 0-4 2-7 5-10Zm-9 4c3 1 5 4 6 7-2 0-4 1-5 2-1-3-2-6-1-9Zm18 0c1 3 0 6-1 9-1-1-3-2-5-2 1-3 3-6 6-7Z" />
    <circle cx="50" cy="10" r="1.6" />
    <circle cx="70" cy="10" r="1.6" />
  </svg>
)
// Mây cuộn mờ ở chân thiệp
const Cloud = ({ pos }) => (
  <svg className={`bvda-cloud is-${pos}`} viewBox="0 0 120 40" aria-hidden="true">
    <path d="M4 34c0-8 7-12 14-10 1-8 12-12 19-7 4-6 15-6 18 2 7-4 15 1 14 8 6-1 11 3 11 7M24 34c0-4 4-6 8-5M60 34c0-3 3-5 6-4" fill="none" />
  </svg>
)
const Paper = ({ className, children, ...rest }) => (
  <section className={`bvda-card ${className}`} {...rest}>
    {['tl', 'tr', 'bl', 'br'].map((c) => (
      <Corner key={c} pos={c} />
    ))}
    <Cloud pos="l" />
    <Cloud pos="r" />
    {children}
  </section>
)

function QrCode({ url, onOpen }) {
  const [png, setPng] = useState(null)
  useEffect(() => {
    let alive = true
    import('qrcode')
      .then((m) => m.default.toDataURL(url, { margin: 2, width: 720, errorCorrectionLevel: 'M', color: { dark: '#3f200b', light: '#faf3e1' } }))
      .then((d) => alive && setPng(d))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [url])
  return (
    <button type="button" className="bvda-qr" onClick={onOpen} aria-label="Mở thư chào Hội đồng">
      {png ? <img src={png} alt="Mã QR mở thư chào Hội đồng" width="260" height="260" /> : <span className="bvda-qr-wait" aria-hidden="true" />}
    </button>
  )
}

// Tốc độ viết: 275 ms mỗi từ (~218 từ/phút, nhanh hơn bản đầu 330 ms thêm 1,2 lần). Chữ được "viết" ra từng từ như nét bút, viết xong nghỉ một nhịp rồi tự chiếu video.
const WORD_MS = 275
const PAUSE_MS = 2500
const words = (t) => t.split(' ')

function Letter({ onNext }) {
  const L = BVDA_LETTER
  const pieces = [
    { key: 'g', tag: 'h1', cls: 'bvda-hand', text: L.greeting, id: 'bvda-greet' },
    ...L.body.map((t, i) => ({ key: `b${i}`, tag: 'p', cls: 'bvda-body', text: t })),
    { key: 'c', tag: 'p', cls: 'bvda-hand bvda-closing', text: L.closing },
    { key: 's', tag: 'p', cls: 'bvda-hand bvda-sign', text: L.signature },
  ]
  const total = pieces.reduce((n, p) => n + words(p.text).length, 0)
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (quiet) {
      // Giảm chuyển động: hiện đủ chữ ngay, vẫn chờ đúng thời gian đọc
      const t = setTimeout(onNext, total * WORD_MS + PAUSE_MS)
      return () => clearTimeout(t)
    }
    const id = setInterval(() => setShown((n) => Math.min(n + 1, total)), WORD_MS)
    return () => clearInterval(id)
  }, [total, onNext])
  useEffect(() => {
    if (shown < total) return
    const t = setTimeout(onNext, PAUSE_MS)
    return () => clearTimeout(t)
  }, [shown, total, onNext])

  let at = 0
  return (
    <Paper className="bvda-letter" aria-labelledby="bvda-greet" style={{ '--bvda-word': `${WORD_MS}ms` }}>
      <span className="bvda-seal" aria-hidden="true" />
      <p className="bvda-eyebrow">Thư chào Hội đồng</p>
      <Lotus />
      {pieces.map(({ key, tag: Tag, cls, text, id }) => (
        <Tag key={key} id={id} className={cls}>
          {words(text).map((w, k) => {
            const n = at++
            return (
              <span key={k}>
                <span className={`bvda-w${n < shown ? ' is-on' : ''}${n === shown - 1 ? ' is-pen' : ''}`}>{w}</span>{' '}
              </span>
            )
          })}
        </Tag>
      ))}
      <button type="button" className="bvda-btn" onClick={onNext}>
        Xem video ngay
      </button>
    </Paper>
  )
}

// Một thẻ <video> duy nhất, đổi src khi hết phim → phát liền (iPhone không đòi bấm lại)
function Films({ onDone }) {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [blocked, setBlocked] = useState(false)
  const [muted, setMuted] = useState(false)
  const item = BVDA_FILMS[index]
  // Chỉ dựng sau khi bấm "Xem video" (client) nên chọn bản nhẹ/đầy đủ ở đây không lệch hydrate
  const src = pickFilmSrc(item.film)

  // Quay ngang: thử toàn màn hình + khoá hướng ngang (Android); nơi không hỗ trợ (iPhone) thì CSS xoay khung video 90° khi máy đang dọc
  useEffect(() => {
    try {
      document.documentElement.requestFullscreen?.({ navigationUI: 'hide' })?.then?.(() => screen.orientation?.lock?.('landscape')?.catch?.(() => {}))?.catch?.(() => {})
    } catch {
      /* không cho toàn màn hình: dùng khung xoay bằng CSS */
    }
    return () => {
      try {
        screen.orientation?.unlock?.()
        if (document.fullscreenElement) document.exitFullscreen?.()?.catch?.(() => {})
      } catch {
        /* bỏ qua */
      }
    }
  }, [])
  // Tự phát không có thao tác bấm (vừa quét QR) thì trình duyệt chỉ cho phát khi tắt tiếng → thử có tiếng trước, bị chặn thì tắt tiếng và hiện nút bật tiếng
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.load()
    Promise.resolve(v.play?.())
      .then(() => setBlocked(false))
      .catch(() => {
        v.muted = true
        setMuted(true)
        Promise.resolve(v.play?.())
          .then(() => setBlocked(false))
          .catch(() => setBlocked(true))
      })
  }, [index])

  const ended = () => (index + 1 < BVDA_FILMS.length ? setIndex(index + 1) : onDone())
  return (
    <section className="bvda-films" aria-label="Video giới thiệu">
      <p className="bvda-eyebrow">
        Phần {index + 1}/{BVDA_FILMS.length} · {item.title}
      </p>
      <div className="bvda-frame">
        <i className="bvda-fc is-tl" aria-hidden="true" />
        <i className="bvda-fc is-tr" aria-hidden="true" />
        <i className="bvda-fc is-bl" aria-hidden="true" />
        <i className="bvda-fc is-br" aria-hidden="true" />
        <video ref={ref} controls playsInline preload="auto" poster={item.film.poster} aria-label={item.title} onEnded={ended}>
          <source src={src} type="video/mp4" />
        </video>
      </div>
      {muted && !blocked && (
        <button
          type="button"
          className="bvda-btn bvda-unmute"
          onClick={() => {
            ref.current.muted = false
            setMuted(false)
          }}
        >
          Bật tiếng
        </button>
      )}
      {blocked && <p className="bvda-note">Trình duyệt chưa tự phát được. Bấm nút phát trên video để tiếp tục.</p>}
      <ol className="bvda-steps" aria-hidden="true">
        {BVDA_FILMS.map((f, i) => (
          <li key={f.key} className={i < index ? 'is-done' : i === index ? 'is-now' : ''} />
        ))}
      </ol>
    </section>
  )
}

export default function BvdaPage() {
  const [params, setParams] = useSearchParams()
  const origin = useSyncExternalStore(subscribe, () => window.location.origin, () => '')
  // ?xem=1 là đường dẫn trong mã QR: người quét vào thẳng thư. Trang gốc /bvda chỉ hiện QR.
  const scanned = params.get('xem') === '1'
  // Quét xong (điện thoại): đèn bay lên trước ('release'), bay hết mới hiện thư — hai thứ không bao giờ chồng nhau
  const [step, setStep] = useState(scanned ? 'release' : 'qr')
  const open = () => {
    setParams({ xem: '1' })
    setStep('release')
  }
  const toFilms = useCallback(() => setStep('films'), [])
  useEffect(() => {
    if (step !== 'release') return
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const id = setTimeout(() => setStep('letter'), quiet ? 0 : RELEASE_MS)
    return () => clearTimeout(id)
  }, [step])
  useEffect(() => {
    document.title = 'LAMVI · Thư chào Hội đồng'
  }, [])

  return (
    <main className="bvda" data-step={step}>
      <div className="bvda-glow" aria-hidden="true" />
      <div className="bvda-van-layer" aria-hidden="true">
        {VAN.map((v) => (
          <Van key={v.cls} className={v.cls} flip={v.flip} />
        ))}
        <VanBand />
      </div>
      <div className="bvda-motes" aria-hidden="true">
        {MOTES.map((m) => (
          <i key={m.left} style={{ left: m.left, width: m.size, height: m.size, animationDuration: m.dur, animationDelay: m.delay }} />
        ))}
      </div>
      <header className="bvda-brand">
        <span className="bvda-logo" role="img" aria-label="LAMVI" />
      </header>
      {step === 'release' && <Risers />}
      {step === 'release' && <p className="bvda-release-hint">Đèn đang thắp…</p>}
      {(step === 'qr' || step === 'letter' || step === 'end') && (
        <>
          <Lamp slug="tu-linh" side="l" />
          <Lamp slug="thu-hoach" side="r" />
        </>
      )}
      {step === 'qr' && (
        <Paper className="bvda-qr-card">
          <p className="bvda-eyebrow">Quét để mở thư</p>
          <h1 className="bvda-title">Thư chào Hội đồng</h1>
          <Lotus />
          {origin && <QrCode url={`${origin}/bvda?xem=1`} onOpen={open} />}
          <p className="bvda-body">Dùng camera điện thoại quét mã. Hoặc bấm vào mã để mở ngay trên màn hình này.</p>
        </Paper>
      )}
      {step === 'letter' && <Letter onNext={toFilms} />}
      {step === 'films' && <Films onDone={() => setStep('end')} />}
      {step === 'end' && (
        <Paper className="bvda-end">
          <h1 className="bvda-hand">Xin cảm ơn Hội đồng</h1>
          <Lotus />
          <p className="bvda-body">Hai video đã chiếu xong.</p>
          <button type="button" className="bvda-btn" onClick={() => setStep('films')}>
            Xem lại video
          </button>
        </Paper>
      )}
    </main>
  )
}
