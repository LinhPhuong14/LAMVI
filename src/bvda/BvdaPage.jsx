import { Fragment, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CRAFT_FILMS } from '../data/craftFilms.js'
import { pickFilmSrcHd } from '../lib/filmSrc.js'
import { VOICE_MARKS } from './voiceMarks.js'
import { arcLayout } from '../letter-web/themes.js'
import '@fontsource-variable/fraunces'
import '@fontsource/dancing-script/latin-700.css'
import '@fontsource/dancing-script/vietnamese-700.css'
import '@fontsource/patrick-hand/latin-400.css'
import '@fontsource/patrick-hand/vietnamese-400.css'
import './bvda.css'

// Trang /bvda (bảo vệ đồ án): QR → (quét) thư tri ân → hai video tự chiếu liền nhau.
// Nội dung thư (lời chào, ba đoạn, lời kết, ký tên) là bản chính thức do người dùng cung cấp (D-169, thay D-168); không tự sửa chữ.
const BVDA_LETTER = {
  greeting: 'Kính gửi quý thầy cô, gia đình, bạn bè và những người thân yêu,',
  body: [
    'Hôm nay là một ngày đặc biệt đối với cả năm thành viên LAMVI. Không chỉ bởi đây là cột mốc đánh dấu một hành trình trưởng thành, mà còn bởi khoảnh khắc ấy có sự hiện diện của những người đáng kính và đáng quý nhất.',
    'Trước khi câu chuyện về LAMVI được kể, hãy để ánh sáng của chiếc đèn này thay cho một lời tri ân. Bởi phía sau mỗi ánh sáng được thắp lên hôm nay là biết bao yêu thương, niềm tin và sự đồng hành thầm lặng.',
    'LAMVI xin kính chúc quý thầy cô, gia đình và tất cả mọi người luôn mạnh khỏe, bình an và hạnh phúc. Mong rằng ánh sáng ấm áp hôm nay sẽ mang đến một niềm vui nhỏ và lưu lại một kỷ niệm đẹp trong lòng mỗi người.',
  ],
  closing: 'Với tất cả sự trân trọng, yêu thương và lòng biết ơn,',
  signature: 'LAMVI.',
}

// Một video duy nhất (D-173). Hai video cũ (giấy dó, Đông Hồ) vẫn còn trong CRAFT_FILMS/public/videos để dùng lại; thêm phần tử vào mảng này là chiếu liền nhau
const BVDA_FILMS = [{ key: 'story', film: CRAFT_FILMS.story, title: 'Câu chuyện LAMVI' }]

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
const SPARKS = Array.from({ length: 16 }, (_, i) => ({
  x: ((((i * 37) % 100) - 50) / 50) * 1.35,
  y: 0.35 + ((i * 13) % 10) / 10 * 0.35,
  rise: 1.3 + (i % 6) * 0.28,
  sway: (i % 2 ? 1 : -1) * (0.08 + (i % 4) * 0.04),
  size: 6 + (i % 4) * 2.4,
  delay: 1.5 + ((i * 0.19) % 3.6),
  dur: 3.8 + (i % 5) * 0.55,
}))
// Màn bật đèn luôn chạy đủ, kể cả khi hệ điều hành bật "giảm chuyển động" (D-174): Cốc Cốc/Windows tắt hiệu ứng thì trước đây nhảy thẳng vào thư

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
    <div ref={ref} className="bvda-stage" aria-hidden="true">
      <div className="bvda-sparks">
        {SPARKS.map((k, i) => (
          <i key={i} style={{ '--x': k.x, '--y': k.y, '--rise': k.rise, '--sway': k.sway, width: k.size, height: k.size, animationDelay: `${k.delay}s`, animationDuration: `${k.dur}s` }}>
            <b style={{ animationDuration: `${k.dur * 0.7}s`, animationDelay: `${k.delay}s` }} />
          </i>
        ))}
      </div>
      <div className="bvda-stage-lamps">
        <i className="bvda-halo" />
        {STAGE_LAMPS.map((l) => (
          <Fragment key={l.slug}>
            {/* Tứ Linh: lớp "tắt" (tối) nằm dưới, lớp "sáng" hiện dần phía trên; chỉ đổi opacity nên chạy trên GPU, không vẽ lại filter mỗi khung (D-177) */}
            {l.depth === 0 && <img className="bvda-sl is-dim" src={`/images/lamps/${l.slug}-cutout.webp`} alt="" />}
            <img
              className={`bvda-sl${l.depth === 0 ? ' is-lead' : ''}`}
              src={`/images/lamps/${l.slug}-cutout.webp`}
              alt=""
              style={{ '--kx': l.kx, '--ky': l.ky, '--d': `${2.6 + l.depth * 0.14}s` }}
            />
          </Fragment>
        ))}
      </div>
    </div>
  )
}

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
    <button type="button" className="bvda-qr" onClick={onOpen} aria-label="Mở thư Tâm Tình của LAMVI">
      {png ? <img src={png} alt="Mã QR mở thư Tâm Tình của LAMVI" width="260" height="260" /> : <span className="bvda-qr-wait" aria-hidden="true" />}
    </button>
  )
}

