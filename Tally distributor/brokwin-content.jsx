// Brokwin content — Workflow, Pricing, Features, Final CTA, cross-link

const featureGroups = [
  {
    icon:'file', tone:'orange', title:'Sauda & Contracts',
    sub:'The contract is the source of truth',
    items:[
      ['Contract Book', 'Sauda register with Contract Slip printing'],
      ['Sauda Confirmation', 'Letters to both buying and selling parties'],
      ['Covering Letter', 'Formal despatch / intimation for every contract'],
      ['Hindi-first UI', 'Standard trade vocabulary — sauda, bilty, arhat'],
    ],
  },
  {
    icon:'coins', tone:'teal', title:'Brokerage Engine',
    sub:'Rate matrix that does the math',
    items:[
      ['Brokerage Bill', 'To paying party with Brokerage Receipt voucher'],
      ['Item / Party / Station', 'Wise brokerage rate matrix applied automatically'],
      ['Free trial', 'SoftTrade motto — "First use our software, buy after"'],
    ],
  },
  {
    icon:'ledger', tone:'paper', title:'Dual-party Ledgers',
    sub:'Mahajani posting on both sides',
    items:[
      ['Dalal Ledger', 'Dual-party Mahajani posting on each sauda'],
      ['Outstanding tracking', 'Party-wise ageing and bilty-cut commission'],
      ['Pete Ugahi', 'Commission collection workflow'],
    ],
  },
  {
    icon:'shield', tone:'ink', title:'GST, e-Way & Compliance',
    sub:'Modern returns on top of Mahajani',
    items:[
      ['e-Way Bill JSON', 'Default ₹50,000 threshold, configurable'],
      ['e-invoice support', 'As per vendor marketing — current rule parity'],
      ['Direct SMS / Email', 'On every transaction'],
    ],
  },
];

const FeatureCard = ({ group, idx }) => (
  <div className="card" style={{padding:28, height:'100%', display:'flex', flexDirection:'column'}}>
    <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:16}}>
      <IconChip name={group.icon} tone={group.tone} size={48}/>
      <span style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)'}}>0{idx+1}</span>
    </div>
    <div style={{marginTop:20}}>
      <h3 className="serif" style={{fontSize:24, fontWeight:600, margin:0, letterSpacing:'-0.015em'}}>{group.title}</h3>
      <div style={{fontSize:13.5, color:'var(--muted)', marginTop:4}}>{group.sub}</div>
    </div>
    <ul style={{listStyle:'none', padding:0, margin:'20px 0 0', display:'flex', flexDirection:'column', gap:12}}>
      {group.items.map((it,i)=>(
        <li key={i} style={{display:'flex', alignItems:'flex-start', gap:10, paddingTop:12, borderTop:'1px solid var(--line)'}}>
          <span style={{width:18, height:18, borderRadius:'50%', background:'var(--teal-soft)', color:'var(--teal)', display:'grid', placeItems:'center', flexShrink:0, marginTop:2}}>
            <Icon name="check" size={11} stroke={2.5}/>
          </span>
          <div>
            <div style={{fontSize:14, fontWeight:600}}>{it[0]}</div>
            <div style={{fontSize:13, color:'var(--ink-soft)', marginTop:2, lineHeight:1.5}}>{it[1]}</div>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

const Features = () => (
  <section className="pad-section" style={{background:'var(--bg)'}}>
    <div className="container">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:48, gap:32, flexWrap:'wrap'}}>
        <div>
          <div className="section-kicker">What you get</div>
          <h2 className="section-title serif">Built for brokers —<br/>not retro-fitted from accounting.</h2>
        </div>
        <p className="section-lede">
          Every entry starts with a sauda. Confirmation letters, brokerage bills, dual-party Mahajani postings and GST returns all flow from that one contract — no double entry, no reconciliation later.
        </p>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:20}}>
        {featureGroups.map((g,i) => <FeatureCard key={i} group={g} idx={i}/>)}
      </div>
    </div>
  </section>
);

