// Silver hero — license-key visual + partner trust framing

const LicenseCard = () => (
  <div style={{position:'relative', width:'100%', maxWidth:520}}>
    <div style={{
      position:'absolute', right:'-4%', top:'-6%', width:'62%',
      background:'#fff', border:'1px solid var(--line)', borderRadius:14,
      padding:'14px 16px', boxShadow:'0 24px 40px -28px rgba(14,27,44,.20)',
      transform:'rotate(3deg)', zIndex:1,
    }}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10}}>
        <div style={{fontSize:10, fontWeight:700, letterSpacing:'.16em', color:'var(--muted)'}}>SILVER vs GOLD</div>
        <div style={{fontSize:10, fontWeight:700, color:'var(--orange)'}}>↗ upgrade anytime</div>
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1fr auto auto', fontSize:10.5, gap:'5px 8px'}}>
        <span style={{fontWeight:700, color:'var(--muted)', fontSize:9}}>FEATURE</span>
        <span style={{fontWeight:700, color:'var(--muted)', fontSize:9, textAlign:'center'}}>SILVER</span>
        <span style={{fontWeight:700, color:'var(--muted)', fontSize:9, textAlign:'center'}}>GOLD</span>
        {[
          ['Concurrent users', '1', 'Unlimited'],
          ['Networked office', '—', '✓'],
          ['Multi-PC access', '—', '✓'],
          ['All features', '✓', '✓'],
        ].map((r,i)=>(<React.Fragment key={i}>
          <span style={{borderTop:'1px solid var(--paper-grid)', paddingTop:4}}>{r[0]}</span>
          <span className="mono" style={{textAlign:'center', borderTop:'1px solid var(--paper-grid)', paddingTop:4, color:'var(--ink)'}}>{r[1]}</span>
          <span className="mono" style={{textAlign:'center', borderTop:'1px solid var(--paper-grid)', paddingTop:4, color:'var(--teal)'}}>{r[2]}</span>
        </React.Fragment>))}
      </div>
    </div>

    <div style={{
      position:'relative', zIndex:2, width:'88%',
      background:'linear-gradient(155deg, #1B2C42 0%, #0E1B2C 100%)',
      borderRadius:18, padding:'28px 30px', color:'#fff',
      boxShadow:'0 30px 60px -22px rgba(14,27,44,.5)',
      border:'1px solid rgba(255,255,255,.08)', overflow:'hidden',
    }}>
      <div style={{position:'absolute', right:-80, top:-80, width:240, height:240, borderRadius:'50%',
        background:'radial-gradient(circle, rgba(225,83,11,.30), transparent 60%)', pointerEvents:'none'}}/>

      <div style={{position:'relative', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <div style={{display:'flex', alignItems:'center', gap:10}}>
          <div style={{width:36, height:36, borderRadius:9, background:'#fff',
            display:'grid', placeItems:'center', fontFamily:"'Fraunces',serif", fontSize:18, fontWeight:700, color:'var(--ink)', letterSpacing:'-0.02em'}}>T</div>
          <div>
            <div style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.5)'}}>TALLYPRIME · 7.0</div>
            <div style={{fontSize:14, fontWeight:600, marginTop:1}}>Silver License</div>
          </div>
        </div>
        <div style={{display:'inline-flex', alignItems:'center', gap:5, fontSize:10, fontWeight:600,
          padding:'5px 9px', borderRadius:999, background:'rgba(15,138,111,.20)', color:'#5DDDB0',
          border:'1px solid rgba(15,138,111,.3)'}}>
          <span style={{width:6, height:6, borderRadius:'50%', background:'#5DDDB0'}}></span>Activated
        </div>
      </div>

      <div style={{position:'relative', marginTop:24, padding:'14px 16px', background:'rgba(255,255,255,.04)',
        border:'1px dashed rgba(255,255,255,.15)', borderRadius:10}}>
        <div style={{fontSize:10, fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.4)'}}>SERIAL NUMBER</div>
        <div className="mono" style={{fontSize:18, fontWeight:600, marginTop:4, letterSpacing:'.06em'}}>
          777 · 2486 · <span style={{color:'var(--orange)'}}>1029</span>
        </div>
      </div>

      <div style={{position:'relative', display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginTop:18}}>
        {[
          ['Users', '1 concurrent'],
          ['Access', 'Single PC'],
          ['TSS', '12 months'],
          ['Includes', 'Release 7.0'],
        ].map((r,i)=>(
          <div key={i} style={{borderTop:'1px solid rgba(255,255,255,.08)', paddingTop:10}}>
            <div style={{fontSize:10, fontWeight:700, letterSpacing:'.12em', color:'rgba(255,255,255,.4)'}}>{r[0].toUpperCase()}</div>
            <div style={{fontSize:14, fontWeight:600, marginTop:3}}>{r[1]}</div>
          </div>
        ))}
      </div>

      <div style={{position:'relative', marginTop:18, paddingTop:14, borderTop:'1px solid rgba(255,255,255,.08)',
        display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{fontSize:11, color:'rgba(255,255,255,.5)'}}>Sold &amp; serviced by</div>
        <div style={{display:'flex', alignItems:'center', gap:6, fontSize:12, fontWeight:600}}>
          <span style={{width:18, height:18, borderRadius:4, background:'var(--orange)',
            display:'grid', placeItems:'center', fontSize:10, fontWeight:700}}>U</span>
          Unique Info Systems
        </div>
      </div>
    </div>

    <div style={{
      position:'absolute', right:0, bottom:'-10%', width:'56%',
      background:'#fff', border:'1px solid var(--line)', borderRadius:14,
      padding:'16px 18px', boxShadow:'0 24px 40px -20px rgba(14,27,44,.30)', zIndex:3,
    }}>
      <div style={{display:'flex', alignItems:'center', gap:10}}>
        <div style={{width:34, height:34, borderRadius:8, background:'var(--orange-soft)',
          color:'var(--orange)', display:'grid', placeItems:'center'}}>
          <Icon name="sparkle" size={16} stroke={2}/>
        </div>
        <div style={{fontSize:11.5, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)'}}>NEW IN RELEASE 7.0</div>
      </div>
      <div style={{display:'flex', flexDirection:'column', gap:8, marginTop:12}}>
        {['SmartFind — fuzzy search', 'PrimeBanking Payments', 'Auto Backup', 'Connected GST + IMS'].map((t,i)=>(
          <div key={i} style={{display:'flex', alignItems:'center', gap:8, fontSize:12.5}}>
            <span style={{width:14, height:14, borderRadius:'50%', background:'var(--teal-soft)',
              color:'var(--teal)', display:'grid', placeItems:'center'}}>
              <Icon name="check" size={9} stroke={3}/>
            </span>
            <span style={{fontWeight:500}}>{t}</span>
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

    <div className="container" style={{position:'relative', padding:'80px 32px 120px'}}>
      <div style={{display:'grid', gridTemplateColumns:'1.05fr 1fr', gap:80, alignItems:'center'}}>
        <div>
          <div style={{display:'flex', gap:10, alignItems:'center', flexWrap:'wrap'}}>
            <span className="eyebrow"><span className="dot"></span>Tally · TallyPrime Silver</span>
            <span style={{display:'inline-flex', alignItems:'center', gap:6, fontSize:12, fontWeight:600,
              color:'var(--ink-soft)', padding:'4px 10px', border:'1px solid var(--line-2)', borderRadius:999, background:'#fff'}}>
              <Icon name="shield" size={12} stroke={2}/> Certified 5-Star Tally Partner
            </span>
          </div>

          <h1 className="serif" style={{fontSize:'clamp(48px,5.6vw,80px)', lineHeight:0.98, fontWeight:600,
            margin:'24px 0 0', letterSpacing:'-0.025em'}}>
            TallyPrime <em style={{color:'var(--orange)', fontStyle:'italic', fontWeight:500}}>Silver</em>.
            <div style={{fontSize:'0.32em', fontWeight:500, color:'var(--ink-soft)', marginTop:14, fontStyle:'italic', letterSpacing:'-0.01em'}}>
              For businesses that need TallyPrime on a single PC.
            </div>
          </h1>

          <p style={{fontSize:18, lineHeight:1.6, color:'var(--ink-soft)', maxWidth:560, marginTop:24}}>
            The single-user edition of TallyPrime — perfect for proprietors, freelancers, and small offices where one person runs Tally at a time. Ships with <strong style={{color:'var(--ink)'}}>Release 7.0</strong> including SmartFind, Auto Backup, and PrimeBanking Payments.
          </p>

          <div style={{display:'flex', gap:12, marginTop:32, flexWrap:'wrap'}}>
            <button className="btn btn-primary">Buy Now <Icon name="arrow" size={16} stroke={2.2} className="arrow"/></button>
            <button className="btn btn-dark"><Icon name="phone" size={13} stroke={2}/> Talk to us</button>
            <button className="btn btn-ghost"><Icon name="download" size={15} stroke={2}/> Download trial</button>
          </div>

          <div style={{display:'flex', alignItems:'center', gap:24, marginTop:40, paddingTop:24,
            borderTop:'1px dashed var(--line-2)', flexWrap:'wrap'}}>
            <div><div className="serif" style={{fontSize:28, fontWeight:600, lineHeight:1}}>1 user</div>
              <div style={{fontSize:11.5, color:'var(--muted)', marginTop:4, letterSpacing:'.06em', textTransform:'uppercase'}}>Single PC</div></div>
            <div style={{width:1, height:36, background:'var(--line-2)'}}/>
            <div><div className="serif" style={{fontSize:28, fontWeight:600, lineHeight:1}}>Release 7.0</div>
              <div style={{fontSize:11.5, color:'var(--muted)', marginTop:4, letterSpacing:'.06em', textTransform:'uppercase'}}>Latest version</div></div>
            <div style={{width:1, height:36, background:'var(--line-2)'}}/>
            <div><div className="serif" style={{fontSize:28, fontWeight:600, lineHeight:1}}>Lifetime</div>
              <div style={{fontSize:11.5, color:'var(--muted)', marginTop:4, letterSpacing:'.06em', textTransform:'uppercase'}}>One-time purchase</div></div>
          </div>
        </div>

        <div style={{display:'flex', justifyContent:'flex-end'}}><LicenseCard/></div>
      </div>
    </div>
  </section>
);

Object.assign(window, { Hero, LicenseCard });
