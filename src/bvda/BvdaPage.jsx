import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CRAFT_FILMS } from '../data/craftFilms.js'
import { pickFilmSrc } from '../lib/filmSrc.js'
import { arcLayout } from '../letter-web/themes.js'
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
const MOTES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 41 + 5) % 100}%`,
  size: `${6 + ((i * 7) % 9)}px`,
  dur: `${11 + ((i * 5) % 9)}s`,
  delay: `${-((i * 1.7) % 14).toFixed(1)}s`,
}))

// Đèn catalog lơ lửng, toả sáng sau tờ giấy
const Lamp = ({ slug, side }) => <img className={`bvda-lamp is-${side}`} src={`/images/lamps/${slug}-cutout.webp`} alt="" width="120" height="286" loading="eager" decoding="async" />

// Chuỗi đèn khi quét QR (tổng ~7,6 s): đèn Tứ Linh đang tắt → tự bật sáng → đốm sáng bay quanh → từ sau Tứ Linh dàn ra 4 bộ đèn
// sang hai bên → cả 5 bộ nằm trên một cung parabol → thu nhỏ vào ô đầu lá thư (đo từ `.bvda-arc-slot`) → lá thư hiện dần từ opacity 0.
const STAGE_MS = 7600
const LAMP_SLUGS = ['tu-linh', 'thu-hoach', 'phuc-loc-song-toan', 'tam-duong-khai-thai', 'lon-dan']
// t ∈ [-1,1] trái → phải, đèn đầu (Tứ Linh) ở giữa; đơn vị theo chiều cao đèn h: kx ngang, ky xuống (cung parabol, giữa cao nhất)
const STAGE_LAMPS = arcLayout(LAMP_SLUGS).map(({ slug, t, depth }) => ({ slug, kx: +(t * 1.1).toFixed(3), ky: +(t * t * 0.3).toFixed(3), depth }))
const ARC_W = 2.62 // bề ngang cụm đèn (× h) và bề cao (× h), dùng tính tỉ lệ thu nhỏ
const ARC_H = 1.3
const SPARKS = Array.from({ length: 30 }, (_, i) => ({
  x: ((((i * 37) % 100) - 50) / 50) * 1.35,
  y: 0.35 + ((i * 13) % 10) / 10 * 0.35,
  rise: 1.3 + (i % 6) * 0.28,
  sway: (i % 2 ? 1 : -1) * (0.08 + (i % 4) * 0.04),
  size: 6 + (i % 4) * 2.4,
  delay: 1.5 + ((i * 0.19) % 3.6),
  dur: 3.8 + (i % 5) * 0.55,
}))
const stillMotion = () => typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

function LampStage() {
  const ref = useRef(null)
  // Đo cỡ đèn và đích thu nhỏ (ô trên lá thư); đo lại khi đổi cỡ màn hình / xoay máy
  useEffect(() => {
    const place = () => {
      const el = ref.current
      if (!el) return
      const h = Math.max(80, Math.min(240, innerHeight * 0.3, innerWidth / 3))
      const cx = innerWidth / 2
      const cy = innerHeight * 0.46
      el.style.setProperty('--h', `${h}px`)
      el.style.setProperty('--cy', `${cy}px`)
      const slot = document.querySelector('.bvda-arc-slot')?.getBoundingClientRect()
      if (!slot || !slot.width) return
      const fs = Math.min(slot.width / (ARC_W * h), slot.height / (ARC_H * h))
      el.style.setProperty('--fs', String(fs))
      el.style.setProperty('--fx', `${slot.left + slot.width / 2 - cx}px`)
      el.style.setProperty('--fy', `${slot.top + slot.height / 2 - cy - 0.15 * h * fs}px`)
    }
    place()
    // Phông chữ nạp xong làm dòng chữ dịch chỗ → đo lại; đo thêm ngay trước lúc thu nhỏ để chắc chắn khớp ô đích
    document.fonts?.ready?.then(place)
    const late = setTimeout(place, 5800)
    addEventListener('resize', place)
    return () => {
      clearTimeout(late)
      removeEventListener('resize', place)
    }
  }, [])
  return (
    <div ref={ref} className={`bvda-stage${stillMotion() ? ' is-still' : ''}`} aria-hidden="true">
      <div className="bvda-sparks">
        {SPARKS.map((k, i) => (
          <i key={i} style={{ '--x': k.x, '--y': k.y, '--rise': k.rise, '--sway': k.sway, width: k.size, height: k.size, animationDelay: `${k.delay}s`, animationDuration: `${k.dur}s` }}>
            <b style={{ animationDuration: `${k.dur * 0.7}s`, animationDelay: `${k.delay}s` }} />
          </i>
        ))}
      </div>
      <div className="bvda-stage-lamps">
        {STAGE_LAMPS.map((l) => (
          <img
            key={l.slug}
            className={`bvda-sl${l.depth === 0 ? ' is-lead' : ''}`}
            src={`/images/lamps/${l.slug}-cutout.webp`}
            alt=""
            style={{ '--kx': l.kx, '--ky': l.ky, '--d': `${2.6 + l.depth * 0.14}s` }}
          />
        ))}
      </div>
    </div>
  )
}

// Mặt trống đồng Đông Sơn đúng bố cục thật: sao 14 cánh ở tâm → vòng tròn có chấm tâm → vòng chim Lạc bay ngược chiều kim đồng hồ →
// vành răng cưa → vạch ngắn ngoài cùng. Dựng bằng toán (nét đều, không "gãy"), đặt mờ ở đỉnh trang cho đỡ trống.
const pol = (r, a) => `${(200 + r * Math.cos(a)).toFixed(1)} ${(200 + r * Math.sin(a)).toFixed(1)}`
const DRUM = (() => {
  const star = Array.from({ length: 28 }, (_, i) => pol(i % 2 ? 30 : 58, (i * Math.PI) / 14 - Math.PI / 2))
  const teeth = Array.from({ length: 96 }, (_, i) => pol(i % 2 ? 153 : 184, (i * Math.PI) / 48))
  const ticks = Array.from({ length: 96 }, (_, i) => {
    const a = (i * Math.PI * 2) / 96
    return `M${pol(190, a)}L${pol(i % 4 ? 194 : 198, a)}`
  }).join('')
  const circles = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI * 2) / 24
    return [200 + 84 * Math.cos(a), 200 + 84 * Math.sin(a)].map((n) => +n.toFixed(1))
  })
  const birds = Array.from({ length: 14 }, (_, i) => {
    const a = (i * Math.PI * 2) / 14
    return { x: +(200 + 127 * Math.cos(a)).toFixed(1), y: +(200 + 127 * Math.sin(a)).toFixed(1), rot: +(((a - Math.PI / 2) * 180) / Math.PI).toFixed(1) }
  })
  return { star: `M${star.join('L')}Z`, teeth: `M${teeth.join('L')}Z`, ticks, circles, birds }
})()
// Chim Lạc cách điệu: mỏ dài, thân thon, cánh giương, đuôi xoè (hướng sang phải, gốc toạ độ ở giữa thân)
const BIRD = 'M-13 -0.6L-5 -1.4L-5 0.4ZM-8 0C-4 -3 2 -3 5 -0.6C2 2.4 -4 2.6 -8 0ZM-2 -1.8C-1 -6 3 -7 6 -6C4 -4 2 -2.6 1 -1.4ZM4 -0.8L12 -3L10 0L12 3L4 0.8Z'
const Drum = () => (
  <svg className="bvda-drum" viewBox="0 0 400 400" aria-hidden="true">
    <g fill="none">
      {[196, 188, 150, 146, 108, 104, 64, 60, 24].map((r, i) => (
        <circle key={r} cx="200" cy="200" r={r} className={i % 2 ? 'thin' : ''} />
      ))}
      <path d={DRUM.star} />
      <path d={DRUM.teeth} className="thin" />
      <path d={DRUM.ticks} className="thin" />
      {DRUM.circles.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6.2" className="thin" />
      ))}
    </g>
    {DRUM.circles.map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.3" className="dot" />
    ))}
    {DRUM.birds.map((b) => (
      <path key={b.rot} d={BIRD} className="bird" transform={`translate(${b.x} ${b.y}) rotate(${b.rot}) scale(1.35)`} />
    ))}
    <circle cx="200" cy="200" r="6" className="dot" />
  </svg>
)
// Sóng núi lượn xa gần ở chân trang (nét sống vàng mảnh, mờ dần lên trên) — giữ phần sóng, không có mây vân
const Hills = () => (
  <svg className="bvda-hills" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="bvda-hill-far" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#c89a63" stopOpacity="0.2" />
        <stop offset="1" stopColor="#c89a63" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="bvda-hill-near" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#8b5e3c" stopOpacity="0.38" />
        <stop offset="1" stopColor="#140d07" stopOpacity="0.1" />
      </linearGradient>
    </defs>
    <path className="far" d="M0 160V86c60-34 110-6 170-26 70-24 130 20 210 4 80-16 140 22 220-2s160-20 240-2 160 12 240-14 100-6 120-2v116z" fill="url(#bvda-hill-far)" />
    <path className="near" d="M0 160V118c80-26 150 4 230-12s150-30 240-6 150 26 240 4 170-24 250-6 140 8 240-12v74z" fill="url(#bvda-hill-near)" />
    <path className="ridge" d="M0 118c80-26 150 4 230-12s150-30 240-6 150 26 240 4 170-24 250-6 140 8 240-12" fill="none" />
  </svg>
)
// Hoạ tiết góc thiệp, nét mảnh caramel
const Corner = ({ pos }) => (
  <svg className={`bvda-corner is-${pos}`} viewBox="0 0 48 48" aria-hidden="true">
    <path d="M2 46V8Q2 2 8 2h38" fill="none" />
    <path className="thin" d="M8 46V14Q8 8 14 8h32" fill="none" />
    <path className="gem" d="M2 2l3 3-3 3-3-3z" />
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
const Paper = ({ className, children, ...rest }) => (
  <section className={`bvda-card ${className}`} {...rest}>
    {['tl', 'tr', 'bl', 'br'].map((c) => (
      <Corner key={c} pos={c} />
    ))}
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

function Letter({ onNext, active }) {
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
    if (!active) return
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (quiet) {
      // Giảm chuyển động: hiện đủ chữ ngay, vẫn chờ đúng thời gian đọc
      const t = setTimeout(onNext, total * WORD_MS + PAUSE_MS)
      return () => clearTimeout(t)
    }
    const id = setInterval(() => setShown((n) => Math.min(n + 1, total)), WORD_MS)
    return () => clearInterval(id)
  }, [total, onNext, active])
  useEffect(() => {
    if (!active || shown < total) return
    const t = setTimeout(onNext, PAUSE_MS)
    return () => clearTimeout(t)
  }, [shown, total, onNext, active])

  let at = 0
  return (
    <Paper className={`bvda-letter${active ? ' is-shown' : ' is-pending'}`} aria-labelledby="bvda-greet" style={{ '--bvda-word': `${WORD_MS}ms` }}>
      <span className="bvda-seal" aria-hidden="true" />
      <p className="bvda-eyebrow">Thư chào Hội đồng</p>
      <div className="bvda-arc-slot" />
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
  // Quét xong: lá thư dựng sẵn (ẩn, opacity 0) để đo ô đích; chuỗi đèn chạy xong lá thư mới hiện dần và bắt đầu viết chữ
  const [step, setStep] = useState(scanned ? 'letter' : 'qr')
  const [ready, setReady] = useState(false)
  const open = () => {
    setParams({ xem: '1' })
    setStep('letter')
  }
  const toFilms = useCallback(() => setStep('films'), [])
  useEffect(() => {
    if (step !== 'letter') return
    const id = setTimeout(() => setReady(true), stillMotion() ? 0 : STAGE_MS)
    return () => clearTimeout(id)
  }, [step])
  useEffect(() => {
    document.title = 'LAMVI · Thư chào Hội đồng'
  }, [])

  return (
    <main className="bvda" data-step={step}>
      <div className="bvda-glow" aria-hidden="true" />
      <div className="bvda-van-layer" aria-hidden="true">
        <Drum />
        <Hills />
      </div>
      <div className="bvda-motes" aria-hidden="true">
        {MOTES.map((m) => (
          <i key={m.left} style={{ left: m.left, width: m.size, height: m.size, animationDuration: m.dur, animationDelay: m.delay }} />
        ))}
      </div>
      <header className="bvda-brand">
        <span className="bvda-logo" role="img" aria-label="LAMVI" />
      </header>
      {step === 'letter' && <LampStage />}
      {(step === 'qr' || step === 'end') && (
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
      {step === 'letter' && <Letter onNext={toFilms} active={ready} />}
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
