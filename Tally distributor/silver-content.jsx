// Silver content — pricing (4 plans, savings), features, gold cross-link, FAQ-CTA

const lifetimePlan = {
  tag:'LIFETIME LICENSE', price:'₹22,500', mrp:null, eff:'Best long-term ROI', badge:'BEST ROI', popular:true,
  sub:'One-time purchase. Renew TSS annually to keep connected features active.',
  feats:[
    'Lifetime license — yours to keep',
    'Includes 1-year TSS',
    'Free expert assistance from local Jaipur team',
    'Zero-cost EMI available',
    'Free installation, activation and migration',
    'Switch from Silver to Gold anytime — pay the difference',
  ],
};

const PlanCard = ({ p }) => (
  <div style={{position:'relative', background: p.popular?'var(--ink)':'#fff', color: p.popular?'#fff':'var(--ink)',
    border: p.popular?'1px solid var(--ink)':'1px solid var(--line)', borderRadius:18, padding:'30px 26px',
    display:'flex', flexDirection:'column',
    boxShadow: p.popular?'0 30px 60px -25px rgba(14,27,44,.4)':'0 1px 0 rgba(14,27,44,.02)', overflow:'hidden'}}>
    {p.badge && <span style={{position:'absolute', top:18, right:18, fontSize:10, fontWeight:700, letterSpacing:'.14em',
      padding:'5px 9px', borderRadius:999,
      background: p.popular?'var(--orange)':'var(--teal-soft)',
      color: p.popular?'#fff':'var(--teal)'}}>{p.badge}</span>}
    <div style={{fontSize:11, fontWeight:700, letterSpacing:'.16em', color: p.popular?'rgba(255,255,255,.5)':'var(--muted)'}}>{p.tag}</div>
    <div style={{display:'flex', alignItems:'baseline', gap:10, marginTop:12}}>
      <div className="serif" style={{fontSize:42, fontWeight:600, lineHeight:1, letterSpacing:'-0.02em'}}>{p.price}</div>
      {p.mrp && <span className="mono" style={{fontSize:14, color: p.popular?'rgba(255,255,255,.4)':'var(--muted)', textDecoration:'line-through'}}>{p.mrp}</span>}
    </div>
    <div style={{fontSize:12, color: p.popular?'rgba(255,255,255,.55)':'var(--muted)', marginTop:6}}>+18% GST</div>
    {p.eff && <div style={{fontSize:13, fontWeight:600, color: p.popular?'#fff':'var(--orange)', marginTop:10}}>{p.eff}</div>}
    <div style={{fontSize:13, color: p.popular?'rgba(255,255,255,.6)':'var(--ink-soft)', marginTop:14, lineHeight:1.5,
      paddingTop:14, borderTop: p.popular?'1px solid rgba(255,255,255,.08)':'1px solid var(--line)'}}>
      {p.sub}
    </div>
    <ul style={{listStyle:'none', padding:0, margin:'18px 0 0', display:'flex', flexDirection:'column', gap:11, flex:1}}>
      {p.feats.map((f,i)=>(
        <li key={i} style={{display:'flex', alignItems:'flex-start', gap:9, fontSize:13.5,
          color: p.popular?'rgba(255,255,255,.85)':'var(--ink)'}}>
          <span style={{width:16, height:16, borderRadius:'50%',
            background: p.popular?'rgba(255,255,255,.10)':'var(--teal-soft)',
            color: p.popular?'#fff':'var(--teal)',
            display:'grid', placeItems:'center', flexShrink:0, marginTop:2}}>
            <Icon name="check" size={9} stroke={2.5}/>
          </span>
          <span>{f}</span>
        </li>
      ))}
    </ul>
    <button className={p.popular?'btn btn-primary':'btn btn-dark'} style={{marginTop:22, width:'100%', justifyContent:'center'}}>
      Buy Now <Icon name="arrow" size={15} stroke={2.2} className="arrow"/>
    </button>
  </div>
);