// Tốc độ viết khi chưa có giọng đọc: 275 ms mỗi từ (~218 từ/phút). Chữ được "viết" ra từng từ như nét bút, viết xong nghỉ một nhịp rồi sang video.
const WORD_MS = 275
const PAUSE_MS = 2500
const words = (t) => t.split(' ')
// Giọng đọc thư (D-170): OpenAI TTS, tạo một lần, lưu tĩnh ở public/audio. Khi giọng đang phát, chữ chạy theo tiến độ giọng.
const VOICE_SRC = '/audio/bvda-letter.mp3'
const LETTER_PIECES = [
  { key: 'g', tag: 'h1', cls: 'bvda-hand', text: BVDA_LETTER.greeting, id: 'bvda-greet' },
  ...BVDA_LETTER.body.map((t, i) => ({ key: `b${i}`, tag: 'p', cls: 'bvda-body', text: t })),
  { key: 'c', tag: 'p', cls: 'bvda-hand bvda-closing', text: BVDA_LETTER.closing },
  { key: 's', tag: 'p', cls: 'bvda-hand bvda-sign', text: BVDA_LETTER.signature },
]
const LETTER_TOTAL = LETTER_PIECES.reduce((n, p) => n + words(p.text).length, 0)
// Mốc từng từ theo giọng đọc thật (D-171); lệch số từ so với thư thì quay về nhịp thường
const WORD_MARKS = VOICE_MARKS

