import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { content, type Lang } from './content'
import './style.css'

const base = import.meta.env.BASE_URL
const asset = (file: string) => base + file
const screenshots = ['01-main-wheel','02-spin-result','03-templates','04-wheel-editor','05-my-wheels','06-double-wheel','07-team-results','08-settings'] as const
const anchors = ['features', 'how', 'screenshots']
const isLang = (value: unknown): value is Lang => value === 'hy' || value === 'ru' || value === 'en'
function initialLanguage(): Lang {
  try { const saved = localStorage.getItem('spinlumo-language'); if (isLang(saved)) return saved } catch {}
  return 'hy'
}
function App() {
  const [lang, setLang] = useState<Lang>(initialLanguage)
  const t = content[lang]
  const path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '')
  const legal = path.endsWith('/privacy-policy') ? 'privacy' : path.endsWith('/terms-of-use') ? 'terms' : null
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = legal ? t[legal] + ' | Spinlumo' : 'Spinlumo — ' + t.accent
    try { localStorage.setItem('spinlumo-language', lang) } catch {}
  }, [lang, legal, t])
  return <>
    <header className="header"><div className="container nav">
      <a href={base} aria-label="Spinlumo"><img className="logo" src={asset('brand/logo-horizontal-dark.png')} alt="Spinlumo" /></a>
      <nav aria-label={t.ft}>{anchors.map((id,i)=><a key={id} href={base+'#'+id}>{t.nav[i]}</a>)}</nav>
      <div className="language-switch" data-lang={lang} role="group" aria-label={t.lang}>
        {([['hy','Հայերեն'],['ru','Русский'],['en','English']] as const).map(([code,label]) => (
          <button key={code} type="button" aria-label={label} title={label} aria-pressed={lang===code} onClick={()=>setLang(code)}><img src={asset('flags/'+code+'.svg')} alt="" width="28" height="19" /></button>
        ))}
      </div>
    </div></header>
    <main>
      {legal ? <article className="container legal"><a className="back" href={base}>← {t.home}</a><h1>{t[legal]}</h1><p className="notice">{t.draft}</p>{(legal==='privacy'?t.privacySections:t.termsSections).map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}</article> :
      <>
      <section className="container hero">
        <div className="hero-copy"><span className="pill"><span className="dot"/>{t.soon}</span><h1>{t.h}<br/><span className="gradient">{t.accent}</span></h1><p>{t.intro}</p><a className="button" href="#features">{t.cta} <span aria-hidden="true">↗</span></a></div>
        <figure className="hero-art"><div className="orbit" aria-hidden="true"/><img className="floating-mark" src={asset('brand/mark.png')} alt="" /><img className="phone" src={asset('screenshots/01-main-wheel.png')} alt={t.shots[0]} width="1080" height="2400"/><figcaption>{t.preview}</figcaption></figure>
      </section>
      <section id="features" className="container section"><span className="eyebrow">01 / {t.nav[0]}</span><h2>{t.ft}</h2><div className="feature-grid">{t.features.map(([title,body],i)=><article className="feature" key={i}><span className={'symbol symbol-'+i} aria-hidden="true">{['✦','▦','◉','↗','✳','☼'][i]}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
      <section id="how" className="container section"><span className="eyebrow">02 / {t.nav[1]}</span><h2>{t.ht}</h2><div className="steps">{t.steps.map(([title,body],i)=><article key={i}><span className="step-num">0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
      <section id="screenshots" className="container section"><span className="eyebrow">03 / {t.nav[2]}</span><h2>{t.gt}</h2><div className="gallery">{screenshots.map((name,i)=><figure key={name}><div className="shot"><img src={asset('screenshots/'+name+'.png')} alt={t.shots[i]} loading="lazy" width="1080" height="2400"/></div><figcaption>{t.shots[i]}</figcaption></figure>)}</div></section>
      <section className="container section"><div className="coming"><img src={asset('brand/mark.png')} alt="" width="100" height="100"/><span className="pill"><span className="dot"/>{t.soon}</span><h2>{t.st}</h2><p>{t.si}</p></div></section>
      </>}
    </main>
    <footer className="container footer"><a href={base}><img className="logo" src={asset('brand/logo-horizontal-dark.png')} alt="Spinlumo"/></a><span>© {new Date().getFullYear()} Spinlumo</span><div><a href={base+'privacy-policy/'}>{t.privacy}</a><a href={base+'terms-of-use/'}>{t.terms}</a></div></footer>
  </>
}
createRoot(document.getElementById('root')!).render(<App/>)
