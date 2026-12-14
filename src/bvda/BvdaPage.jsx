import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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

// Đèn bay lên khi mở thư: năm mẫu đèn catalog thả lên lần lượt, lắc nhẹ rồi mờ dần
const RISERS = [
  { slug: 'tu-linh', left: '8%', h: 150, delay: 0, dur: 5 },
  { slug: 'thu-hoach', left: '82%', h: 170, delay: 0.25, dur: 5.6 },
  { slug: 'phuc-loc-song-toan', left: '24%', h: 120, delay: 0.7, dur: 4.6 },
  { slug: 'tam-duong-khai-thai', left: '68%', h: 130, delay: 1, dur: 5.2 },
  { slug: 'lon-dan', left: '46%', h: 100, delay: 1.5, dur: 6 },
]
const Risers = () => (
  <div className="bvda-risers" aria-hidden="true">
    {RISERS.map((r) => (
      <img key={r.slug} src={`/images/lamps/${r.slug}-cutout.webp`} alt="" style={{ left: r.left, height: r.h, animationDelay: `${r.delay}s`, animationDuration: `${r.dur}s` }} />
    ))}
  </div>
)

// Hoạ tiết góc thiệp, nét mảnh caramel
const Corner = ({ pos }) => (
  <svg className={`bvda-corner is-${pos}`} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M2 38V8Q2 2 8 2h30M8 38V14Q8 8 14 8h24" fill="none" />
    <circle cx="14" cy="14" r="2" />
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

function Letter({ onNext }) {
  const L = BVDA_LETTER
  return (
    <Paper className="bvda-letter" aria-labelledby="bvda-greet">
      <p className="bvda-eyebrow">Thư chào Hội đồng</p>
      <h1 id="bvda-greet" className="bvda-hand">
        {L.greeting}
      </h1>
      {L.body.map((p) => (
        <p key={p} className="bvda-body">
          {p}
        </p>
      ))}
      <p className="bvda-hand bvda-closing">{L.closing}</p>
      <p className="bvda-hand bvda-sign">{L.signature}</p>
      <button type="button" className="bvda-btn" onClick={onNext} autoFocus>
        Xem video
      </button>
    </Paper>
  )
}

// Một thẻ <video> duy nhất, đổi src khi hết phim → phát liền (iPhone không đòi bấm lại)
function Films({ onDone }) {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [blocked, setBlocked] = useState(false)
  const item = BVDA_FILMS[index]
  // Chỉ dựng sau khi bấm "Xem video" (client) nên chọn bản nhẹ/đầy đủ ở đây không lệch hydrate
  const src = pickFilmSrc(item.film)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.load()
    Promise.resolve(v.play?.())
      .then(() => setBlocked(false))
      .catch(() => setBlocked(true))
  }, [index])

  const ended = () => (index + 1 < BVDA_FILMS.length ? setIndex(index + 1) : onDone())
  return (
    <section className="bvda-films" aria-label="Video giới thiệu">
      <p className="bvda-eyebrow">
        Phần {index + 1}/{BVDA_FILMS.length} · {item.title}
      </p>
      <div className="bvda-frame">
        <video ref={ref} controls playsInline preload="auto" poster={item.film.poster} aria-label={item.title} onEnded={ended}>
          <source src={src} type="video/mp4" />
        </video>
      </div>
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
  const [step, setStep] = useState(scanned ? 'letter' : 'qr')
  const open = () => {
    setParams({ xem: '1' })
    setStep('letter')
  }
  useEffect(() => {
    document.title = 'LAMVI · Thư chào Hội đồng'
  }, [])

  return (
    <main className="bvda" data-step={step}>
      <div className="bvda-glow" aria-hidden="true" />
      <div className="bvda-motes" aria-hidden="true">
        {MOTES.map((m) => (
          <i key={m.left} style={{ left: m.left, width: m.size, height: m.size, animationDuration: m.dur, animationDelay: m.delay }} />
        ))}
      </div>
      <header className="bvda-brand">
        <img src="/images/brand/logotype.svg" alt="LAMVI" width="120" height="33" />
      </header>
      {step === 'letter' && <Risers />}
      {step !== 'films' && (
        <>
          <Lamp slug="tu-linh" side="l" />
          <Lamp slug="thu-hoach" side="r" />
        </>
      )}
      {step === 'qr' && (
        <Paper className="bvda-qr-card">
          <p className="bvda-eyebrow">Quét để mở thư</p>
          <h1 className="bvda-title">Thư chào Hội đồng</h1>
          {origin && <QrCode url={`${origin}/bvda?xem=1`} onOpen={open} />}
          <p className="bvda-body">Dùng camera điện thoại quét mã. Hoặc bấm vào mã để mở ngay trên màn hình này.</p>
        </Paper>
      )}
      {step === 'letter' && <Letter onNext={() => setStep('films')} />}
      {step === 'films' && <Films onDone={() => setStep('end')} />}
      {step === 'end' && (
        <Paper className="bvda-end">
          <h1 className="bvda-hand">Xin cảm ơn Hội đồng</h1>
          <p className="bvda-body">Hai video đã chiếu xong.</p>
          <button type="button" className="bvda-btn" onClick={() => setStep('films')}>
            Xem lại video
          </button>
        </Paper>
      )}
    </main>
  )
}