const WorkflowDiagram = () => {
  const steps = [
    { ic:'file',      label:'Sauda',          sub:'Contract entered', tone:'orange' },
    { ic:'mail',      label:'Confirmation',   sub:'To both parties',   tone:'paper' },
    { ic:'receipt',   label:'Covering Letter',sub:'Despatch / intimation', tone:'paper' },
    { ic:'coins',     label:'Brokerage Bill', sub:'Auto from matrix',  tone:'teal' },
    { ic:'ledger',    label:'Dalal Khata',    sub:'Dual-party posting', tone:'paper' },
    { ic:'truck',     label:'e-Way + GST',    sub:'JSON · returns',    tone:'ink' },
  ];
  return (
    <section style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)', padding:'88px 0'}}>
      <div className="container">
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 48px'}}>
          <div className="section-kicker">How it flows</div>
          <h2 className="section-title serif">One sauda in.<br/>Every document, ledger and return out.</h2>
        </div>
        <div style={{position:'relative', display:'grid', gridTemplateColumns:`repeat(${steps.length}, 1fr)`, gap:0, alignItems:'stretch'}}>
          <div style={{position:'absolute', left:'8%', right:'8%', top:'34px', height:2,
            background:'repeating-linear-gradient(90deg, var(--line-2) 0 8px, transparent 8px 14px)', zIndex:0}}/>
          {steps.map((s,i)=>(
            <div key={i} style={{display:'flex', flexDirection:'column', alignItems:'center', gap:14, position:'relative', zIndex:1}}>
              <div style={{background:'var(--paper)', padding:'0 8px'}}><IconChip name={s.ic} tone={s.tone} size={68}/></div>
              <div style={{textAlign:'center'}}>
                <div style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)'}}>STEP {i+1}</div>
                <div className="serif" style={{fontSize:20, fontWeight:600, marginTop:4, letterSpacing:'-0.01em'}}>{s.label}</div>
                <div style={{fontSize:13, color:'var(--ink-soft)', marginTop:2}}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{textAlign:'center', marginTop:48, fontSize:14, color:'var(--ink-soft)'}}>
          <span style={{display:'inline-flex', alignItems:'center', gap:8, padding:'8px 16px', borderRadius:999, background:'#fff', border:'1px solid var(--line-2)'}}>
            <Icon name="zap" size={14} stroke={2} style={{color:'var(--orange)'}}/>
            Sauda → confirmation → bill → ledgers → e-Way Bill, with no re-typing
          </span>
        </div>
      </div>
    </section>
  );
};

const planFeatures = {
  single: [
    ['Windows desktop install', true],
    ['Complete sauda-to-settlement workflow', true],
    ['GST-ready with e-Way Bill JSON', true],
    ['Local Jaipur support', true],
    ['Single user, single station', true],
    ['Shared sauda book and dalal ledger', false],
    ['Station and party-wise access control', false],
    ['On-site installation and training', false],
  ],
  multi: [
    ['Windows desktop install', true],
    ['Complete sauda-to-settlement workflow', true],
    ['GST-ready with e-Way Bill JSON', true],
    ['Local Jaipur support', true],
    ['Unlimited LAN users at one location', true],
    ['Shared sauda book and dalal ledger', true],
    ['Station and party-wise access control', true],
    ['On-site installation and training', true],
  ],
};

