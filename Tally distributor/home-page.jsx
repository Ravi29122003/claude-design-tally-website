// Home page — Unique Info Systems

// ---------- Hero ----------
const HeroVisual = () => (
  <div style={{position:'relative', width:'100%', maxWidth:520}}>
    {/* Behind: WhatsApp form card */}
    <div style={{
      position:'absolute', right:'-2%', top:'-4%', width:'70%',
      background:'#fff', border:'1px solid var(--line)', borderRadius:16,
      padding:'18px 20px', boxShadow:'0 28px 50px -28px rgba(14,27,44,.25)',
      transform:'rotate(2deg)', zIndex:1,
    }}>
      <div style={{display:'flex', alignItems:'center', gap:8, fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)'}}>
        <span style={{width:8, height:8, borderRadius:'50%', background:'#25D366'}}/>
        QUICK ENQUIRY
      </div>
      <div className="serif" style={{fontSize:18, fontWeight:600, marginTop:8, letterSpacing:'-0.01em'}}>
        Talk to a Tally specialist
      </div>
      <div style={{marginTop:12, display:'flex', flexDirection:'column', gap:8}}>
        {['Your name','Phone or WhatsApp','What do you need?'].map((p,i)=>(
          <div key={i} style={{padding:'8px 12px', border:'1px solid var(--line-2)', borderRadius:8,
            fontSize:12, color:'var(--muted)', background:'var(--paper)'}}>{p}</div>
        ))}
        <div style={{padding:'8px 12px', background:'var(--ink)', color:'#fff', borderRadius:8,
          fontSize:12, fontWeight:600, textAlign:'center'}}>Send →</div>
      </div>
    </div>

    {/* Main: Trust ledger */}
    <div style={{
      position:'relative', zIndex:2, width:'88%',
      background:'#fff', borderRadius:18, overflow:'hidden',
      boxShadow:'0 30px 60px -22px rgba(14,27,44,.30)',
      border:'1px solid var(--line)', padding:'26px 28px',
    }}>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <div style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)'}}>YOUR JAIPUR LEDGER</div>
        <span style={{fontSize:10.5, fontWeight:700, color:'var(--teal)', background:'var(--teal-soft)', padding:'4px 10px', borderRadius:999}}>● ACTIVE</span>
      </div>
      <div className="serif" style={{fontSize:30, fontWeight:600, marginTop:14, lineHeight:1.1, letterSpacing:'-0.02em'}}>
        Books that tally,<br/>support that picks up.
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:0, marginTop:24, paddingTop:20,
        borderTop:'1px dashed var(--line-2)'}}>
        {[
          ['100+','clients'],
          ['16','modules'],
          ['4.8★','reviews'],
        ].map(([n,l],i)=>(
          <div key={i} style={{textAlign:i===1?'center':i===0?'left':'right'}}>
            <div className="serif" style={{fontSize:32, fontWeight:600, lineHeight:1, color: i===1?'var(--orange)':'var(--ink)', letterSpacing:'-0.02em'}}>{n}</div>
            <div style={{fontSize:11, color:'var(--muted)', marginTop:4, letterSpacing:'.06em', textTransform:'uppercase'}}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Hero = () => (
  <section style={{position:'relative', overflow:'hidden',
    background:'linear-gradient(180deg,#F4EEDF 0%,#FBF8F1 100%)', borderBottom:'1px solid var(--line)'}}>
    <div className="paper-grid" style={{position:'absolute', inset:0, opacity:.4, pointerEvents:'none',
      maskImage:'radial-gradient(ellipse at top right, black, transparent 70%)',
      WebkitMaskImage:'radial-gradient(ellipse at top right, black, transparent 70%)'}}/>
    <div className="container" style={{position:'relative', padding:'68px 32px 96px'}}>
      <div style={{display:'grid', gridTemplateColumns:'1.05fr 1fr', gap:64, alignItems:'center'}}>
        <div>
          <span className="eyebrow"><span className="dot"></span>5-Star Premier TallyPrime Partner · since 2009</span>

          <h1 className="serif" style={{fontSize:'clamp(50px,5.6vw,82px)', lineHeight:0.96, fontWeight:600,
            margin:'24px 0 0', letterSpacing:'-0.025em'}}>
            Your trusted<br/>
            Business Software<br/>
            Partner in <em style={{color:'var(--orange)', fontStyle:'italic', fontWeight:500}}>Jaipur</em>.
          </h1>

          <p style={{fontSize:18, lineHeight:1.6, color:'var(--ink-soft)', maxWidth:520, marginTop:24}}>
            Genuine Tally licences, in-house TDL development, and an AMC desk that actually answers. Sixteen years of helping Indian businesses keep clean books.
          </p>

          <div style={{display:'flex', gap:12, marginTop:32, flexWrap:'wrap'}}>
            <button className="btn btn-primary">Get a callback <Icon name="arrow" size={16} stroke={2.2} className="arrow"/></button>
            <button className="btn btn-dark"><Icon name="phone" size={13} stroke={2}/> +91 98290 06111</button>
          </div>

          <div style={{display:'flex', alignItems:'center', gap:24, marginTop:40, paddingTop:24,
            borderTop:'1px dashed var(--line-2)', flexWrap:'wrap'}}>
            <div><div className="serif" style={{fontSize:28, fontWeight:600, lineHeight:1}}>100+</div>
              <div style={{fontSize:11.5, color:'var(--muted)', marginTop:4, letterSpacing:'.06em', textTransform:'uppercase'}}>Active clients</div></div>
            <div style={{width:1, height:36, background:'var(--line-2)'}}/>
            <div><div className="serif" style={{fontSize:28, fontWeight:600, lineHeight:1}}>16</div>
              <div style={{fontSize:11.5, color:'var(--muted)', marginTop:4, letterSpacing:'.06em', textTransform:'uppercase'}}>Industry modules</div></div>
            <div style={{width:1, height:36, background:'var(--line-2)'}}/>
            <div><div className="serif" style={{fontSize:28, fontWeight:600, lineHeight:1}}>4.8★</div>
              <div style={{fontSize:11.5, color:'var(--muted)', marginTop:4, letterSpacing:'.06em', textTransform:'uppercase'}}>Google reviews</div></div>
          </div>
        </div>

        <div style={{display:'flex', justifyContent:'center'}}><HeroVisual/></div>
      </div>
    </div>
  </section>
);

// ---------- Logo strip ----------
const LogoStrip = () => (
  <section style={{background:'#fff', borderBottom:'1px solid var(--line)', padding:'28px 0'}}>
    <div className="container">
      <div style={{display:'flex', alignItems:'center', gap:32, justifyContent:'space-between', flexWrap:'wrap'}}>
        <span style={{fontSize:11.5, fontWeight:700, letterSpacing:'.16em', color:'var(--muted)'}}>TRUSTED BY BUSINESSES ACROSS RAJASTHAN</span>
        <div style={{display:'flex', gap:40, alignItems:'center', flexWrap:'wrap', opacity:.55}}>
          {['Bhilwara Mills','Kishangarh Marble','Jaipur Jewels','Jodhpur Exports','Sri Ganganagar Grain','Udaipur Hotels'].map((n,i)=>(
            <span key={i} className="serif" style={{fontSize:16, fontWeight:600, color:'var(--ink-soft)', letterSpacing:'-0.01em'}}>{n}</span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ---------- TallyPrime editions ----------
const Editions = () => {
  const eds = [
    { name:'Silver', sub:'Single user', price:'22,500', color:'#A8AFB8', features:['1 user · 1 location','GST, e-invoice, e-Way Bill','TSS subscription included'], href:'TallyPrime-Silver.html' },
    { name:'Gold', sub:'Concurrent multi-user', price:'67,500', popular:true, color:'#D4A85A', features:['Unlimited users · single location','All Silver features','Multi-user data sync'], href:'#' },
    { name:'Server', sub:'Enterprise', price:'2,70,000', color:'#3A4A60', features:['Multi-location · branch sync','24×7 server uptime','Premium Tally support'], href:'#' },
  ];
  return (
    <section className="pad-section" style={{background:'#fff'}}>
      <div className="container">
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 48px'}}>
          <div className="section-kicker">TallyPrime</div>
          <h2 className="section-title serif">Choose your edition.</h2>
          <p className="section-lede" style={{margin:'18px auto 0'}}>
            All editions include GST, e-invoice, and e-Way Bill. Pricing below is genuine MRP from Tally Solutions; we add free installation and 30 days of onboarding support.
          </p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:18}}>
          {eds.map((e,i)=>(
            <div key={i} style={{position:'relative', background: e.popular?'var(--ink)':'#fff', color: e.popular?'#fff':'var(--ink)',
              border: e.popular?'1px solid var(--ink)':'1px solid var(--line-2)', borderRadius:18, padding:'30px 28px',
              boxShadow: e.popular?'0 24px 50px -20px rgba(14,27,44,.45)':'none',
              transform: e.popular?'translateY(-10px)':'none'}}>
              {e.popular && (
                <div style={{position:'absolute', top:-12, left:'50%', transform:'translateX(-50%)',
                  fontSize:10.5, fontWeight:700, letterSpacing:'.14em',
                  background:'var(--orange)', color:'#fff', padding:'5px 12px', borderRadius:999}}>
                  MOST POPULAR
                </div>
              )}
              <div style={{display:'flex', alignItems:'center', gap:10}}>
                <span style={{width:32, height:32, borderRadius:8, background:e.color, color:'#fff',
                  display:'grid', placeItems:'center', fontFamily:"'Fraunces',serif", fontSize:16, fontWeight:600}}>{e.name[0]}</span>
                <div>
                  <div className="serif" style={{fontSize:22, fontWeight:600, letterSpacing:'-0.01em'}}>TallyPrime {e.name}</div>
                  <div style={{fontSize:12, color: e.popular?'rgba(255,255,255,.55)':'var(--ink-soft)'}}>{e.sub}</div>
                </div>
              </div>
              <div style={{display:'flex', alignItems:'baseline', gap:4, marginTop:20, paddingTop:18, borderTop:'1px '+(e.popular?'solid rgba(255,255,255,.10)':'dashed var(--line-2)')}}>
                <span style={{fontSize:14, fontWeight:600}}>₹</span>
                <span className="serif" style={{fontSize:38, fontWeight:600, lineHeight:1, letterSpacing:'-0.02em'}}>{e.price}</span>
                <span style={{fontSize:12, color: e.popular?'rgba(255,255,255,.55)':'var(--muted)'}}>+ GST</span>
              </div>
              <ul style={{listStyle:'none', padding:0, margin:'18px 0 0', display:'flex', flexDirection:'column', gap:8}}>
                {e.features.map((f,j)=>(
                  <li key={j} style={{display:'flex', alignItems:'flex-start', gap:8, fontSize:13.5,
                    color: e.popular?'rgba(255,255,255,.85)':'var(--ink-soft)'}}>
                    <span style={{width:14, height:14, borderRadius:'50%',
                      background: e.popular?'rgba(255,255,255,.12)':'var(--teal-soft)',
                      color: e.popular?'#fff':'var(--teal)',
                      display:'grid', placeItems:'center', flexShrink:0, marginTop:2}}>
                      <Icon name="check" size={8} stroke={2.6}/>
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a href={e.href} className="btn" style={{marginTop:24, width:'100%', justifyContent:'center',
                background: e.popular?'var(--orange)':'#fff', color: e.popular?'#fff':'var(--ink)',
                border: e.popular?'1px solid var(--orange)':'1px solid var(--line-2)', textDecoration:'none'}}>
                View edition <Icon name="arrow" size={14} stroke={2.2} className="arrow"/>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Industry solutions ----------
const Solutions = () => {
  const cards = [
    ['ledger','SoftTrade-Mandi','Mahajani books for grain, oilseed and cotton mandis. Aaita, Chittha, Talpat — all native.','SoftTrade-Mandi.html'],
    ['handshake','SoftTrade-Brokwin','Sauda-first software for commodity brokers. Auto brokerage, dual-party ledgers.','SoftTrade-Brokwin.html'],
    ['boxes','SoftTrade-Coldwin','Cold-storage management with bardana, hammali and marka tracking.','SoftTrade-Coldwin.html'],
    ['file','Tally Customisation','Custom vouchers, reports and modules built in TDL.','Tally-Customisation.html'],
  ];
  return (
    <section className="pad-section" style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
      <div className="container">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:48, gap:32, flexWrap:'wrap'}}>
          <div>
            <div className="section-kicker">Industry-deep solutions</div>
            <h2 className="section-title serif">Built for how<br/>India actually trades.</h2>
          </div>
          <p className="section-lede">
            Three flagship verticals + custom TDL development. Every product started as a customer phone call.
          </p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:16}}>
          {cards.map(([ic,h,t,href],i)=>(
            <a key={i} href={href} style={{textDecoration:'none', color:'inherit'}}>
              <div className="card" style={{padding:24, height:'100%', cursor:'pointer'}}>
                <IconChip name={ic} tone={i%2===0?'orange':'teal'} size={44}/>
                <div className="serif" style={{fontSize:20, fontWeight:600, marginTop:18, letterSpacing:'-0.01em'}}>{h}</div>
                <div style={{fontSize:13, color:'var(--ink-soft)', marginTop:8, lineHeight:1.55}}>{t}</div>
                <div style={{marginTop:14, fontSize:12.5, fontWeight:600, color:'var(--orange)', display:'inline-flex', alignItems:'center', gap:6}}>
                  Explore <Icon name="arrow" size={12} stroke={2.2}/>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- 16 years stat band ----------
const Empowering = () => (
  <section className="pad-section" style={{background:'#fff'}}>
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:64, alignItems:'center'}}>
        <div>
          <div className="section-kicker">Why 600+ businesses stay</div>
          <h2 className="section-title serif">16 years of empowering<br/>Rajasthan&apos;s businesses.</h2>
          <p style={{fontSize:16, color:'var(--ink-soft)', marginTop:18, lineHeight:1.7, maxWidth:540}}>
            From a two-person Jaipur franchise in 2009 to a 5-Star Premier Partner today — we&apos;ve grown by getting one thing right: when the books don&apos;t tally at month-end, we pick up the phone.
          </p>
          <div style={{display:'flex', gap:14, marginTop:28}}>
            <button className="btn btn-primary">About us <Icon name="arrow" size={15} stroke={2.2} className="arrow"/></button>
            <button className="btn" style={{background:'#fff', border:'1px solid var(--line-2)', color:'var(--ink)'}}>
              <Icon name="play" size={11} stroke={2}/> Watch our story
            </button>
          </div>
        </div>
        <div style={{position:'relative', background:'var(--ink)', color:'#fff', borderRadius:20, padding:'34px 32px', overflow:'hidden'}}>
          <div style={{position:'absolute', right:-100, top:-100, width:300, height:300, borderRadius:'50%',
            background:'radial-gradient(circle, rgba(225,83,11,.25), transparent 60%)'}}/>
          <div style={{position:'relative'}}>
            <div style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.5)'}}>BUSINESSES SERVED</div>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, marginTop:18}}>
              {[
                ['600+','Active clients'],
                ['15','Avg. response (min)'],
                ['120+','TDL projects'],
                ['4.8★','Google rating'],
              ].map(([n,l],i)=>(
                <div key={i}>
                  <div className="serif" style={{fontSize:38, fontWeight:600, lineHeight:1, letterSpacing:'-0.02em'}}>{n}</div>
                  <div style={{fontSize:12, color:'rgba(255,255,255,.55)', marginTop:6}}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ---------- Testimonials ----------
const Testimonials = () => {
  const quotes = [
    { ic:'ledger', text:"Switched our Bhilwara mill to SoftTrade-Mandi in 2019. The team understood pcs, metres and bales without us having to explain — they&rsquo;d already done it.", who:'Rakesh Goyal', role:'Goyal Textiles · Bhilwara' },
    { ic:'handshake', text:"Brokwin&rsquo;s sauda flow is exactly how we&rsquo;ve done business for 30 years. Auto-brokerage saves us hours every week.", who:'Mahesh Khandelwal', role:'Khandelwal Brokerage · Jaipur' },
    { ic:'phone', text:"Their AMC desk has bailed us out at 11pm on a quarter-end more than once. Worth every rupee.", who:'Anita Sharma', role:'Sharma Cold Chain · Sri Ganganagar' },
  ];
  return (
    <section className="pad-section" style={{background:'var(--ink)', color:'#fff'}}>
      <div className="container">
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 48px'}}>
          <div className="section-kicker" style={{color:'rgba(255,255,255,.5)'}}>Client voices</div>
          <h2 className="section-title serif" style={{color:'#fff'}}>Words from the businesses<br/>we serve every day.</h2>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20}}>
          {quotes.map((q,i)=>(
            <div key={i} style={{padding:'30px 28px', background:'rgba(255,255,255,.04)',
              border:'1px solid rgba(255,255,255,.10)', borderRadius:18}}>
              <div style={{width:40, height:40, borderRadius:10, background:'var(--orange)', color:'#fff',
                display:'grid', placeItems:'center'}}>
                <Icon name={q.ic} size={18} stroke={2}/>
              </div>
              <p className="serif" style={{fontSize:18, fontWeight:500, marginTop:18, lineHeight:1.5, color:'#fff', letterSpacing:'-0.01em'}}
                dangerouslySetInnerHTML={{__html: '&ldquo;' + q.text + '&rdquo;'}}/>
              <div style={{marginTop:24, paddingTop:18, borderTop:'1px solid rgba(255,255,255,.1)'}}>
                <div style={{fontSize:14, fontWeight:600, color:'#fff'}}>{q.who}</div>
                <div style={{fontSize:12, color:'rgba(255,255,255,.55)', marginTop:2}}>{q.role}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{display:'flex', justifyContent:'center', alignItems:'center', gap:10, marginTop:40,
          fontSize:13, color:'rgba(255,255,255,.55)'}}>
          <span style={{display:'inline-flex', gap:2, color:'#FFC857'}}>
            {[1,2,3,4,5].map(i=>(<Icon key={i} name="star" size={14} stroke={1.5} style={{fill:'currentColor'}}/>))}
          </span>
          <span>4.8 · 240+ Google reviews</span>
        </div>
      </div>
    </section>
  );
};

// ---------- FAQ ----------
const FAQItem = ({q, a, open, onToggle}) => (
  <div style={{borderBottom:'1px solid var(--line-2)', padding:'20px 4px'}}>
    <button onClick={onToggle} style={{
      width:'100%', background:'none', border:'none', padding:0, cursor:'pointer',
      display:'flex', alignItems:'center', justifyContent:'space-between', gap:24, textAlign:'left',
    }}>
      <span className="serif" style={{fontSize:18, fontWeight:600, letterSpacing:'-0.01em', color:'var(--ink)'}}>{q}</span>
      <span style={{width:30, height:30, borderRadius:'50%', background:open?'var(--orange)':'var(--paper)',
        color:open?'#fff':'var(--ink)', display:'grid', placeItems:'center', flexShrink:0,
        border:'1px solid '+(open?'var(--orange)':'var(--line-2)'),
        transform:open?'rotate(180deg)':'rotate(0deg)', transition:'all .2s'}}>
        <Icon name="chevron" size={13} stroke={2.4}/>
      </span>
    </button>
    {open && (
      <div style={{marginTop:12, fontSize:14, color:'var(--ink-soft)', lineHeight:1.65, maxWidth:760}}>{a}</div>
    )}
  </div>
);
const FAQ = () => {
  const [open, setOpen] = React.useState(0);
  const items = [
    ['Are you a genuine TallyPrime partner?','Yes — Unique Info Systems is a 5-Star Certified Premier Partner of Tally Solutions Pvt. Ltd. since 2018. Every licence we sell is a genuine activation key issued direct from Tally.'],
    ['Do you handle installation and training?','Free installation comes with every licence. Onboarding training is included for the first 30 days; ongoing training hours are bundled into our AMC plans (Basic and above).'],
    ['Which industries do you specialise in?','Mandi (grain, oilseed, cotton), commodity broking, cold storage, textile, marble & stone, jewellery, exports, and hospitality. Most TDL projects we ship are for these eight verticals.'],
    ['Can I get on-site support in my city?','Jaipur and surrounding districts are covered same-day. Bhilwara, Kishangarh, Jodhpur, Udaipur and Sri Ganganagar are next-working-day on-site. Anywhere else in India is remote-first.'],
    ['What does an AMC actually cover?','Phone, remote and (depending on tier) on-site support; data rectification; backup/restore; user-permission setup; custom-module configuration; product update notifications; emergency rescue. See the Support Services page for the full breakdown.'],
  ];
  return (
    <section className="pad-section" style={{background:'#fff'}}>
      <div className="container" style={{maxWidth:980}}>
        <div style={{textAlign:'center', marginBottom:36}}>
          <div className="section-kicker">FAQ</div>
          <h2 className="section-title serif">Frequently asked questions.</h2>
        </div>
        {items.map(([q,a],i)=>(
          <FAQItem key={i} q={q} a={a} open={open===i} onToggle={()=>setOpen(open===i?-1:i)}/>
        ))}
      </div>
    </section>
  );
};

// ---------- Contact ----------
const Contact = () => (
  <section className="pad-section" style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
    <div className="container">
      <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 48px'}}>
        <div className="section-kicker">Get in touch</div>
        <h2 className="section-title serif">Let&rsquo;s talk about<br/>your business.</h2>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:24, maxWidth:980, margin:'0 auto'}}>
        <div style={{display:'flex', flexDirection:'column', gap:14}}>
          {[
            ['map','Office','203, Krishna Tower,\nMI Road, Jaipur 302001'],
            ['phone','Phone','+91 98290 06111\nMon–Sat · 10–7'],
            ['mail','Email','hello@uniqueinfosystems.in'],
          ].map(([ic,h,t],i)=>(
            <div key={i} style={{padding:'18px 20px', background:'#fff', border:'1px solid var(--line-2)', borderRadius:14,
              display:'flex', gap:14, alignItems:'flex-start'}}>
              <IconChip name={ic} tone="paper" size={40}/>
              <div>
                <div style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)'}}>{h.toUpperCase()}</div>
                <div style={{fontSize:13.5, marginTop:4, lineHeight:1.5, whiteSpace:'pre-line'}}>{t}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:'#fff', border:'1px solid var(--line-2)', borderRadius:14, padding:'28px 30px'}}>
          <div className="serif" style={{fontSize:22, fontWeight:600, letterSpacing:'-0.01em'}}>Send a message</div>
          <div style={{fontSize:13, color:'var(--ink-soft)', marginTop:6}}>We&rsquo;ll get back within one business hour.</div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginTop:20}}>
            {['Your name','Phone','Email','Company'].map((p,i)=>(
              <div key={i} style={{padding:'12px 14px', border:'1px solid var(--line-2)', borderRadius:10,
                fontSize:13, color:'var(--muted)', background:'var(--paper)'}}>{p}</div>
            ))}
          </div>
          <div style={{padding:'14px', border:'1px solid var(--line-2)', borderRadius:10, marginTop:12,
            fontSize:13, color:'var(--muted)', background:'var(--paper)', minHeight:80}}>What can we help with?</div>
          <div style={{display:'flex', justifyContent:'flex-end', marginTop:16}}>
            <button className="btn btn-primary">Send message <Icon name="arrow" size={15} stroke={2.2} className="arrow"/></button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "orange",
  "warmBg": true
}/*EDITMODE-END*/;

const accentMap = {
  orange:    { c: '#E1530B' },
  saffron:   { c: '#C8742E' },
  vermilion: { c: '#D34A2C' },
  teal:      { c: '#0F8A6F' },
  ink:       { c: '#0E1B2C' },
};

const App = () => {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  React.useEffect(() => {
    const c = accentMap[t.accent]?.c || '#E1530B';
    document.documentElement.style.setProperty('--orange', c);
    document.documentElement.style.setProperty('--orange-soft', c + '22');
  }, [t.accent]);
  React.useEffect(() => {
    document.body.style.background = t.warmBg ? 'var(--bg)' : '#FFFFFF';
  }, [t.warmBg]);

  return (
    <div data-screen-label="01 Home">
      <TopNav />
      <Hero />
      <LogoStrip />
      <Editions />
      <Solutions />
      <Empowering />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />

      <TweaksPanel>
        <TweakSection title="Brand" />
        <TweakRadio label="Accent" value={t.accent} onChange={(v)=>setTweak('accent', v)} options={Object.keys(accentMap)} />
        <TweakSection title="Layout" />
        <TweakToggle label="Warm background" value={t.warmBg} onChange={(v)=>setTweak('warmBg', v)}/>
      </TweaksPanel>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
