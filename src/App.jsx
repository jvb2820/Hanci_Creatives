import { useEffect, useRef, useState } from 'react'
import './App.css'

const services = [
  {
    id: '01', tag: 'TIER 1 / NORMAL', title: 'Normal Tier',
    desc: 'A beautiful, interactive website to introduce your company or showcase your personal work. Our most affordable way to make a strong first impression online.',
    price: 'Most affordable tier', tone: 'blue', icon: 'web',
    examples: 'Company websites / Personal websites / Portfolios',
    features: ['Custom visual design and interactive details', 'Company information, About Us, and image galleries', 'Personal profiles, projects, and portfolio showcases', 'Informational pages without a custom backend'],
    addons: 'Optional Contact Us form or inquiry integration.',
    hosting: 'Free hosting on Vercel or Netlify using the platform-provided address, where plan eligibility permits. Prefer paid hosting? We can use a provider of your choice.',
  },
  {
    id: '02', tag: 'TIER 2 / ADVANCED', title: 'Advanced Tier',
    desc: 'Structured websites and custom module solutions with backend functionality. From e-commerce to business tools, we build around how your users and team work.',
    price: 'Quoted to your requirements', tone: 'violet', icon: 'systems',
    examples: 'Custom modules / Business platforms / Member portals / E-commerce',
    features: ['Structured pages with a connected backend', 'User accounts with login and logout', 'E-commerce catalogs, carts, and order management', 'Custom modules such as booking, inventory, and reporting tools', 'Backend features and integrations scoped to your workflow'],
    addons: 'Optional payment processing, Contact Us forms, and other integrations. Provider fees may apply.',
    hosting: 'Hosting is selected around your backend, database, and expected usage. Choose a suitable paid provider or an eligible free plan based on your requirements.',
  },
]

const marketingServices = [
  {
    id: '03', tag: 'FACEBOOK / NEW PAGE', title: 'Facebook Page Creation',
    desc: 'Give your business a polished starting point on Facebook with a page that looks, feels, and sounds like your brand.',
    price: 'Quoted to your requirements', tone: 'blue', icon: 'social', badge: 'START YOUR PRESENCE',
    examples: 'New businesses / New brands / First-time page owners',
    features: ['Business page setup and essential business details', 'Profile image and cover design', 'About section, contact information, and page links', 'Call-to-action setup to help people reach you'],
    addons: 'Discuss launch graphics, introductory posts, or additional branded assets for your page.',
    detailTitle: 'BUILT AROUND YOUR BUSINESS',
    detail: 'We work with your business information and brand assets to create a clear, consistent page that is ready to introduce you to your audience.',
  },
  {
    id: '04', tag: 'FACEBOOK / PAGE REFRESH', title: 'Facebook Page Enhancements',
    desc: 'Refresh an existing Facebook page with stronger visuals, clearer information, and a more consistent brand presence.',
    price: 'Quoted to your requirements', tone: 'violet', icon: 'design', badge: 'REFRESH YOUR PRESENCE',
    examples: 'Existing pages / Brand refreshes / Growing businesses',
    features: ['Review of your existing page and brand presentation', 'Updated profile image and cover design', 'Refined About section and business information', 'Improved page links, contact details, and calls to action'],
    addons: 'Discuss branded post templates, promotional graphics, or content support to keep your page looking consistent.',
    detailTitle: 'A REFRESH WITH PURPOSE',
    detail: 'We agree on the improvements your page needs before starting, so the update supports your business goals and stays true to your brand.',
  },
]

