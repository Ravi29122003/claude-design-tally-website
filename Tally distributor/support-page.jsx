// Tally Support Services — AMC page

// ---------- Hero visual: Support ticket + AMC plan card ----------
const TicketVisual = () => (
  <div style={{position:'relative', width:'100%', maxWidth:540}}>
    {/* Behind: response-time SLA card */}
    <div style={{
      position:'absolute', left:'-4%', top:'-4%', width:'52%',
      background:'#fff', border:'1px solid var(--line)', borderRadius:14,
      padding:'14px 16px', boxShadow:'0 24px 40px -28px rgba(14,27,44,.20)',
      transform:'rotate(-3deg)', zIndex:1,
    }}>
      <div style={{fontSize:10, fontWeight:700, letterSpacing:'.16em', color:'var(--muted)'}}>RESPONSE SLA</div>
      <div style={{display:'flex', alignItems:'baseline', gap:6, marginTop:8}}>
        <div className="serif" style={{fontSize:34, fontWeight:600, lineHeight:1, color:'var(--teal)'}}>15</div>
        <div style={{fontSize:13, color:'var(--ink-soft)'}}>min avg.</div>
      </div>
      <div style={{fontSize:11.5, color:'var(--ink-soft)', marginTop:6, lineHeight:1.5}}>
        Phone or remote pickup, business hours. On-site by next working day.
      </div>
    </div>

    {/* Main: Support ticket */}
    <div style={{
      position:'relative', zIndex:2, width:'94%', marginLeft:'auto',
      background:'#fff', borderRadius:16, overflow:'hidden',
      boxShadow:'0 30px 60px -22px rgba(14,27,44,.30)',
      border:'1px solid var(--line)',
    }}>
      <div style={{padding:'14px 20px', borderBottom:'1px solid var(--line)',
        display:'flex', justifyContent:'space-between', alignItems:'center', background:'var(--paper)'}}>
        <div style={{display:'flex', alignItems:'center', gap:10}}>
          <span style={{width:28, height:28, borderRadius:8, background:'var(--ink)', color:'#fff',
            display:'grid', placeItems:'center', fontSize:11, fontWeight:700}} className="mono">U</span>
          <div>
            <div className="mono" style={{fontSize:11, fontWeight:600, color:'var(--ink-soft)'}}>TICKET #UI-48217</div>
            <div style={{fontSize:11, color:'var(--muted)', marginTop:1}}>Plus AMC · Bhilwara</div>
          </div>
        </div>
        <span style={{fontSize:10.5, fontWeight:700, color:'var(--teal)', background:'var(--teal-soft)', padding:'4px 10px', borderRadius:999, letterSpacing:'.06em'}}>● RESOLVED</span>
      </div>

      <div style={{padding:'22px 22px 4px'}}>
        <div className="serif" style={{fontSize:20, fontWeight:600, letterSpacing:'-0.01em'}}>
          GSTR-1 export mismatch — HSN totals
        </div>
        <div style={{fontSize:13, color:'var(--ink-soft)', marginTop:6, lineHeight:1.55}}>
          Two HSN slabs not summing on Q3 export. Resolved via remote session, data rectified, future-prevention rule added.
        </div>
      </div>

      {/* Timeline */}
      <div style={{padding:'18px 22px 22px'}}>
        {[
          ['10:42','Call received','Phone support · Priyam'],
          ['10:54','Remote session','AnyDesk · diagnosed in 8 min'],
          ['11:21','Resolved','Data rectified, GSTR re-exported'],
          ['11:30','Follow-up','Confirmation email + AMC log'],
        ].map(([time,event,detail],i,arr)=>(
          <div key={i} style={{display:'grid', gridTemplateColumns:'52px 18px 1fr', gap:12, alignItems:'flex-start',
            paddingBottom: i===arr.length-1?0:14}}>
            <div className="mono" style={{fontSize:11.5, fontWeight:600, color:'var(--ink-soft)', paddingTop:1}}>{time}</div>
            <div style={{position:'relative', height:'100%'}}>
              <span style={{position:'absolute', top:4, left:4, width:10, height:10, borderRadius:'50%',
                background: i===arr.length-1?'var(--teal)':'var(--orange)',
                boxShadow: '0 0 0 3px '+(i===arr.length-1?'var(--teal-soft)':'var(--orange-soft)')}}/>
              {i!==arr.length-1 && <span style={{position:'absolute', top:18, left:8, bottom:-14, width:2, background:'var(--line-2)'}}/>}
            </div>
            <div>
              <div style={{fontSize:13.5, fontWeight:600}}>{event}</div>
              <div style={{fontSize:12, color:'var(--ink-soft)', marginTop:2}}>{detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Floating: AMC log entry */}
    <div style={{
      position:'absolute', right:'-2%', bottom:'-10%', width:'48%', zIndex:3,
      background:'var(--ink)', color:'#fff', borderRadius:14,
      padding:'14px 16px', boxShadow:'0 24px 40px -20px rgba(14,27,44,.40)',
    }}>
      <div style={{fontSize:10, fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.5)'}}>AMC LOG · Q3 2026</div>
      <div style={{display:'flex', alignItems:'baseline', gap:6, marginTop:8}}>
        <div className="serif" style={{fontSize:30, fontWeight:600, lineHeight:1}}>14</div>
        <div style={{fontSize:12.5, color:'rgba(255,255,255,.65)'}}>tickets · 14 closed</div>
      </div>
      <div style={{marginTop:10, paddingTop:10, borderTop:'1px solid rgba(255,255,255,.08)',
        display:'flex', justifyContent:'space-between', fontSize:11}}>
        <span style={{color:'rgba(255,255,255,.55)'}}>On-site visits used</span>
        <span style={{fontWeight:700}}>3 / 18</span>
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

    <div className="container" style={{position:'relative', padding:'72px 32px 110px'}}>
      {/* Breadcrumb */}
      <div style={{fontSize:12.5, color:'var(--ink-soft)', marginBottom:24, display:'flex', alignItems:'center', gap:8}}>
        <a href="#" style={{color:'var(--ink-soft)', textDecoration:'none'}}>Home</a>
        <span style={{color:'var(--muted)'}}>›</span>
        <a href="#" style={{color:'var(--ink-soft)', textDecoration:'none'}}>Services</a>
        <span style={{color:'var(--muted)'}}>›</span>
        <span style={{color:'var(--ink)', fontWeight:600}}>Tally Support Services</span>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.05fr 1fr', gap:60, alignItems:'center'}}>
        <div>
          <div style={{display:'flex', gap:10, alignItems:'center', flexWrap:'wrap'}}>
            <span className="eyebrow"><span className="dot"></span>Services · AMC & Support</span>
            <span style={{display:'inline-flex', alignItems:'center', gap:6, fontSize:12, fontWeight:600,
              color:'var(--ink-soft)', padding:'4px 10px', border:'1px solid var(--line-2)', borderRadius:999, background:'#fff'}}>
              <Icon name="shield" size={12} stroke={2}/> 5-Star Tally Partner · 20+ years
            </span>
          </div>

          <h1 className="serif" style={{fontSize:'clamp(46px,5.4vw,76px)', lineHeight:0.98, fontWeight:600,
            margin:'24px 0 0', letterSpacing:'-0.025em'}}>
            Tally <em style={{color:'var(--orange)', fontStyle:'italic', fontWeight:500}}>Support</em>.
            <div style={{fontSize:'0.32em', fontWeight:500, color:'var(--ink-soft)', marginTop:14, fontStyle:'italic', letterSpacing:'-0.01em'}}>
              AMC plans with priority response, on-site visits, and someone who picks up the phone.
            </div>
          </h1>

          {/* Quick decision helper */}
          <div style={{marginTop:28, padding:'18px 20px', background:'#fff', border:'1px solid var(--line)', borderRadius:14,
            boxShadow:'0 10px 24px -16px rgba(14,27,44,.15)', display:'flex', alignItems:'center', gap:18, flexWrap:'wrap'}}>
            <div style={{flex:'1 1 280px'}}>
              <div style={{fontSize:11.5, fontWeight:700, letterSpacing:'.14em', color:'var(--orange)', marginBottom:4}}>10-MIN PLAN PICKER</div>
              <div style={{fontSize:14, color:'var(--ink-soft)', lineHeight:1.5}}>
                Tell us users, branches, and workflow — we'll recommend the right plan in ten minutes.
              </div>
            </div>
            <button className="btn" style={{background:'#25D366', color:'#fff', border:'1px solid #1FB055'}}>
              <Icon name="wa" size={14} stroke={2}/> WhatsApp us
            </button>
          </div>

          <div style={{display:'flex', gap:12, marginTop:24, flexWrap:'wrap'}}>
            <button className="btn btn-primary">Request a Quote <Icon name="arrow" size={16} stroke={2.2} className="arrow"/></button>
            <button className="btn btn-dark"><Icon name="phone" size={13} stroke={2}/> +91 98290 06111</button>
          </div>

          {/* Top feature strip */}
          <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginTop:36}}>
            {[
              ['grid','AMC Plans','Basic → Premium'],
              ['sync','Remote','Instant assistance'],
              ['truck','On-site','Hands-on visits'],
              ['zap','Fast','Minimal disruption'],
            ].map(([ic,h,t],i)=>(
              <div key={i} style={{padding:'12px 14px', background:'#fff', border:'1px solid var(--line-2)', borderRadius:12}}>
                <Icon name={ic} size={16} stroke={2} style={{color:'var(--orange)'}}/>
                <div style={{fontSize:13, fontWeight:600, marginTop:8}}>{h}</div>
                <div style={{fontSize:11.5, color:'var(--ink-soft)', marginTop:1}}>{t}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{display:'flex', justifyContent:'center'}}><TicketVisual/></div>
      </div>
    </div>
  </section>
);

// ---------- AMC Pricing Table ----------
const AMCPricing = () => {
  const allInclude = ['Phone & Remote Support','License Support','Data Rectification','Accounting Support','GST Support','Remote Access Support'];
  const tiers = [
    { name:'Starter', sub:'Remote AMC', price:'12,000', tagline:'Small businesses · phone + remote only',
      bullets:['Phone & remote support','License & GST support','— No on-site visits','— No training','— No E-Invoice / E-Way Bill setup'],
    },
    { name:'Basic', sub:'AMC', price:'22,000', tagline:'On-site + compliance',
      bullets:['Everything in Starter','4 hrs training','Up to 8 on-site visits','E-Invoice & E-Way Bill setup','Quarterly compliance check'],
    },
    { name:'Plus', sub:'AMC', price:'32,000', popular:true, tagline:'Growing businesses',
      bullets:['Everything in Basic','8 hrs training','Up to 18 on-site visits','Sync & .NET remote','Priority phone queue'],
    },
    { name:'Premium', sub:'AMC', price:'48,000', tagline:'Enterprise · priority',
      bullets:['Everything in Plus','16 hrs training','Unlimited on-site visits','Dedicated account manager','Quarterly business review'],
    },
  ];
  return (
    <section className="pad-section" style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
      <div className="container">
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 40px'}}>
          <div className="section-kicker">AMC Plans</div>
          <h2 className="section-title serif">Four tiers.<br/>Pick by your team size.</h2>
          <p className="section-lede" style={{margin:'18px auto 0'}}>
            Annual maintenance contracts that include licence support, data rectification, GST help, and on-site visits where the plan covers it. Prices below are GST-extra.
          </p>
        </div>

        {/* All plans include */}
        <div style={{margin:'0 auto 36px', maxWidth:980, padding:'18px 24px', background:'#fff',
          border:'1px solid var(--line-2)', borderRadius:14, display:'flex', alignItems:'center',
          gap:24, flexWrap:'wrap', justifyContent:'center'}}>
          <span style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)', flexShrink:0}}>ALL PLANS INCLUDE</span>
          {allInclude.map((f,i)=>(
            <span key={i} style={{display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:'var(--ink-soft)'}}>
              <Icon name="check" size={11} stroke={2.5} style={{color:'var(--teal)'}}/>
              {f}
            </span>
          ))}
        </div>

        {/* Pricing grid */}
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:18}}>
          {tiers.map((tier,i)=>{
            const popular = tier.popular;
            return (
              <div key={i} style={{position:'relative', background: popular?'var(--ink)':'#fff', color: popular?'#fff':'var(--ink)',
                border: popular?'1px solid var(--ink)':'1px solid var(--line-2)', borderRadius:18, padding:'30px 26px',
                boxShadow: popular?'0 24px 50px -20px rgba(14,27,44,.45)':'0 1px 0 rgba(14,27,44,.02)',
                transform: popular?'translateY(-8px)':'none'}}>
                {popular && (
                  <div style={{position:'absolute', top:-12, left:'50%', transform:'translateX(-50%)',
                    fontSize:10.5, fontWeight:700, letterSpacing:'.14em',
                    background:'var(--orange)', color:'#fff', padding:'5px 12px', borderRadius:999}}>
                    MOST POPULAR
                  </div>
                )}
                <div style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color: popular?'rgba(255,255,255,.55)':'var(--muted)'}}>
                  {tier.sub.toUpperCase()}
                </div>
                <div className="serif" style={{fontSize:28, fontWeight:600, marginTop:6, letterSpacing:'-0.01em'}}>
                  {tier.name}
                </div>
                <div style={{fontSize:12.5, color: popular?'rgba(255,255,255,.6)':'var(--ink-soft)', marginTop:4}}>
                  {tier.tagline}
                </div>
                <div style={{display:'flex', alignItems:'baseline', gap:4, marginTop:18, paddingTop:18, borderTop:'1px '+(popular?'solid rgba(255,255,255,.10)':'dashed var(--line-2)')}}>
                  <span style={{fontSize:14, fontWeight:600}}>₹</span>
                  <span className="serif" style={{fontSize:36, fontWeight:600, lineHeight:1, letterSpacing:'-0.02em'}}>{tier.price}</span>
                  <span style={{fontSize:12, color: popular?'rgba(255,255,255,.55)':'var(--muted)'}}>/ year</span>
                </div>
                <ul style={{listStyle:'none', padding:0, margin:'20px 0 0', display:'flex', flexDirection:'column', gap:8}}>
                  {tier.bullets.map((b,j)=>{
                    const dim = b.startsWith('—');
                    return (
                      <li key={j} style={{display:'flex', alignItems:'flex-start', gap:8, fontSize:13,
                        color: dim ? (popular?'rgba(255,255,255,.4)':'var(--muted)') : (popular?'rgba(255,255,255,.85)':'var(--ink-soft)')}}>
                        {dim ? (
                          <span style={{width:14, height:14, marginTop:2, flexShrink:0,
                            display:'grid', placeItems:'center', color:'inherit'}}>—</span>
                        ) : (
                          <span style={{width:14, height:14, borderRadius:'50%',
                            background: popular?'rgba(255,255,255,.12)':'var(--teal-soft)',
                            color: popular?'#fff':'var(--teal)',
                            display:'grid', placeItems:'center', flexShrink:0, marginTop:2}}>
                            <Icon name="check" size={8} stroke={2.6}/>
                          </span>
                        )}
                        <span>{dim ? b.replace(/^—\s*/,'') : b}</span>
                      </li>
                    );
                  })}
                </ul>
                <button className="btn" style={{marginTop:24, width:'100%', justifyContent:'center',
                  background: popular?'var(--orange)':'var(--ink)', color:'#fff',
                  border: popular?'1px solid var(--orange)':'1px solid var(--ink)'}}>
                  Choose {tier.name} <Icon name="arrow" size={14} stroke={2.2} className="arrow"/>
                </button>
              </div>
            );
          })}
        </div>

        {/* Below table CTA */}
        <div style={{textAlign:'center', marginTop:32, fontSize:14.5, color:'var(--ink-soft)'}}>
          Not sure which plan is right? <a href="tel:+919829006111" style={{color:'var(--orange)', fontWeight:600, textDecoration:'none'}}>Call +91 98290 06111</a> for a personalised recommendation.
        </div>
      </div>
    </section>
  );
};