function Letter({ onNext, active }) {
  const pieces = LETTER_PIECES
  const total = LETTER_TOTAL
  const [shown, setShown] = useState(0)
  // Giọng đọc: thử tự phát khi thư hiện. Trình duyệt chặn (quét QR chưa chạm màn hình) thì chữ vẫn chạy như cũ và hiện nút "Nghe giọng đọc".
  const audioRef = useRef(null)
  const [voice, setVoice] = useState('idle') // idle: chưa biết · playing · blocked
  const [muted, setMuted] = useState(false)
  // Tự co cỡ chữ cho vừa một màn hình: thư dài trên màn thấp thì giảm dần (tối thiểu 50%) đến khi không còn tràn khỏi thẻ
  const cardRef = useRef(null)
  useEffect(() => {
    const el = cardRef.current
    if (!el) return undefined
    const fit = () => {
      let f = 1
      el.style.setProperty('--fit', '1')
      let over = el.scrollHeight - el.clientHeight
      let stuck = 0
      while (over > 1 && f > 0.5) {
        f = Math.max(0.5, f - 0.03)
        el.style.setProperty('--fit', f.toFixed(2))
        const next = el.scrollHeight - el.clientHeight
        // Co chữ mà phần tràn không giảm (do thứ khác gây ra): dừng, giữ cỡ gốc, tránh chữ nhỏ vô ích
        stuck = next >= over ? stuck + 1 : 0
        if (stuck >= 3) {
          el.style.setProperty('--fit', '1')
          return
        }
        over = next
      }
    }
    fit()
    document.fonts?.ready?.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [voice]) // đo lại khi nút giọng đọc xuất hiện, đổi chữ

  // Trả về true nếu giọng đang phát thật (play() được chấp nhận và audio không còn ở trạng thái dừng)
  const startVoice = useCallback(() => {
    const a = audioRef.current
    if (!a) return Promise.resolve(false)
    a.currentTime = 0
    return Promise.resolve(a.play()).then(() => !a.paused)
  }, [])
  useEffect(() => {
    const a = audioRef.current
    if (!active || !a) return undefined
    let alive = true
    let decided = false
    const decide = (v) => {
      if (!alive || decided) return
      decided = true
      clearTimeout(timer)
      setVoice(v)
    }
    // play() treo (tải tệp chậm) quá 3 giây: chạy chữ như thường, nút "Nghe giọng đọc"; giọng đến muộn thì dừng để không lệch chữ
    const timer = setTimeout(() => {
      if (!alive || decided) return
      decided = true
      a.pause()
      setVoice('blocked')
    }, 3000)
    const fail = () => decide('blocked')
    startVoice()
      .then((ok) => {
        if (decided && alive && ok && a.currentTime > 0) a.pause()
        decide(ok ? 'playing' : 'blocked')
      })
      .catch(fail)
    a.addEventListener('error', fail)
    return () => {
      alive = false
      clearTimeout(timer)
      a.removeEventListener('error', fail)
      a.pause()
    }
  }, [active, startVoice])
  const restartVoice = useCallback(() => {
    setShown(0)
    startVoice()
      .then((ok) => setVoice(ok ? 'playing' : 'blocked'))
      .catch(() => setVoice('blocked'))
  }, [startVoice])
  // Trình duyệt chặn tự phát tiếng khi chưa có thao tác: chạm vào bất kỳ đâu lần đầu là bật tiếng, đọc từ đầu (D-172)
  useEffect(() => {
    if (!active || voice !== 'blocked') return undefined
    const go = (e) => {
      if (e.target?.closest?.('.bvda-voice, .bvda-letter .bvda-btn')) return
      restartVoice()
    }
    window.addEventListener('pointerdown', go, { once: true })
    window.addEventListener('keydown', go, { once: true })
    return () => {
      window.removeEventListener('pointerdown', go)
      window.removeEventListener('keydown', go)
    }
  }, [active, voice, restartVoice])
  const toggleVoice = () => {
    const a = audioRef.current
    if (!a) return
    if (voice === 'blocked') {
      restartVoice()
      return
    }
    a.muted = !muted
    setMuted(!muted)
  }

  useEffect(() => {
    if (!active || voice === 'idle') return undefined
    const a = audioRef.current
    if (voice === 'playing' && a) {
      // Chữ chạy theo tiến độ giọng đọc (mỗi khung hình đọc currentTime), hết giọng thì hiện đủ chữ
      let raf = 0
      const tick = () => {
        const p = a.duration ? a.currentTime / a.duration : 0
        let n = 0
        while (n < total && p >= WORD_MARKS[n][0] + (WORD_MARKS[n][1] - WORD_MARKS[n][0]) * 0.3) n++
        setShown((prev) => Math.max(prev, n))
        if (!a.ended) raf = requestAnimationFrame(tick)
      }
      tick()
      const end = () => setShown(total)
      a.addEventListener('ended', end)
      return () => {
        cancelAnimationFrame(raf)
        a.removeEventListener('ended', end)
      }
    }
    const quiet = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (quiet) {
      // Giảm chuyển động: hiện đủ chữ ngay, vẫn chờ đúng thời gian đọc
      const t = setTimeout(onNext, total * WORD_MS + PAUSE_MS)
      return () => clearTimeout(t)
    }
    const id = setInterval(() => setShown((n) => Math.min(n + 1, total)), WORD_MS)
    return () => clearInterval(id)
  }, [total, onNext, active, voice])
  useEffect(() => {
    if (!active || shown < total) return undefined
    const t = setTimeout(onNext, PAUSE_MS)
    return () => clearTimeout(t)
  }, [shown, total, onNext, active])

  let at = 0
  return (
    <Paper ref={cardRef} className={`bvda-letter${active ? ' is-shown' : ' is-pending'}`} aria-labelledby="bvda-greet" style={{ '--bvda-word': `${WORD_MS}ms` }}>
      <audio ref={audioRef} src={VOICE_SRC} preload="auto" />
      <span className="bvda-seal" aria-hidden="true" />
      <p className="bvda-eyebrow">Tâm Tình của LAMVI</p>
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
      {voice !== 'idle' && (
        <button type="button" className={`bvda-voice${voice === 'blocked' ? ' is-call' : ''}`} onClick={toggleVoice}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4Z" />
            {voice === 'playing' && !muted ? <path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12" /> : <path d="m16 9 5 6M21 9l-5 6" />}
          </svg>
          {voice === 'blocked' ? 'Nghe giọng đọc' : muted ? 'Bật tiếng' : 'Tắt tiếng'}
        </button>
      )}
      <button type="button" className="bvda-btn" onClick={onNext}>
        Xem video ngay
      </button>
    </Paper>
  )
}

// Một thẻ <video> duy nhất, đổi src khi hết phim → phát liền (iPhone không đòi bấm lại)
function Films() {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [blocked, setBlocked] = useState(false)
  const [muted, setMuted] = useState(false)
  const item = BVDA_FILMS[index]
  // Chỉ dựng sau khi bấm "Xem video" (client) nên chọn bản nhẹ/đầy đủ ở đây không lệch hydrate
  const src = pickFilmSrcHd(item.film)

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

  // Phim đang tắt tiếng vì chưa có thao tác: chạm vào bất kỳ đâu lần đầu là bật tiếng (D-172)
  useEffect(() => {
    if (!muted) return undefined
    const on = () => {
      if (ref.current) ref.current.muted = false
      setMuted(false)
    }
    window.addEventListener('pointerdown', on, { once: true })
    window.addEventListener('keydown', on, { once: true })
    return () => {
      window.removeEventListener('pointerdown', on)
      window.removeEventListener('keydown', on)
    }
  }, [muted])

  // Hết phim cuối thì dừng ở khung cuối, người xem tự bấm phát lại bằng thanh điều khiển (D-176)
  const ended = () => {
    if (index + 1 < BVDA_FILMS.length) setIndex(index + 1)
  }
  return (
    <section className="bvda-films" aria-label="Video giới thiệu">
      <p className="bvda-eyebrow">
        {BVDA_FILMS.length > 1 ? `Phần ${index + 1}/${BVDA_FILMS.length} · ` : ''}
        {item.title}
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
      <ol className="bvda-steps" aria-hidden="true" hidden={BVDA_FILMS.length < 2}>
        {BVDA_FILMS.map((f, i) => (
          <li key={f.key} className={i < index ? 'is-done' : i === index ? 'is-now' : ''} />
        ))}
      </ol>
    </section>
  )
}

// Màn đầu /bvda (D-180, D-182): dựng lại slide mời ổn định chỗ ngồi bằng HTML/SVG (chữ và logo vector, nét ở mọi cỡ màn). Bấm vào slide (hoặc Enter/Space) để sang trang QR.
const INTRO_RULES = [
  { icon: '🗣️', text: 'Please maintain silence' },
  { icon: '🔕', text: 'Please turn off mobile phones and personal device notifications' },
  { icon: '🚭', text: 'No smoking during the thesis defense' },
  { icon: '📷', text: 'Photos are welcome to capture the moment' },
]
// Dấu FPT Education dựng bằng SVG (ba hình bình hành xanh/cam/lục). Là bản dựng gần đúng: có tệp logo chính thức thì thay thành <img>.
const FptMark = () => (
  <svg className="bvda-slide-fpt" viewBox="0 0 200 66" role="img" aria-label="FPT Education, FPT University">
    <polygon points="8,4 38,4 32,32 2,32" fill="#2563a8" />
    <polygon points="42,0 72,0 66,28 36,28" fill="#f47b20" />
    <polygon points="76,4 106,4 100,32 70,32" fill="#33a249" />
    <g fontFamily="Be Vietnam Pro, Arial, sans-serif" fontWeight="800" fontStyle="italic" fontSize="24" fill="#fff" textAnchor="middle">
      <text x="20" y="25">F</text>
      <text x="54" y="22">P</text>
      <text x="88" y="25">T</text>
    </g>
    <text x="114" y="24" fontFamily="Be Vietnam Pro, Arial, sans-serif" fontWeight="600" fontSize="17" fill="#0b5a8a">Education</text>
    <text x="1" y="58" fontFamily="Be Vietnam Pro, Arial, sans-serif" fontWeight="900" fontSize="19" fill="#f26f21" textLength="196" lengthAdjust="spacingAndGlyphs">FPT UNIVERSITY</text>
  </svg>
)
function Intro({ onNext }) {
  return (
    <button type="button" className="bvda-intro" onClick={onNext} aria-label="Continue">
      <div className="bvda-slide">
        <div className="bvda-slide-pill">
          <FptMark />
          <img src="/images/brand/logotype.svg" alt="" width="181" height="50" decoding="async" />
        </div>
        <div className="bvda-slide-card">
          <h1 className="bvda-slide-title">We respectfully invite professors and everyone to take their seats</h1>
          <ul className="bvda-slide-rules">
            {INTRO_RULES.map((r) => (
              <li key={r.text}>
                <span aria-hidden="true">{r.icon}</span>
                {r.text}
              </li>
            ))}
          </ul>
          <p className="bvda-slide-note">The thesis defense will begin shortly. Thank you!</p>
          <span className="bvda-slide-mascot" aria-hidden="true">
            <img src="/images/may/welcome.webp" alt="" width="560" height="516" decoding="async" />
            <img src="/images/lamps/tu-linh-cutout.webp" alt="" width="120" height="286" decoding="async" />
          </span>
        </div>
      </div>
    </button>
  )
}

export default function BvdaPage() {
  const [params, setParams] = useSearchParams()
  const origin = useSyncExternalStore(subscribe, () => window.location.origin, () => '')
  // ?xem=1 là đường dẫn trong mã QR: người quét vào thẳng thư. Trang gốc /bvda chỉ hiện QR.
  const scanned = params.get('xem') === '1'
  // Quét xong: lá thư dựng sẵn (ẩn, opacity 0) để đo ô đích; chuỗi đèn chạy xong lá thư mới hiện dần và bắt đầu viết chữ
  const [step, setStep] = useState(scanned ? 'letter' : 'intro')
  const [ready, setReady] = useState(false)
  const open = () => {
    setParams({ xem: '1' })
    setStep('letter')
  }
  const toFilms = useCallback(() => setStep('films'), [])
  useEffect(() => {
    if (step !== 'letter') return
    const id = setTimeout(() => setReady(true), STAGE_MS)
    return () => clearTimeout(id)
  }, [step])
  useEffect(() => {
    document.title = 'LAMVI · Tâm Tình của LAMVI'
  }, [])

  return (
    <main className="bvda" data-step={step}>
      <div className="bvda-glow" aria-hidden="true" />
      <div className="bvda-van-layer" aria-hidden="true">
        <Hills />
      </div>
      <div className="bvda-motes" aria-hidden="true">
        {MOTES.map((m) => (
          <i key={m.left} style={{ left: m.left, width: m.size, height: m.size, animationDuration: m.dur, animationDelay: m.delay }} />
        ))}
      </div>
      <header className="bvda-brand" hidden={step === 'intro'}>
        <span className="bvda-logo" role="img" aria-label="LAMVI" />
      </header>
      {step === 'intro' && <Intro onNext={() => setStep('qr')} />}
      {step === 'letter' && <LampStage />}
      {step === 'qr' && (
        <>
          <Lamp slug="tu-linh" side="l" />
          <Lamp slug="thu-hoach" side="r" />
        </>
      )}
      {step === 'qr' && (
        <Paper className="bvda-qr-card">
          <img className="bvda-sticker bvda-sticker-tl" src="/images/bvda/sticker-trau.webp" alt="" width="321" height="450" decoding="async" aria-hidden="true" />
          <img className="bvda-sticker bvda-sticker-br" src="/images/bvda/sticker-ga.webp" alt="" width="322" height="450" decoding="async" aria-hidden="true" />
          <p className="bvda-eyebrow">Quét để mở thư</p>
          <h1 className="bvda-title">Tâm Tình của LAMVI</h1>
          <Lotus />
          {origin && <QrCode url={`${origin}/bvda?xem=1`} onOpen={open} />}
          <p className="bvda-body">Dùng camera điện thoại quét mã. Hoặc bấm vào mã để mở ngay trên màn hình này.</p>
        </Paper>
      )}
      {step === 'letter' && <Letter onNext={toFilms} active={ready} />}
      {step === 'films' && <Films />}
    </main>
  )
}