marketingServices.push(
  {
    id: '05', tag: 'INSTAGRAM / PROFILE & CONTENT', title: 'Instagram Setup & Enhancement',
    desc: 'Create a cohesive Instagram presence or refresh your current profile with visuals and messaging that feel unmistakably yours.',
    price: 'Quoted to your requirements', tone: 'pink', icon: 'design', badge: 'A COHESIVE FIRST LOOK',
    examples: 'New profiles / Profile refreshes / Visual branding',
    features: ['Profile setup or review of your existing account', 'Bio, profile image, and contact link improvements', 'Branded highlight cover designs', 'Feed direction and reusable post templates'],
    addons: 'Optional carousel designs, captions, and Reels creative support.',
    detailTitle: 'DESIGNED FOR YOUR BRAND',
    detail: 'We align your profile and visual direction with your brand, with content deliverables agreed before the project starts.',
  },
  {
    id: '06', tag: 'TIKTOK / PROFILE & VIDEO', title: 'TikTok Setup & Enhancement',
    desc: 'Introduce your business to TikTok or give your existing profile a clearer direction with branded assets and short-form content ideas.',
    price: 'Quoted to your requirements', tone: 'cyan', icon: 'social', badge: 'BRING YOUR BRAND TO LIFE',
    examples: 'Account launches / Profile refreshes / Short-form content',
    features: ['Profile setup or existing account review', 'Bio, profile image, and available link setup', 'Content themes and short-form video concepts', 'Branded video covers and visual direction'],
    addons: 'Optional video editing, captions, and additional short-form content assets.',
    detailTitle: 'A CLEAR CREATIVE DIRECTION',
    detail: 'We shape content ideas around your business and audience. Video quantities, editing needs, and supplied footage are scoped together.',
  },
  {
    id: '07', tag: 'THE WHOLE PACKAGE', title: 'Complete Social Presence',
    desc: 'Bring Facebook, Instagram, and TikTok together with a coordinated setup or refresh and a consistent creative direction across all three.',
    price: 'Tailored package quote', tone: 'violet', icon: 'systems', badge: 'THREE PLATFORMS. ONE BRAND.',
    examples: 'Facebook + Instagram + TikTok / Setup or enhancement',
    features: ['Setup or refresh across all three platforms', 'Consistent profile visuals and business messaging', 'Platform-specific covers, templates, and creative assets', 'A shared content direction adapted to each audience'],
    addons: 'Discuss ongoing content creation, posting support, and campaign assets as part of a custom package.',
    detailTitle: 'YOUR MIX, YOUR SCOPE',
    detail: 'Choose all three platforms or build a package around the channels you need. We agree on deliverables, content quantities, and timelines with you.',
  },
)

const contactEmail = 'hanci.creatives@gmail.com'
function gmailCompose(serviceTitle) {
  const subject = serviceTitle ? `Project inquiry: ${serviceTitle}` : 'Project inquiry - Hanci Creatives'
  const body = `Hi Hanci Creatives,\n\n${serviceTitle ? `I'm interested in ${serviceTitle}.` : "I'd like to discuss a project."}\n\nProject details:\n\nTimeline:\n\nBudget:\n\nThank you!`
  return `https://mail.google.com/mail/?${new URLSearchParams({ view: 'cm', fs: '1', to: contactEmail, su: subject, body })}`
}

marketingServices.push({
  id: '08', tag: 'SOCIAL / ONGOING SUPPORT', title: 'Social Media Management',
  desc: 'Keep your brand active and consistent with a coordinated approach to content, publishing, and day-to-day social presence.',
  price: 'Tailored monthly quote', tone: 'green', icon: 'social', badge: 'SHOW UP CONSISTENTLY',
  examples: 'Facebook / Instagram / TikTok / Custom channel mix',
  features: ['Content planning and a shared publishing calendar', 'Branded posts and captions for your selected platforms', 'Scheduling and publishing with your approval', 'Community response guidelines and performance summaries'],
  addons: 'Optional inbox and comment management, short-form video editing, and campaign content.',
  detailTitle: 'SUPPORT THAT FITS YOUR TEAM',
  detail: 'We agree on channels, post quantities, approval steps, and community management hours before the engagement starts.',
})

