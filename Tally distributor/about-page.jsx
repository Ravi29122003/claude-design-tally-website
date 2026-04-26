// About page — Unique Info Systems

// ---------- Hero ----------
const Hero = () => (
  <section style={{position:'relative', overflow:'hidden',
    background:'linear-gradient(180deg,#F4EEDF 0%,#FBF8F1 100%)', borderBottom:'1px solid var(--line)'}}>
    <div className="paper-grid" style={{position:'absolute', inset:0, opacity:.4, pointerEvents:'none',
      maskImage:'radial-gradient(ellipse at top right, black, transparent 70%)',
      WebkitMaskImage:'radial-gradient(ellipse at top right, black, transparent 70%)'}}/>
    <div className="container" style={{position:'relative', padding:'72px 32px 100px'}}>
      <div style={{fontSize:12.5, color:'var(--ink-soft)', marginBottom:24, display:'flex', alignItems:'center', gap:8}}>
        <a href="#" style={{color:'var(--ink-soft)', textDecoration:'none'}}>Home</a>
        <span style={{color:'var(--muted)'}}>›</span>
        <span style={{color:'var(--ink)', fontWeight:600}}>About</span>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:64, alignItems:'center'}}>
        <div>
          <div style={{display:'flex', gap:10, alignItems:'center', flexWrap:'wrap'}}>
            <span className="eyebrow"><span className="dot"></span>About · since 2009</span>
            <span style={{display:'inline-flex', alignItems:'center', gap:6, fontSize:12, fontWeight:600,
              color:'var(--ink-soft)', padding:'4px 10px', border:'1px solid var(--line-2)', borderRadius:999, background:'#fff'}}>
              <Icon name="award" size={12} stroke={2}/> 5-Star Tally Partner
            </span>
          </div>

          <h1 className="serif" style={{fontSize:'clamp(46px,5.4vw,80px)', lineHeight:0.98, fontWeight:600,
            margin:'24px 0 0', letterSpacing:'-0.025em'}}>
            A team that takes <em style={{color:'var(--orange)', fontStyle:'italic', fontWeight:500}}>Tally</em> seriously.
          </h1>

          <p style={{fontSize:19, lineHeight:1.6, color:'var(--ink-soft)', maxWidth:580, marginTop:24}}>
            Sixteen years, five-star certification, and hundreds of businesses still on our books — that's the only resume that matters.
          </p>

          <div style={{display:'flex', gap:12, marginTop:32, flexWrap:'wrap'}}>
            <button className="btn btn-primary">Talk to us <Icon name="arrow" size={16} stroke={2.2} className="arrow"/></button>
            <button className="btn btn-dark"><Icon name="phone" size={13} stroke={2}/> +91 98290 06111</button>
          </div>
        </div>

        {/* Stats card stack */}
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14}}>
          {[
            ['2009','Founded in Jaipur','calc'],
            ['600+','Active clients','users'],
            ['5★','Tally Partner tier','star'],
            ['16','Modules shipped','grid'],
          ].map(([n,l,ic],i)=>(
            <div key={i} style={{background:'#fff', border:'1px solid var(--line)', borderRadius:14, padding:'22px 22px',
              boxShadow: i%3===0?'0 24px 40px -28px rgba(14,27,44,.20)':'none',
              transform: i%3===1?'translateY(14px)':'none'}}>
              <Icon name={ic} size={18} stroke={2} style={{color:'var(--orange)'}}/>
              <div className="serif" style={{fontSize:38, fontWeight:600, lineHeight:1, marginTop:14, letterSpacing:'-0.02em'}}>{n}</div>
              <div style={{fontSize:12.5, color:'var(--ink-soft)', marginTop:6}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ---------- Story ----------
const Story = () => (
  <section className="pad-section" style={{background:'#fff'}}>
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:64, alignItems:'flex-start'}}>
        <div style={{position:'sticky', top:100}}>
          <div className="section-kicker">Our story</div>
          <h2 className="section-title serif">Built by accountants,<br/>not just coders.</h2>
        </div>
        <div style={{display:'flex', flexDirection:'column', gap:24, fontSize:17, lineHeight:1.7, color:'var(--ink-soft)'}}>
          <p>
            We started in 2009 as a two-person Tally franchise from a small office in Jaipur. The brief was simple: sell genuine licences, install them properly, and pick up the phone when something breaks. Sixteen years on, the brief hasn't changed — we've just gotten better at it.
          </p>
          <p>
            {"What did change is who we built for. Mandi traders kept asking us why TallyPrime didn't speak "}<em>their</em>{" language — Aaita, Chittha, Talpat. So we built "}<strong style={{color:'var(--ink)'}}>SoftTrade-Mandi</strong>{". Brokers asked the same question about Sauda. We built "}<strong style={{color:'var(--ink)'}}>Brokwin</strong>{". Cold-storage owners about Hammali and Bardana — "}<strong style={{color:'var(--ink)'}}>Coldwin</strong>{". Every product in our catalogue started as a customer phone call."}
          </p>
          <p>
            {"Today we're a 5-Star Certified Premier Tally Partner with an in-house TDL team, a support desk that averages 15-minute response times, and over 600 businesses still on our AMC books. No call centre, no hold music — just people who know your books because they helped set them up."}
          </p>
        </div>
      </div>
    </div>
  </section>
);

// ---------- Timeline ----------
const Timeline = () => {
  const events = [
    ['2009','Founded','Two-person Tally franchise opens in Jaipur. First customer: a textile trader in Bhilwara.'],
    ['2012','First custom module','Built our first TDL — slab-wise inventory for Kishangarh marble. Still in production today.'],
    ['2015','SoftTrade-Mandi','Launched our flagship Mahajani product after years of mandi-side customisations.'],
    ['2018','5-Star Partner','Tally Solutions promoted us to 5-Star Premier Partner — top tier in Rajasthan.'],
    ['2021','Brokwin & Coldwin','Two new SoftTrade verticals: brokers and cold-storage operators.'],
    ['2024','16 modules · 600+ clients','Crossed 600 active AMC clients. Sixteen industry modules in production.'],
  ];
  return (
    <section className="pad-section" style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
      <div className="container">
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 56px'}}>
          <div className="section-kicker">Milestones</div>
          <h2 className="section-title serif">Sixteen years,<br/>told in six entries.</h2>
        </div>
        <div style={{position:'relative', maxWidth:880, margin:'0 auto'}}>
          <div style={{position:'absolute', left:108, top:8, bottom:8, width:2,
            background:'repeating-linear-gradient(180deg, var(--line-2) 0 8px, transparent 8px 14px)'}}/>
          <div style={{display:'flex', flexDirection:'column', gap:28}}>
            {events.map(([year,title,body],i)=>(
              <div key={i} style={{display:'grid', gridTemplateColumns:'88px 32px 1fr', gap:20, alignItems:'flex-start'}}>
                <div className="serif" style={{fontSize:28, fontWeight:600, color:'var(--ink)', textAlign:'right', letterSpacing:'-0.01em'}}>{year}</div>
                <div style={{position:'relative'}}>
                  <span style={{position:'absolute', top:8, left:8, width:16, height:16, borderRadius:'50%',
                    background: i===events.length-1?'var(--orange)':'var(--ink)', border:'4px solid var(--paper)',
                    boxShadow:'0 0 0 2px '+(i===events.length-1?'var(--orange)':'var(--ink)')}}/>
                </div>
                <div style={{background:'#fff', border:'1px solid var(--line-2)', borderRadius:14, padding:'18px 22px'}}>
                  <div className="serif" style={{fontSize:19, fontWeight:600, letterSpacing:'-0.01em'}}>{title}</div>
                  <div style={{fontSize:14, color:'var(--ink-soft)', marginTop:6, lineHeight:1.6}}>{body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ---------- Values ----------
const Values = () => {
  const items = [
    ['handshake','Genuine licences, always',"We've never sold a cracked or grey-market licence in 16 years. Every key comes direct from Tally Solutions."],
    ['phone','We pick up the phone','No ticket portal between you and a fix. Call, WhatsApp, or walk in — someone responds in minutes.'],
    ['shield','Source code is yours',"Every TDL we write gets handed over on project close. Switch partners later if you want — it's your code."],
    ['ledger','Books over buzzwords','We know the difference between a Talpat and a Trial Balance. We design like accountants, not bloggers.'],
  ];
  return (
    <section className="pad-section" style={{background:'#fff'}}>
      <div className="container">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:48, gap:32, flexWrap:'wrap'}}>
          <div>
            <div className="section-kicker">What we believe</div>
            <h2 className="section-title serif">Four things we<br/>refuse to compromise on.</h2>
          </div>
          <p className="section-lede">
            Plenty of Tally vendors will undercut us on price. None of them will be here in 2030. These four make the difference.
          </p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:18}}>
          {items.map(([ic,h,t],i)=>(
            <div key={i} style={{padding:'30px 32px', background:'var(--paper)', border:'1px solid var(--line-2)', borderRadius:18}}>
              <div style={{display:'flex', alignItems:'center', gap:16}}>
                <IconChip name={ic} tone={i%2===0?'orange':'teal'} size={52}/>
                <div>
                  <div style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)'}}>0{i+1}</div>
                  <div className="serif" style={{fontSize:22, fontWeight:600, marginTop:2, letterSpacing:'-0.01em'}}>{h}</div>
                </div>
              </div>
              <p style={{fontSize:14.5, color:'var(--ink-soft)', marginTop:16, lineHeight:1.65, marginBottom:0}}>{t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Team ----------
const Team = () => {
  const folks = [
    ['Rajesh Sharma','Founder · Implementation', 'RS', 'orange'],
    ['Priyanka Agarwal','Head of Customer Success', 'PA', 'teal'],
    ['Mahesh Joshi','Lead TDL Developer', 'MJ', 'ink'],
    ['Sunita Mehra','GST & Compliance Specialist', 'SM', 'paper'],
  ];
  return (
    <section className="pad-section" style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
      <div className="container">
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 48px'}}>
          <div className="section-kicker">The team</div>
          <h2 className="section-title serif">Real people.<br/>Same office. No outsourcing.</h2>
          <p className="section-lede" style={{margin:'18px auto 0'}}>
            Twelve people in our Jaipur office handle every install, every TDL, and every support ticket. Below are the four most likely to pick up your call.
          </p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:18}}>
          {folks.map(([name,role,initials,tone],i)=>{
            const tones = {
              orange:{bg:'linear-gradient(135deg,#F4A57A,#E1530B)', fg:'#fff'},
              teal:{bg:'linear-gradient(135deg,#5DDDB0,#0F8A6F)', fg:'#fff'},
              ink:{bg:'linear-gradient(135deg,#3A4A60,#0E1B2C)', fg:'#fff'},
              paper:{bg:'linear-gradient(135deg,#E8DFC7,#C8B98A)', fg:'#0E1B2C'},
            };
            const t = tones[tone];
            return (
              <div key={i} style={{background:'#fff', border:'1px solid var(--line-2)', borderRadius:18, padding:24, textAlign:'center'}}>
                <div style={{width:96, height:96, margin:'0 auto', borderRadius:'50%', background:t.bg, color:t.fg,
                  display:'grid', placeItems:'center', fontFamily:"'Fraunces',serif", fontSize:36, fontWeight:600, letterSpacing:'-0.02em',
                  border:'4px solid #fff', boxShadow:'0 12px 24px -12px rgba(14,27,44,.25)'}}>{initials}</div>
                <div className="serif" style={{fontSize:18, fontWeight:600, marginTop:16, letterSpacing:'-0.01em'}}>{name}</div>
                <div style={{fontSize:12.5, color:'var(--ink-soft)', marginTop:4}}>{role}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ---------- Certifications ----------
const Certs = () => (
  <section className="pad-section" style={{background:'#fff'}}>
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.4fr', gap:64, alignItems:'center'}}>
        <div>
          <div className="section-kicker">Recognition</div>
          <h2 className="section-title serif">5-Star Premier<br/>TallyPrime Partner.</h2>
          <p style={{fontSize:15, color:'var(--ink-soft)', marginTop:18, lineHeight:1.65, maxWidth:380}}>
            Tally Solutions ranks partners across nine criteria — sales volume, support quality, training hours, and customer retention being the heaviest. We've held the top tier since 2018.
          </p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14}}>
          {[
            ['5★','Premier Partner','Highest tier · since 2018'],
            ['ISO','9001:2015','Quality management'],
            ['MSME','Registered','Govt. of India · UAM'],
          ].map(([badge,h,t],i)=>(
            <div key={i} style={{padding:'24px 22px', background:'var(--paper)', border:'1px solid var(--line-2)', borderRadius:14}}>
              <div className="serif" style={{fontSize:30, fontWeight:600, color:'var(--orange)', letterSpacing:'-0.02em'}}>{badge}</div>
              <div style={{fontSize:14, fontWeight:600, marginTop:10}}>{h}</div>
              <div style={{fontSize:12, color:'var(--ink-soft)', marginTop:3, lineHeight:1.5}}>{t}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ---------- Visit us ----------
const Visit = () => (
  <section className="pad-section">
    <div className="container">
      <div style={{position:'relative', overflow:'hidden', background:'var(--ink)', borderRadius:24, padding:'56px 56px',
        display:'grid', gridTemplateColumns:'1.1fr 1fr', gap:48, alignItems:'center'}}>
        <div style={{position:'absolute', right:-100, top:-100, width:400, height:400, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(225,83,11,.25), transparent 60%)'}}/>
        <div style={{position:'relative'}}>
          <div className="eyebrow" style={{background:'rgba(255,255,255,.08)', borderColor:'rgba(255,255,255,.12)', color:'#fff'}}>
            <span className="dot" style={{background:'var(--orange)'}}></span>Visit us · Jaipur
          </div>
          <h2 className="serif" style={{fontSize:44, lineHeight:1.05, fontWeight:600, color:'#fff', margin:'20px 0 16px', letterSpacing:'-0.02em'}}>
            Walk in, call, or WhatsApp.
          </h2>
          <p style={{fontSize:16, color:'rgba(255,255,255,.7)', maxWidth:480, lineHeight:1.6, margin:0}}>
            We genuinely prefer in-person meetings. Coffee's on us, and you'll meet whoever ends up handling your account.
          </p>
          <div style={{display:'flex', gap:12, marginTop:28, flexWrap:'wrap'}}>
            <button className="btn btn-primary">Book a visit <Icon name="arrow" size={16} stroke={2.2} className="arrow"/></button>
            <button className="btn" style={{background:'#25D366', color:'#fff', border:'1px solid #1FB055'}}>
              <Icon name="wa" size={14} stroke={2}/> WhatsApp us
            </button>
          </div>
        </div>
        <div style={{position:'relative'}}>
          <div style={{background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.10)', borderRadius:18, padding:'28px 28px'}}>
            <div style={{display:'flex', flexDirection:'column', gap:18}}>
              {[
                ['map','Office','203, Krishna Tower, MI Road,\nJaipur 302001'],
                ['phone','Call us','+91 98290 06111\nMon–Sat · 10:00 – 19:00'],
                ['mail','Email','hello@uniqueinfosystems.in'],
              ].map(([ic,h,t],i)=>(
                <div key={i} style={{display:'flex', gap:14, alignItems:'flex-start',
                  paddingBottom: i<2?16:0, borderBottom: i<2?'1px solid rgba(255,255,255,.08)':'none'}}>
                  <div style={{width:38, height:38, borderRadius:10, background:'rgba(255,255,255,.08)',
                    color:'#fff', display:'grid', placeItems:'center', flexShrink:0}}>
                    <Icon name={ic} size={16} stroke={2}/>
                  </div>
                  <div>
                    <div style={{fontSize:11.5, fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.5)'}}>{h.toUpperCase()}</div>
                    <div style={{fontSize:14, color:'#fff', marginTop:4, lineHeight:1.5, whiteSpace:'pre-line'}}>{t}</div>
                  </div>
                </div>
              ))}
            </div>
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
    <div data-screen-label="01 About">
      <TopNav />
      <Hero />
      <Story />
      <Timeline />
      <Values />
      <Team />
      <Certs />
      <Visit />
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