const PlanCard = ({ tag, name, blurb, features, highlight, badge }) => (
  <div style={{position:'relative', background: highlight?'var(--ink)':'#fff', color: highlight?'#fff':'var(--ink)',
    border: highlight?'1px solid var(--ink)':'1px solid var(--line)', borderRadius:20, padding:'36px 32px',
    display:'flex', flexDirection:'column', boxShadow: highlight?'0 30px 60px -25px rgba(14,27,44,.4)':'0 1px 0 rgba(14,27,44,.02)', overflow:'hidden'}}>
    {highlight && <div className="paper-grid" style={{position:'absolute', inset:0, opacity:.04, pointerEvents:'none',
      backgroundImage:'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)',
      backgroundSize:'40px 40px'}}/>}
    {badge && <span style={{position:'absolute', top:20, right:20, fontSize:10.5, fontWeight:700, letterSpacing:'.14em',
      padding:'5px 10px', borderRadius:999, background:'var(--orange)', color:'#fff'}}>{badge}</span>}
    <div style={{position:'relative'}}>
      <div style={{fontSize:11, fontWeight:700, letterSpacing:'.16em', color: highlight?'rgba(255,255,255,.5)':'var(--muted)'}}>{tag}</div>
      <div className="serif" style={{fontSize:34, fontWeight:600, marginTop:10, letterSpacing:'-0.015em'}}>{name}</div>
      <div style={{fontSize:14, color: highlight?'rgba(255,255,255,.65)':'var(--ink-soft)', marginTop:6, lineHeight:1.5}}>{blurb}</div>
      <div style={{marginTop:22, paddingBottom:22, borderBottom: highlight?'1px solid rgba(255,255,255,.10)':'1px solid var(--line)'}}>
        <div style={{display:'flex', alignItems:'baseline', gap:8}}>
          <span className="serif" style={{fontSize:42, fontWeight:600, lineHeight:1, letterSpacing:'-0.02em'}}>Contact</span>
          <span style={{fontSize:14, color: highlight?'rgba(255,255,255,.55)':'var(--muted)'}}>for pricing</span>
        </div>
        <div style={{fontSize:12.5, color: highlight?'rgba(255,255,255,.5)':'var(--muted)', marginTop:8, display:'flex', alignItems:'center', gap:6}}>
          <Icon name="phone" size={11} stroke={2}/> Quote in under 2 hours
        </div>
      </div>
      <ul style={{listStyle:'none', padding:0, margin:'24px 0 0', display:'flex', flexDirection:'column', gap:12}}>
        {features.map(([t,on],i)=>(
          <li key={i} style={{display:'flex', alignItems:'flex-start', gap:10, fontSize:14,
            color: on?(highlight?'#fff':'var(--ink)'):(highlight?'rgba(255,255,255,.35)':'var(--muted)'),
            textDecoration: on?'none':'line-through', textDecorationThickness:'1px'}}>
            <span style={{width:18, height:18, borderRadius:'50%',
              background: on?(highlight?'rgba(255,255,255,.10)':'var(--teal-soft)'):(highlight?'rgba(255,255,255,.05)':'var(--paper)'),
              color: on?(highlight?'#fff':'var(--teal)'):(highlight?'rgba(255,255,255,.3)':'var(--muted)'),
              display:'grid', placeItems:'center', flexShrink:0, marginTop:1}}>
              <Icon name={on?'check':'lock'} size={10} stroke={2.5}/>
            </span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <button className={highlight?'btn btn-primary':'btn btn-dark'} style={{marginTop:28, width:'100%', justifyContent:'center'}}>
        Get a Quote <Icon name="arrow" size={15} stroke={2.2} className="arrow"/>
      </button>
    </div>
  </div>
);

const Pricing = () => (
  <section style={{background:'#fff', padding:'104px 0', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)'}}>
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:64, alignItems:'flex-start'}}>
        <div style={{position:'sticky', top:100}}>
          <div className="section-kicker">Editions</div>
          <h2 className="section-title serif">Two editions —<br/>same engine, different reach.</h2>
          <p className="section-lede" style={{marginTop:20}}>
            Brokwin is for pure brokers only. If you also trade on own account or hold stock,
            <a href="SoftTrade-Mandi.html" style={{color:'var(--orange)', fontWeight:600}}> SoftTrade-Mandi</a> is the right product — same accounting engine, different transaction primitives.
          </p>
          <div style={{marginTop:32, display:'flex', flexDirection:'column', gap:14}}>
            {[
              ['handshake','Free installation','Data setup and user training. AMC available separately for updates and priority support.'],
              ['shield','Free trial first','Per SoftTrade\'s motto — "First use our software, buy after". No risk to try.'],
              ['user','No commission salesmen','We quote what fits — no upsell pressure.'],
            ].map(([ic,h,t],i)=>(
              <div key={i} style={{display:'flex', gap:14, alignItems:'flex-start'}}>
                <IconChip name={ic} tone="paper" size={36}/>
                <div>
                  <div style={{fontSize:14.5, fontWeight:600}}>{h}</div>
                  <div style={{fontSize:13.5, color:'var(--ink-soft)', marginTop:3, lineHeight:1.55}}>{t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
          <PlanCard tag="SINGLE USER" name="Brokwin Solo"
            blurb="One workstation. For independent commission agents and small brokerage firms."
            features={planFeatures.single} />
          <PlanCard tag="MULTI USER · LAN" name="Brokwin Plus"
            blurb="Unlimited LAN users at one location, station-wise access — for growing brokerage houses."
            features={planFeatures.multi} highlight badge="MOST POPULAR" />
        </div>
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
        <div className="paper-grid" style={{position:'absolute', inset:0, opacity:.04,
          backgroundImage:'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)',
          backgroundSize:'48px 48px'}}/>
        <div style={{position:'relative'}}>
          <div className="eyebrow" style={{background:'rgba(255,255,255,.08)', borderColor:'rgba(255,255,255,.12)', color:'#fff'}}>
            <span className="dot" style={{background:'var(--orange)'}}></span>Free trial · no commitment
          </div>
          <h2 className="serif" style={{fontSize:52, lineHeight:1.05, fontWeight:600, color:'#fff', margin:'20px 0 16px', letterSpacing:'-0.02em'}}>
            Want to see Brokwin running on your data?
          </h2>
          <p style={{fontSize:17, color:'rgba(255,255,255,.7)', maxWidth:480, lineHeight:1.6, margin:0}}>
            We'll set up a demo with your own sauda scenarios, party and station masters, and brokerage rates — so you can judge fit before you commit.
          </p>
          <div style={{display:'flex', gap:12, marginTop:32, flexWrap:'wrap'}}>
            <button className="btn btn-primary">Book a demo <Icon name="arrow" size={16} stroke={2.2} className="arrow"/></button>
            <button className="btn" style={{background:'rgba(255,255,255,.08)', color:'#fff', border:'1px solid rgba(255,255,255,.15)'}}>
              <Icon name="phone" size={14} stroke={2}/> +91 98290 06111
            </button>
          </div>
        </div>
        <div style={{position:'relative'}}>
          <div style={{background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.10)', borderRadius:18, padding:24}}>
            <div style={{fontSize:11.5, fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.5)'}}>WHAT TO EXPECT</div>
            <div style={{display:'flex', flexDirection:'column', gap:14, marginTop:16}}>
              {[
                ['30-min screen-share','On your data, in Hindi or English'],
                ['Free trial after','Use it on real saudas before you decide'],
                ['Local follow-up','Jaipur team available for on-site visit'],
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

const CrossLink = () => (
  <section style={{padding:'48px 0', background:'var(--paper)', borderTop:'1px solid var(--line-2)'}}>
    <div className="container">
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:32, flexWrap:'wrap'}}>
        <div style={{display:'flex', alignItems:'center', gap:18}}>
          <IconChip name="boxes" tone="orange" size={56}/>
          <div>
            <div style={{fontSize:11.5, fontWeight:700, letterSpacing:'.14em', color:'var(--orange)'}}>SISTER PRODUCT</div>
            <div className="serif" style={{fontSize:24, fontWeight:600, marginTop:4, letterSpacing:'-0.015em'}}>
              Trade on own account too? You want SoftTrade-Mandi.
            </div>
            <div style={{fontSize:14, color:'var(--ink-soft)', marginTop:4, maxWidth:560}}>
              Same Mahajani engine — adds Chittha, multi-godown stock, mill production and Aaita workflows.
            </div>
          </div>
        </div>
        <a href="SoftTrade-Mandi.html" className="btn btn-dark">
          See SoftTrade-Mandi <Icon name="arrow" size={15} stroke={2.2} className="arrow"/>
        </a>
      </div>
    </div>
  </section>
);

Object.assign(window, { Features, WorkflowDiagram, Pricing, FinalCTA, CrossLink });