const partnershipServices = [
  {
    id: '09', tag: 'CREATORS / PARTNERSHIPS', title: 'Influencer Outreach',
    desc: 'Connect your brand with relevant creators through thoughtful research, outreach, and collaboration coordination.',
    price: 'Tailored campaign quote', tone: 'pink', icon: 'social', badge: 'FIND YOUR BRAND FIT',
    examples: 'Creator collaborations / Product seeding / Brand campaigns',
    features: ['Creator research aligned with your audience and goals', 'Influencer shortlists for your review', 'Outreach and collaboration brief preparation', 'Coordination of agreed deliverables and timelines'],
    addons: 'Optional product seeding coordination, additional creator sourcing, and campaign reporting.',
    detailTitle: 'CLEAR COLLABORATION TERMS',
    detail: 'Creator participation, fees, usage rights, and deliverables are agreed separately. Outreach does not guarantee a partnership.',
  },
  {
    id: '10', tag: 'PR / BRAND COMMUNICATIONS', title: 'Public Relations Support',
    desc: 'Give your announcements a clear story and connect with relevant media, communities, and potential partners.',
    price: 'Quoted to your requirements', tone: 'violet', icon: 'design', badge: 'TELL A STRONGER STORY',
    examples: 'Brand announcements / Product launches / Media outreach',
    features: ['Messaging and announcement planning', 'Press release and media kit preparation', 'Relevant media and community contact research', 'Pitch preparation, outreach, and follow-up coordination'],
    addons: 'Optional launch communications, additional press materials, and coverage summaries.',
    detailTitle: 'A FOCUSED OUTREACH PLAN',
    detail: 'We define your story, target contacts, and outreach scope together. Editorial coverage and publication decisions remain with each outlet.',
  },
  {
    id: '11', tag: 'CAMPAIGNS / COORDINATION', title: 'Brand Launch & Campaign Support',
    desc: 'Bring your content, creator collaborations, and PR activities into one coordinated campaign for your next launch.',
    price: 'Custom package quote', tone: 'cyan', icon: 'systems', badge: 'ONE CONNECTED CAMPAIGN',
    examples: 'Business launches / Product campaigns / Brand activations',
    features: ['Campaign concept, key messages, and rollout plan', 'Coordination across social, creator, and PR activities', 'Launch asset and content requirements planning', 'Campaign timeline and post-campaign summary'],
    addons: 'Combine social media management, creator outreach, and creative production in a scoped package.',
    detailTitle: 'BUILT AROUND YOUR LAUNCH',
    detail: 'We agree on channels, responsibilities, deliverables, and timelines. Creator fees, media placements, and production costs are scoped separately where applicable.',
  },
]

const serviceCategories = [
  { label: 'Web Solutions', title: 'Your website.', accent: 'Your next step.', description: 'From a standout company presence to a platform with powerful backend features, choose the foundation that fits your goals.', services, note: 'Every project is scoped individually. Final pricing depends on your pages, features, and selected add-ons. Hosting and domain costs, where applicable, are separate.' },
  { label: 'Digital Marketing', title: 'Your social presence.', accent: 'A stronger impression.', description: 'Create, refresh, or manage your presence across Facebook, Instagram, and TikTok with consistent visuals, thoughtful content, and ongoing support.', services: marketingServices, note: 'Each social media project is scoped individually. Pricing depends on platforms, content quantities, management scope, and selected add-ons.' },
  { label: 'PR & Partnerships', title: 'Your story.', accent: 'The right connections.', description: 'Bring your brand to new audiences with creator collaborations, public relations, and coordinated launch campaigns.', services: partnershipServices, note: 'Each engagement is scoped to your goals. Creator fees, third-party costs, and campaign deliverables are agreed before work begins.' },
]

const serviceTabs = serviceCategories.map((category) => category.label)