// ---------- With You, For Every Entry ----------
const WithYou = () => (
  <section className="pad-section" style={{background:'#fff'}}>
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:64, alignItems:'center'}}>
        <div>
          <div className="section-kicker">Why our AMC</div>
          <h2 className="section-title serif">With you, for<br/>every entry.</h2>
        </div>
        <div>
          <p style={{fontSize:17, lineHeight:1.7, color:'var(--ink-soft)', margin:0}}>
            Twenty years as a <strong style={{color:'var(--ink)'}}>5-Star Certified Premier Tally Partner</strong> means we've seen every kind of mid-month panic — a corrupted .tsf, a missed TSS renewal, a GSTR that won't tally. Our AMC is built to prevent the panic in the first place: scheduled health-checks, remote troubleshooting in minutes, and on-site visits where they're earned.
          </p>
          <p style={{fontSize:17, lineHeight:1.7, color:'var(--ink-soft)', marginTop:18}}>
            Keep your <strong style={{color:'var(--ink)'}}>TSS subscription renewed</strong> — it's what unlocks remote access, e-invoicing, and the latest compliance updates. Need a quick number-cruncher? Try our <a href="#" style={{color:'var(--orange)', fontWeight:600, textDecoration:'none'}}>free GST calculator</a>.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// ---------- How it works ----------
