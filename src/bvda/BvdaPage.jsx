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
    <article className="bvda-card bvda-letter" aria-labelledby="bvda-greet">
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
    </article>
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
      <header className="bvda-brand">LAMVI</header>
      {step === 'qr' && (
        <section className="bvda-card bvda-qr-card">
          <p className="bvda-eyebrow">Quét để mở thư</p>
          <h1 className="bvda-title">Thư chào Hội đồng</h1>
          {origin && <QrCode url={`${origin}/bvda?xem=1`} onOpen={open} />}
          <p className="bvda-body">Dùng camera điện thoại quét mã. Hoặc bấm vào mã để mở ngay trên màn hình này.</p>
        </section>
      )}
      {step === 'letter' && <Letter onNext={() => setStep('films')} />}
      {step === 'films' && <Films onDone={() => setStep('end')} />}
      {step === 'end' && (
        <section className="bvda-card bvda-end">
          <h1 className="bvda-hand">Xin cảm ơn Hội đồng</h1>
          <p className="bvda-body">Hai video đã chiếu xong.</p>
          <button type="button" className="bvda-btn" onClick={() => setStep('films')}>
            Xem lại video
          </button>
        </section>
      )}
    </main>
  )
}