const disciplines = [
  { tag: 'DESIGN', label: 'Brand & design', title: 'Make your mark.', description: 'Distinctive identities, creative direction, and visuals that give your brand a voice.', icon: 'design' },
  { tag: 'WEB', label: 'Web & digital', title: 'Build what’s next.', description: 'Websites, shops, and digital experiences that turn big ideas into everyday possibilities.', icon: 'web' },
  { tag: 'SOCIAL', label: 'Content & social', title: 'Start a conversation.', description: 'Content, campaigns, and social strategies that bring your brand closer to its people.', icon: 'social' },
  { tag: 'SYSTEMS', label: 'Creative systems', title: 'Find your flow.', description: 'Custom tools, learning platforms, and connected systems that help your team move forward.', icon: 'systems' },
]

function SlidingWords({ text, offset = 0 }) {
  return text.split(' ').map((word, index) => <span className="word-mask" key={`${word}-${index}`}><span className="sliding-word" style={{ '--word-delay': `${offset + index * 65}ms` }}>{word}</span>{' '}</span>)
}

function CreativeIcon({ type }) {
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type === 'design' && <><path d="M24 5 36 25 24 42 12 25Z"/><path d="M24 5v20m-12 0h24M24 25v17"/><circle cx="24" cy="25" r="3"/></>}
    {type === 'web' && <><rect x="5" y="9" width="38" height="30" rx="5"/><path d="M5 17h38m-28 7-5 4 5 4m18-8 5 4-5 4m-7-10-4 13"/><path d="M11 13h1m4 0h1"/></>}
    {type === 'social' && <><path d="M8 10h32v24H25l-9 7v-7H8Z"/><path d="m17 20 8-3v12l-8-3Zm8-3 7-4v20l-7-4m-6-2 2 7"/></>}
    {type === 'systems' && <><path d="m24 5 19 10-19 10L5 15Zm-19 19 19 10 19-10M5 33l19 10 19-10"/><path d="M24 25v9m0 0v9"/></>}
  </svg>
}