const Pricing = () => (
  <section style={{background:'#fff', padding:'104px 0', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)'}}>
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.1fr', gap:64, alignItems:'center'}}>
        <div>
          <div className="section-kicker">One plan. One price.</div>
          <h2 className="section-title serif">Own TallyPrime Silver for life.</h2>
          <p className="section-lede" style={{marginTop:20}}>
            One-time purchase, single-PC use, full TallyPrime — no features gated, no recurring rental. Renew TSS annually to keep connected features (GST, banking, e-invoice) active.
          </p>
          <div style={{marginTop:32, display:'flex', flexDirection:'column', gap:14}}>
            {[
              ['handshake','Free installation','Activation, data setup and migration handled by us.'],
              ['shield','Switch to Gold anytime','Outgrew single-user? Upgrade and pay only the difference.'],
              ['receipt','EMI &amp; GST','Zero-cost EMI available. Price excludes 18% GST.'],
            ].map(([ic,h,t],i)=>(
              <div key={i} style={{display:'flex', gap:14, alignItems:'flex-start'}}>
                <IconChip name={ic} tone="paper" size={36}/>
                <div>
                  <div style={{fontSize:14.5, fontWeight:600}} dangerouslySetInnerHTML={{__html:h}}/>
                  <div style={{fontSize:13.5, color:'var(--ink-soft)', marginTop:3, lineHeight:1.55}}>{t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{maxWidth:480, margin:'0 0 0 auto', width:'100%'}}>
          <PlanCard p={lifetimePlan}/>
        </div>
      </div>
    </div>
  </section>
);

const featureGroups = [
  { ic:'sparkle', tone:'orange', title:'Release 7.0 highlights', items:[
    ['SmartFind','Fuzzy search across all loaded companies'],
    ['PrimeBanking Payments','Online payments with real-time status'],
    ['Auto Backup','Configurable, scheduled, automatic'],
  ]},
  { ic:'file', tone:'teal', title:'Connected compliance', items:[
    ['Connected GST','GSTR-1 / 3B filing, 2A / 2B auto-reconciliation'],
    ['e-Invoice & e-Way Bill','Generation inside Tally'],
    ['IMS','Invoice Management with ITC reduction support'],
  ]},
  { ic:'ledger', tone:'paper', title:'Banking & data', items:[
    ['Connected Banking','Axis, SBI, Kotak (ICICI reconciliation only)'],
    ['TallyDrive cloud backup','1 GB free with active TSS'],
    ['1 free TVU pack','For secure virtual access'],
  ]},
  { ic:'user', tone:'ink', title:'Single-user edition', items:[
    ['Single user, single-PC','Concurrent access by one person'],
    ['All TallyPrime features','No capability gating by plan'],
    ['Free expert assistance','From your local Jaipur partner'],
  ]},
];

const Features = () => (
  <section className="pad-section" style={{background:'var(--bg)'}}>
    <div className="container">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:48, gap:32, flexWrap:'wrap'}}>
        <div>
          <div className="section-kicker">What you get with Silver</div>
          <h2 className="section-title serif">Full TallyPrime —<br/>no features held back by plan.</h2>
        </div>
        <p className="section-lede">
          Silver is the same TallyPrime engine as Gold. Capability is identical; the only difference is concurrent users. Upgrade to Gold whenever your team grows.
        </p>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:20}}>
        {featureGroups.map((g,i)=>(
          <div key={i} className="card" style={{padding:26, height:'100%', display:'flex', flexDirection:'column'}}>
            <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between'}}>
              <IconChip name={g.ic} tone={g.tone} size={48}/>
              <span style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)'}}>0{i+1}</span>
            </div>
            <h3 className="serif" style={{fontSize:21, fontWeight:600, margin:'18px 0 0', letterSpacing:'-0.01em'}}>{g.title}</h3>
            <ul style={{listStyle:'none', padding:0, margin:'18px 0 0', display:'flex', flexDirection:'column', gap:11}}>
              {g.items.map((it,j)=>(
                <li key={j} style={{display:'flex', alignItems:'flex-start', gap:10, paddingTop:11, borderTop:'1px solid var(--line)'}}>
                  <span style={{width:16, height:16, borderRadius:'50%', background:'var(--teal-soft)', color:'var(--teal)', display:'grid', placeItems:'center', flexShrink:0, marginTop:2}}>
                    <Icon name="check" size={9} stroke={2.5}/>
                  </span>
                  <div>
                    <div style={{fontSize:13.5, fontWeight:600}}>{it[0]}</div>
                    <div style={{fontSize:12.5, color:'var(--ink-soft)', marginTop:2, lineHeight:1.45}}>{it[1]}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const GoldStrip = () => (
  <section style={{padding:'56px 0', background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
    <div className="container">
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:32, flexWrap:'wrap'}}>
        <div style={{display:'flex', alignItems:'center', gap:18}}>
          <div style={{width:56, height:56, borderRadius:14,
            background:'linear-gradient(135deg, #E1BB4F 0%, #B0832F 100%)',
            color:'#fff', display:'grid', placeItems:'center',
            fontFamily:"'Fraunces',serif", fontSize:24, fontWeight:700,
            boxShadow:'0 10px 24px -10px rgba(176,131,47,.6)'}}>G</div>
          <div>
            <div style={{fontSize:11.5, fontWeight:700, letterSpacing:'.14em', color:'var(--orange)'}}>OUTGROWN SILVER?</div>
            <div className="serif" style={{fontSize:24, fontWeight:600, marginTop:4, letterSpacing:'-0.015em'}}>
              Need TallyPrime on multiple PCs at once? See Gold.
            </div>
            <div style={{fontSize:14, color:'var(--ink-soft)', marginTop:4, maxWidth:560}}>
              Networked, multi-user edition for offices where many people work in Tally simultaneously. Upgrade your Silver license — pay only the difference.
            </div>
          </div>
        </div>
        <a href="#" className="btn btn-dark">
          See TallyPrime Gold <Icon name="arrow" size={15} stroke={2.2} className="arrow"/>
        </a>
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="pad-section">
    <div className="container">
      <div style={{position:'relative', overflow:'hidden', background:'var(--ink)', borderRadius:24, padding:'72px 64px',
        display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:48, alignItems:'center'}}>
        <div style={{position:'absolute', right:-100, top:-100, width:400, height:400, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(225,83,11,.25), transparent 60%)'}}/>
        <div style={{position:'relative'}}>
          <div className="eyebrow" style={{background:'rgba(255,255,255,.08)', borderColor:'rgba(255,255,255,.12)', color:'#fff'}}>
            <span className="dot" style={{background:'var(--orange)'}}></span>Ready to get started?
          </div>
          <h2 className="serif" style={{fontSize:52, lineHeight:1.05, fontWeight:600, color:'#fff', margin:'20px 0 16px', letterSpacing:'-0.02em'}}>
            Talk to us about the right edition for your business.
          </h2>
          <p style={{fontSize:17, color:'rgba(255,255,255,.7)', maxWidth:480, lineHeight:1.6, margin:0}}>
            We've been certified by Tally Solutions Pvt. Ltd. for over a decade. Get the right plan, free installation, and local support — or head straight to Tally.com to buy.
          </p>
          <div style={{display:'flex', gap:12, marginTop:32, flexWrap:'wrap'}}>
            <button className="btn btn-primary">Buy on Tally.com <Icon name="arrow" size={16} stroke={2.2} className="arrow"/></button>
            <button className="btn" style={{background:'rgba(255,255,255,.08)', color:'#fff', border:'1px solid rgba(255,255,255,.15)'}}>
              <Icon name="phone" size={14} stroke={2}/> +91 98290 06111
            </button>
          </div>
        </div>
        <div style={{position:'relative'}}>
          <div style={{background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.10)', borderRadius:18, padding:24}}>
            <div style={{fontSize:11.5, fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.5)'}}>WHY BUY THROUGH US</div>
            <div style={{display:'flex', flexDirection:'column', gap:14, marginTop:16}}>
              {[
                ['5-Star Tally Partner','Certified by Tally Solutions Pvt. Ltd.'],
                ['Free installation','Activation and migration handled by us'],
                ['Local Jaipur support','Same team for SoftTrade and Tally — one number'],
              ].map((r,i)=>(
                <div key={i} style={{display:'flex', gap:12, alignItems:'flex-start'}}>
                  <span style={{width:24, height:24, borderRadius:'50%', background:'var(--orange)', color:'#fff',
                    display:'grid', placeItems:'center', flexShrink:0, fontSize:11, fontWeight:700}}>{i+1}</span>
                  <div>
                    <div style={{fontSize:14.5, fontWeight:600, color:'#fff'}}>{r[0]}</div>
                    <div style={{fontSize:13, color:'rgba(255,255,255,.55)', marginTop:2}}>{r[1]}</div>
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

Object.assign(window, { Pricing, Features, GoldStrip, FinalCTA });
