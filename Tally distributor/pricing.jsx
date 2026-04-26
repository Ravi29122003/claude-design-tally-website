// Pricing section — differentiated tiers

const planFeatures = {
  single: [
    ['Windows desktop install', true],
    ['All Mahajani modules included', true],
    ['GST, e-invoice, e-Way Bill ready', true],
    ['Local Jaipur support from Unique Info Systems', true],
    ['Single user, single location', true],
    ['Branch / godown data sync', false],
    ['Role-based access control', false],
    ['On-site installation and training', false],
  ],
  multi: [
    ['Windows desktop install', true],
    ['All Mahajani modules included', true],
    ['GST, e-invoice, e-Way Bill ready', true],
    ['Local Jaipur support from Unique Info Systems', true],
    ['Unlimited LAN users at one location', true],
    ['Branch / godown data sync', true],
    ['Role-based access control', true],
    ['On-site installation and training', true],
  ],
};

const PlanCard = ({ tag, name, blurb, features, highlight, badge, ctaLabel = 'Get a Quote' }) => (
  <div style={{
    position:'relative',
    background: highlight ? 'var(--ink)' : '#fff',
    color: highlight ? '#fff' : 'var(--ink)',
    border: highlight ? '1px solid var(--ink)' : '1px solid var(--line)',
    borderRadius:20,
    padding:'36px 32px',
    display:'flex', flexDirection:'column',
    boxShadow: highlight ? '0 30px 60px -25px rgba(14,27,44,.4)' : '0 1px 0 rgba(14,27,44,.02)',
    overflow:'hidden',
  }}>
    {highlight && (
      <div className="paper-grid" style={{
        position:'absolute', inset:0, opacity:.04, pointerEvents:'none',
        backgroundImage:'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
        backgroundSize:'40px 40px',
      }}/>
    )}
    {badge && (
      <span style={{
        position:'absolute', top:20, right:20,
        fontSize:10.5, fontWeight:700, letterSpacing:'.14em',
        padding:'5px 10px', borderRadius:999,
        background:'var(--orange)', color:'#fff',
      }}>{badge}</span>
    )}

    <div style={{position:'relative'}}>
      <div style={{fontSize:11, fontWeight:700, letterSpacing:'.16em', color: highlight ? 'rgba(255,255,255,.5)' : 'var(--muted)'}}>{tag}</div>
      <div className="serif" style={{fontSize:34, fontWeight:600, marginTop:10, letterSpacing:'-0.015em'}}>{name}</div>
      <div style={{fontSize:14, color: highlight ? 'rgba(255,255,255,.65)' : 'var(--ink-soft)', marginTop:6, lineHeight:1.5}}>{blurb}</div>

      {/* Price block */}
      <div style={{marginTop:22, paddingBottom:22, borderBottom: highlight ? '1px solid rgba(255,255,255,.10)' : '1px solid var(--line)'}}>
        <div style={{display:'flex', alignItems:'baseline', gap:8}}>
          <span className="serif" style={{fontSize:42, fontWeight:600, lineHeight:1, letterSpacing:'-0.02em'}}>Contact</span>
          <span style={{fontSize:14, color: highlight ? 'rgba(255,255,255,.55)' : 'var(--muted)'}}>for pricing</span>
        </div>
        <div style={{fontSize:12.5, color: highlight ? 'rgba(255,255,255,.5)' : 'var(--muted)', marginTop:8, display:'flex', alignItems:'center', gap:6}}>
          <Icon name="phone" size={11} stroke={2}/> Quote in under 2 hours
        </div>
      </div>

      {/* Features */}
      <ul style={{listStyle:'none', padding:0, margin:'24px 0 0', display:'flex', flexDirection:'column', gap:12}}>
        {features.map(([t, on], i)=>(
          <li key={i} style={{display:'flex', alignItems:'flex-start', gap:10, fontSize:14, color: on ? (highlight ? '#fff' : 'var(--ink)') : (highlight ? 'rgba(255,255,255,.35)' : 'var(--muted)'), textDecoration: on ? 'none' : 'line-through', textDecorationThickness:'1px'}}>
            <span style={{
              width:18, height:18, borderRadius:'50%',
              background: on ? (highlight ? 'rgba(255,255,255,.10)' : 'var(--teal-soft)') : (highlight ? 'rgba(255,255,255,.05)' : 'var(--paper)'),
              color: on ? (highlight ? '#fff' : 'var(--teal)') : (highlight ? 'rgba(255,255,255,.3)' : 'var(--muted)'),
              display:'grid', placeItems:'center', flexShrink:0, marginTop:1,
            }}>
              <Icon name={on ? 'check' : 'lock'} size={10} stroke={2.5}/>
            </span>
            <span>{t}</span>
          </li>
        ))}
      </ul>

      <button className={highlight ? 'btn btn-primary' : 'btn btn-dark'} style={{marginTop:28, width:'100%', justifyContent:'center'}}>
        {ctaLabel} <Icon name="arrow" size={15} stroke={2.2} className="arrow"/>
      </button>
    </div>
  </div>
);

const Pricing = () => (
  <section style={{background:'#fff', padding:'104px 0', borderTop:'1px solid var(--line)', borderBottom:'1px solid var(--line)'}}>
    <div className="container">
      <div style={{display:'grid', gridTemplateColumns:'1fr 1.3fr', gap:64, alignItems:'flex-start'}}>
        {/* LEFT — copy + footnotes */}
        <div style={{position:'sticky', top:100}}>
          <div className="section-kicker">Editions</div>
          <h2 className="section-title serif">
            Two editions —<br/>same modules, different reach.
          </h2>
          <p className="section-lede" style={{marginTop:20}}>
            Final pricing depends on number of users, modules, and annual support plan. Contact us for a tailored quote — usually back to you within 2 working hours.
          </p>

          <div style={{marginTop:32, display:'flex', flexDirection:'column', gap:14}}>
            {[
              [['handshake'], 'Free installation', 'Data setup and user training included in Jaipur. Outside Jaipur handled remotely or by visit as agreed.'],
              [['shield'], 'Annual maintenance', 'AMC available separately to cover updates, compliance changes and priority support.'],
              [['user'], 'Honest first', 'No commission salesmen. We quote what fits — no upsell pressure.'],
            ].map(([icons, h, t], i)=>(
              <div key={i} style={{display:'flex', gap:14, alignItems:'flex-start'}}>
                <IconChip name={icons[0]} tone="paper" size={36}/>
                <div>
                  <div style={{fontSize:14.5, fontWeight:600}}>{h}</div>
                  <div style={{fontSize:13.5, color:'var(--ink-soft)', marginTop:3, lineHeight:1.55}}>{t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — plan cards */}
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
          <PlanCard
            tag="SINGLE USER"
            name="Mandi Solo"
            blurb="One workstation. Perfect for small mandi shops, kirana stores and single-godown traders."
            features={planFeatures.single}
          />
          <PlanCard
            tag="MULTI USER · LAN"
            name="Mandi Plus"
            blurb="Unlimited LAN users at one location, branch sync, role-based access — for growing trades and mills."
            features={planFeatures.multi}
            highlight
            badge="MOST POPULAR"
          />
        </div>
      </div>
    </div>
  </section>
);

Object.assign(window, { Pricing });