function App() {
  const heroRef = useRef(null)
  const [discipline, setDiscipline] = useState(0)
  const activeDiscipline = disciplines[discipline]
  const [serviceTab, setServiceTab] = useState(0)
  const currentCategory = serviceCategories[serviceTab]
  const currentServices = currentCategory.services
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const elements = document.querySelectorAll('.service-tabs, .services-heading, .tier-card, .tier-note, .process-heading, .step, .contact > :not(.contact-glow)')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    elements.forEach((element) => {
      if (!element.classList.contains('is-revealed')) {
        element.classList.add('scroll-reveal')
        observer.observe(element)
      }
    })
    return () => {
      observer.disconnect()
      elements.forEach((element) => element.classList.remove('scroll-reveal'))
    }
  }, [serviceTab])

  useEffect(() => {
    const section = document.getElementById('about')
    const heading = section?.querySelector('h2')
    if (!heading || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      section.classList.toggle('intro-in-view', entry.isIntersecting)
    }, { threshold: 0.12, rootMargin: '0px 0px -70px 0px' })
    section.classList.add('intro-motion-ready')
    observer.observe(heading)
    return () => {
      observer.disconnect()
      section.classList.remove('intro-motion-ready', 'intro-in-view')
    }
  }, [])

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }

  return (
    <main>
      <header className="nav-shell">
        <nav>
          <button className="brand" onClick={() => scrollTo('top')} aria-label="Back to top">
            <img src="/Hanci Logo.jpg" alt="Hanci Creatives" /><span>HANCI<br/>CREATIVES</span>
          </button>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>MENU <span>{menuOpen ? '×' : '＋'}</span></button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <button onClick={() => scrollTo('services')}>Services</button>
            <button onClick={() => scrollTo('process')}>Process</button>
            <button onClick={() => scrollTo('about')}>About</button>
          </div>
          <a className="nav-cta" href={gmailCompose()} target="_blank" rel="noopener noreferrer">Contact us <span aria-hidden="true">&#8599;</span></a>
        </nav>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><i></i> DIGITAL STUDIO · PHILIPPINES</div>
            <h1 className="hero-title"><span className="headline-line" data-text="We create">We create</span><br/><span className="headline-line headline-outline" data-text="bold digital">bold digital</span><br/><span className="headline-line" data-text="experiences.">experiences.</span></h1>
            <p>Branding. Content. Social. Digital. One creative studio to bring your whole brand to life.</p>
            <div className="hero-actions">
              <button className="primary" onClick={() => scrollTo('services')}>Explore our services <span>↓</span></button>
              <button className="play" onClick={() => scrollTo('about')}><i>▶</i> Our story</button>
            </div>
          </div>
          <div className="hero-visual" ref={heroRef} onPointerMove={(event) => {
            if (event.pointerType === 'touch') return
            const bounds = event.currentTarget.getBoundingClientRect()
            heroRef.current.style.setProperty('--move-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 18}px`)
            heroRef.current.style.setProperty('--move-y', `${((event.clientY - bounds.top) / bounds.height - .5) * 14}px`)
          }} onPointerLeave={() => {
            heroRef.current.style.setProperty('--move-x', '0px')
            heroRef.current.style.setProperty('--move-y', '0px')
          }}>
            <div className="orbital orbital-one"></div><div className="orbital orbital-two"></div>
            <img src="/hanci-hero.png" alt="An illuminated creative universe of design, media, and digital products" />
            <div className="creative-orbit" role="group" aria-label="Explore our creative disciplines">
              {disciplines.map((item, index) => <button key={item.tag} className={`orbit-icon orbit-${index} ${discipline === index ? 'is-active' : ''}`} aria-label={item.label} aria-pressed={discipline === index} onClick={() => setDiscipline(index)}><CreativeIcon type={item.icon}/><span>{item.label}</span></button>)}
            </div>
            <div className="float-tag tag-two discipline-detail" aria-live="polite"><span>{activeDiscipline.label}</span><b>{activeDiscipline.title}</b><p>{activeDiscipline.description}</p><button onClick={() => { setServiceTab(activeDiscipline.tag === 'SOCIAL' || activeDiscipline.tag === 'DESIGN' ? 1 : 0); scrollTo('services') }}>Explore services <span aria-hidden="true">&#8599;</span></button></div>
          </div>
        </div>
        <div className="hero-foot"><span>WEB DEVELOPMENT</span><i></i><span>CREATIVE DESIGN</span><i></i><span>GROWTH & SOCIAL</span><small>SCROLL TO DISCOVER ↓</small></div>
      </section>

      <section className="intro" id="about">
        <div className="section-no">/ 01 — WHAT WE DO</div>
        <div>
          <h2 aria-label="More than a website. Your whole brand."><SlidingWords text="More than a website."/><br/><em><SlidingWords text="Your whole brand." offset={230}/></em></h2>
          <p><SlidingWords text="We shape identities, create content, grow communities, and build digital experiences. From your first brand idea to your next big campaign, we connect strategy, creativity, and technology to make every touchpoint unmistakably yours." offset={350}/></p>
        </div>
      </section>

      <section className="services" id="services">
        <div className="service-tabs" role="tablist" aria-label="Our services">
          {serviceTabs.map((tab, index) => <button key={tab} id={`service-tab-${index}`} role="tab" aria-selected={serviceTab === index} aria-controls={`service-panel-${index}`} tabIndex={serviceTab === index ? 0 : -1} onClick={() => setServiceTab(index)} onKeyDown={(event) => {
            let next
            if (event.key === 'ArrowRight') next = (serviceTab + 1) % serviceTabs.length
            else if (event.key === 'ArrowLeft') next = (serviceTab - 1 + serviceTabs.length) % serviceTabs.length
            else if (event.key === 'Home') next = 0
            else if (event.key === 'End') next = serviceTabs.length - 1
            else return
            event.preventDefault()
            setServiceTab(next)
            document.getElementById(`service-tab-${next}`)?.focus()
          }}><span>0{index + 1}</span>{tab}<span aria-hidden="true">&#8599;</span></button>)}
        </div>
        <div key={serviceTab} id={`service-panel-${serviceTab}`} role="tabpanel" aria-labelledby={`service-tab-${serviceTab}`} tabIndex={0} className="service-panel">
        <div className="services-heading">
          <div><div className="section-no">/ {currentCategory.label.toUpperCase()}</div><h2>{currentCategory.title}<br/><em>{currentCategory.accent}</em></h2></div>
          <p>{currentCategory.description}</p>
        </div>
        <div className="service-grid tier-grid">
          {currentServices.map((service) => (
            <article className={`service-card tier-card ${service.tone}`} key={service.id}>
              <div className="card-top"><span>{service.tag}</span><span>{service.badge || (service.id === '01' ? 'ESSENTIAL PRESENCE' : 'CONNECTED FUNCTIONALITY')}</span></div>
              <div className="service-icon"><CreativeIcon type={service.icon}/></div>
              <div className="card-copy"><h3>{service.title}</h3><p>{service.desc}</p></div>
              <p className="tier-examples">{service.examples}</p>
              <ul className="tier-features">{service.features.map((feature) => <li key={feature}><span aria-hidden="true">&#10003;</span>{feature}</li>)}</ul>
              <div className="tier-detail"><h4>MAKE IT YOURS</h4><p>{service.addons}</p></div>
              <div className="tier-detail"><h4>{service.detailTitle || 'HOSTING OPTIONS'}</h4><p>{service.detail || service.hosting}</p></div>
              <div className="card-bottom"><b>{service.price}</b><a className="service-contact" href={gmailCompose(service.title)} target="_blank" rel="noopener noreferrer" aria-label={`Contact us about ${service.title} in Gmail`}>Contact us <span aria-hidden="true">&#8599;</span></a></div>
            </article>
          ))}
        </div>
        <p className="tier-note">{currentCategory.note}</p>
        </div>
      </section>

      <section className="process" id="process">
        <div className="process-heading"><div className="section-no">/ 02 — HOW WE WORK</div><h2>Simple process.<br/><em>Serious results.</em></h2></div>
        <div className="steps">
          <div className="process-runner" aria-hidden="true"></div>
          {[['01','DISCOVER','We listen, learn, and map the right direction.'],['02','DESIGN','We turn strategy into a bold, intuitive experience.'],['03','CREATE','We craft the content, assets, and tools your brand needs.'],['04','GROW','We launch, learn, and help your brand keep moving.']].map((s) => <div className="step" key={s[0]}><span>{s[0]}</span><div className="step-dot"></div><h3>{s[1]}</h3><p>{s[2]}</p></div>)}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-glow"></div><div className="section-no">/ HAVE A PROJECT?</div>
        <h2>Let’s make something<br/><em>worth remembering.</em></h2>
        <p>Tell us where you want to go. We’ll help you build the way there.</p>
        <a href={gmailCompose()} target="_blank" rel="noopener noreferrer">Contact us in Gmail <span aria-hidden="true">&#8599;</span></a>
        <p className="contact-address">{contactEmail}</p>
        <small className="compose-hint">Opens Gmail with our email ready. Review your message and send when you are ready.</small>
        <a className="email-fallback" href={`mailto:${contactEmail}`}>Prefer another email app?</a>
      </section>

      <footer><div className="footer-brand"><img src="/Hanci Logo.jpg" alt=""/><span>HANCI CREATIVES</span></div><p>Creative digital studio for brands ready to move.</p><div><a href="#services">Services</a><a href="#process">Process</a><a href="#top">Back to top ↑</a></div><small>© 2026 HANCI CREATIVES. ALL RIGHTS RESERVED.</small></footer>

    </main>
  )
}

export default App