const HowItWorks = () => {
  const steps = [
    ['01','Contact','Call, email, or WhatsApp with your Tally issue.'],
    ['02','Diagnose','Experts diagnose remotely or on-site within SLA.'],
    ['03','Resolve','Fix with minimal downtime — books stay open.'],
    ['04','Follow-up','Confirm smooth running. Logged in your AMC ledger.'],
  ];
  return (
    <section className="pad-section" style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
      <div className="container">
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 56px'}}>
          <div className="section-kicker">How it works</div>
          <h2 className="section-title serif">From phone call<br/>to resolved — in four steps.</h2>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:20, position:'relative'}}>
          <div style={{position:'absolute', top:36, left:'10%', right:'10%', height:2,
            background:'repeating-linear-gradient(90deg, var(--line-2) 0 8px, transparent 8px 14px)', zIndex:0}}/>
          {steps.map(([n,h,t],i)=>(
            <div key={i} style={{textAlign:'center', position:'relative', zIndex:1}}>
              <div style={{margin:'0 auto', width:72, height:72, borderRadius:'50%',
                background: i===steps.length-1?'var(--orange)':'var(--ink)', color:'#fff',
                display:'grid', placeItems:'center', fontFamily:"'Fraunces',serif", fontSize:24, fontWeight:600,
                border:'4px solid var(--paper)', boxShadow:'0 12px 24px -10px rgba(14,27,44,.3)'}}>{n}</div>
              <div className="serif" style={{fontSize:21, fontWeight:600, marginTop:18, letterSpacing:'-0.01em'}}>{h}</div>
              <div style={{fontSize:13.5, color:'var(--ink-soft)', marginTop:6, lineHeight:1.55, maxWidth:240, margin:'8px auto 0'}}>{t}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Benefits grid (9) ----------
const Benefits = () => {
  const items = [
    ['download','Re-installation','Fresh setup on a new machine, with all licences re-activated.'],
    ['sync','Remote support','Instant AnyDesk sessions during business hours.'],
    ['grid','Re-configuration','Re-do company masters, voucher classes, and print configs.'],
    ['shield','Backup & restore','Scheduled backups; restore from any prior point.'],
    ['zap','Emergency rescue','When Tally won\'t open at month-end — we triage first.'],
    ['lock','User permissions','Set up roles, security levels, and access controls.'],
    ['file','Custom modules','Configure TDL add-ons we\'ve built or others have.'],
    ['bell','Round-the-year','Year-long coverage, not pay-per-call surprises.'],
    ['msg','Product news','Updates, tips, and version transitions delivered to you.'],
  ];
  return (
    <section className="pad-section" style={{background:'#fff'}}>
      <div className="container">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:48, gap:32, flexWrap:'wrap'}}>
          <div>
            <div className="section-kicker">Benefits</div>
            <h2 className="section-title serif">Nine ways the AMC<br/>pays for itself.</h2>
          </div>
          <p className="section-lede">
            Each AMC tier covers the work below. Plus and Premium add training hours and on-site visits.
          </p>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:18}}>
          {items.map(([ic,h,t],i)=>(
            <div key={i} style={{padding:24, background:'var(--paper)', border:'1px solid var(--line-2)', borderRadius:14}}>
              <div style={{display:'flex', alignItems:'center', gap:14}}>
                <IconChip name={ic} tone={i%3===0?'orange':i%3===1?'teal':'paper'} size={42}/>
                <div className="serif" style={{fontSize:18, fontWeight:600, letterSpacing:'-0.01em'}}>{h}</div>
              </div>
              <div style={{fontSize:13.5, color:'var(--ink-soft)', marginTop:12, lineHeight:1.55}}>{t}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Salient features (3 longer blocks) ----------
const SalientFeatures = () => {
  const blocks = [
    { kicker:'01 / RELIABILITY', ic:'shield', h:'Round-the-year personalised support',
      t:'Comprehensive year-round coverage with low TAT and predictable AMC charges. No per-call billing, no surprise invoices at quarter-end. Your team gets the same dedicated engineer across tickets so context carries over.'},
    { kicker:'02 / KNOWLEDGE', ic:'bell', h:'Product update news',
      t:'Customers are notified the moment new product updates ship — TallyPrime releases, GSTN portal changes, e-invoice threshold revisions. We handle transitions like Tally.ERP 9 → TallyPrime end-to-end, including data migration and staff re-training.'},
    { kicker:'03 / GROWTH', ic:'chart', h:'Business process streamlining',
      t:'Beyond bug-fixing — we help you evaluate internal and external processes against what Tally can automate. Most clients save 6–10 staff-hours a week within the first quarter, just by re-aligning voucher entry and report cycles.'},
  ];
  return (
    <section className="pad-section" style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
      <div className="container">
        <div style={{display:'flex', flexDirection:'column', gap:18}}>
          {blocks.map((b,i)=>(
            <div key={i} style={{display:'grid', gridTemplateColumns:'80px 1fr 2fr', gap:32, alignItems:'center',
              background:'#fff', border:'1px solid var(--line-2)', borderRadius:18, padding:'32px 36px'}}>
              <IconChip name={b.ic} tone={i===0?'orange':i===1?'teal':'ink'} size={64}/>
              <div>
                <div style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--orange)'}}>{b.kicker}</div>
                <div className="serif" style={{fontSize:24, fontWeight:600, marginTop:8, letterSpacing:'-0.01em', lineHeight:1.2}}>{b.h}</div>
              </div>
              <div style={{fontSize:14.5, color:'var(--ink-soft)', lineHeight:1.65}}>{b.t}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- FAQ accordion ----------
const FAQItem = ({q, a, open, onToggle}) => (
  <div style={{borderBottom:'1px solid var(--line-2)', padding:'22px 4px'}}>
    <button onClick={onToggle} style={{
      width:'100%', background:'none', border:'none', padding:0, cursor:'pointer',
      display:'flex', alignItems:'center', justifyContent:'space-between', gap:24, textAlign:'left',
    }}>
      <span className="serif" style={{fontSize:19, fontWeight:600, letterSpacing:'-0.01em', color:'var(--ink)'}}>{q}</span>
      <span style={{width:32, height:32, borderRadius:'50%', background:open?'var(--orange)':'var(--paper)',
        color:open?'#fff':'var(--ink)', display:'grid', placeItems:'center', flexShrink:0,
        border:'1px solid '+(open?'var(--orange)':'var(--line-2)'),
        transform:open?'rotate(180deg)':'rotate(0deg)', transition:'all .2s'}}>
        <Icon name="chevron" size={14} stroke={2.4}/>
      </span>
    </button>
    {open && (
      <div style={{marginTop:14, fontSize:14.5, color:'var(--ink-soft)', lineHeight:1.65, maxWidth:760}}>{a}</div>
    )}
  </div>
);

const FAQ = () => {
  const [open, setOpen] = React.useState(0);
  const items = [
    ['What is AMC in TallyPrime?','An Annual Maintenance Contract — a year-long support agreement that bundles phone, remote, and (depending on tier) on-site assistance for installation, troubleshooting, data rectification, and compliance work, at a predictable annual fee.'],
    ['What are Tally AMC charges?','Our plans start at ₹12,000/yr for remote-only Starter and go up to ₹48,000/yr for Premium with unlimited on-site visits. The Plus plan at ₹32,000/yr is most popular for businesses with 5–25 users. All prices are GST-extra.'],
    ['What is the advantage of taking Tally AMC services?','Predictable cost instead of per-call surprises, priority response within minutes, free training hours for staff, scheduled compliance health-checks, and direct access to a 5-Star Tally Partner team that has handled every Tally version since 9.'],
    ['What are the benefits of Tally AMC?','Re-installation, re-configuration, data backup/restore, emergency rescue, user-permission setup, custom-module configuration, round-the-year assistance, and proactive product-update notifications — all covered. See the nine-benefits grid above for the full list.'],
  ];
  return (
    <section className="pad-section" style={{background:'#fff'}}>
      <div className="container" style={{maxWidth:980}}>
        <div style={{textAlign:'center', marginBottom:40}}>
          <div className="section-kicker">FAQ</div>
          <h2 className="section-title serif">Honest answers<br/>to common questions.</h2>
        </div>
        <div>
          {items.map(([q,a],i)=>(
            <FAQItem key={i} q={q} a={a} open={open===i} onToggle={()=>setOpen(open===i?-1:i)}/>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Related services ----------
const Related = () => {
  const cards = [
    ['sync','TSS Renewal','Keep remote access, e-invoicing, and updates active.','tally-tss'],
    ['users','Corporate Training','Group training for finance and accounts teams.','training'],
    ['file','Tally Customisation','Custom vouchers, reports, and modules built in TDL.','Tally-Customisation.html'],
  ];
  return (
    <section className="pad-section" style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)'}}>
      <div className="container">
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 40px'}}>
          <div className="section-kicker">Related services</div>
          <h2 className="section-title serif">Pairs well with —</h2>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:18}}>
          {cards.map(([ic,h,t,href],i)=>(
            <a key={i} href={href} style={{textDecoration:'none', color:'inherit'}}>
              <div className="card" style={{padding:28, height:'100%', cursor:'pointer'}}>
                <IconChip name={ic} tone={i===0?'orange':i===1?'teal':'paper'} size={48}/>
                <h3 className="serif" style={{fontSize:21, fontWeight:600, margin:'18px 0 0', letterSpacing:'-0.01em'}}>{h}</h3>
                <p style={{fontSize:13.5, color:'var(--ink-soft)', marginTop:8, lineHeight:1.55}}>{t}</p>
                <div style={{marginTop:16, fontSize:13, fontWeight:600, color:'var(--orange)', display:'inline-flex', alignItems:'center', gap:6}}>
                  Learn more <Icon name="arrow" size={13} stroke={2.2}/>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- Final CTA + Quick decision FAQs ----------
const FinalCTA = () => {
  const quick = [
    ['Single user, concurrent, or server?','Single-user is fine up to ~3 staff. Concurrent (Gold) for 4–10. Server when you need 24×7 uptime or branches.'],
    ['TSS renewal vs AMC support?','Renew TSS first — without it, e-invoicing and remote access stop. AMC bundles support on top of an active TSS.'],
    ['Do you handle setup and migration?','Yes. Fresh installs, ERP 9 → Prime migrations, and multi-machine sync setup are all included in Basic+ plans.'],
  ];
  return (
    <section className="pad-section">
      <div className="container">
        <div style={{position:'relative', overflow:'hidden', background:'var(--ink)', borderRadius:24, padding:'64px 56px',
          display:'grid', gridTemplateColumns:'1.3fr 1fr', gap:48, alignItems:'center'}}>
          <div style={{position:'absolute', right:-100, top:-100, width:400, height:400, borderRadius:'50%',
            background:'radial-gradient(circle, rgba(225,83,11,.25), transparent 60%)'}}/>
          <div style={{position:'relative'}}>
            <div className="eyebrow" style={{background:'rgba(255,255,255,.08)', borderColor:'rgba(255,255,255,.12)', color:'#fff'}}>
              <span className="dot" style={{background:'var(--orange)'}}></span>Free 10-minute plan picker
            </div>
            <h2 className="serif" style={{fontSize:48, lineHeight:1.05, fontWeight:600, color:'#fff', margin:'20px 0 16px', letterSpacing:'-0.02em'}}>
              Ready to get started?
            </h2>
            <p style={{fontSize:17, color:'rgba(255,255,255,.7)', maxWidth:480, lineHeight:1.6, margin:0}}>
              Share your team size and workflow — we'll recommend Starter, Basic, Plus, or Premium and send a fixed quote.
            </p>
            <div style={{display:'flex', gap:12, marginTop:32, flexWrap:'wrap'}}>
              <button className="btn btn-primary">Request a Quote <Icon name="arrow" size={16} stroke={2.2} className="arrow"/></button>
              <button className="btn" style={{background:'rgba(255,255,255,.08)', color:'#fff', border:'1px solid rgba(255,255,255,.15)'}}>
                <Icon name="phone" size={14} stroke={2}/> +91 98290 06111
              </button>
            </div>
          </div>
          <div style={{position:'relative'}}>
            <div style={{background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.10)', borderRadius:18, padding:24}}>
              <div style={{fontSize:11.5, fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.5)'}}>QUICK DECISION FAQs</div>
              <div style={{display:'flex', flexDirection:'column', gap:14, marginTop:16}}>
                {quick.map(([q,a],i)=>(
                  <div key={i} style={{paddingBottom:14, borderBottom: i<quick.length-1?'1px solid rgba(255,255,255,.08)':'none'}}>
                    <div style={{fontSize:13.5, fontWeight:600, color:'#fff'}}>{q}</div>
                    <div style={{fontSize:12.5, color:'rgba(255,255,255,.6)', marginTop:4, lineHeight:1.55}}>{a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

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
    <div data-screen-label="01 Tally Support Services">
      <TopNav />
      <Hero />
      <AMCPricing />
      <WithYou />
      <HowItWorks />
      <Benefits />
      <SalientFeatures />
      <FAQ />
      <Related />
      <FinalCTA />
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
