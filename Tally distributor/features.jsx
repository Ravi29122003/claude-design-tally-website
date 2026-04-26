// Features section + Workflow diagram + CTA

const featureGroups = [
  {
    id: 'mahajani',
    icon: 'ledger',
    tone: 'orange',
    title: 'Mahajani Books',
    sub: 'The traditional ledger system, digitised',
    items: [
      ['Chittha', 'Daily transaction register in traditional mandi format'],
      ['Vyapar Khata', 'Trader / customer ledger with outstanding'],
      ['Bank & Rokad Khata', 'Double-sided cash register'],
      ['Talpat', 'Daily T-format summary'],
      ['Labh-Hani Khata', 'Profit and loss account'],
      ['Kachi-Pakki Aaita', 'Distinction with Hindi bill printing'],
    ],
  },
  {
    id: 'stock',
    icon: 'boxes',
    tone: 'teal',
    title: 'Stock & Production',
    sub: 'Built for grain, mills and cold-storage',
    items: [
      ['Lot ka Maal', 'Maal Mulyankan — mandi lot tracking and valuation'],
      ['Multi-godown stock', 'Transfer register, cold-storage stock tracking'],
      ['Production module', 'For flour, dal, oil and rice mills'],
      ['Aaita & Vikray Parchi', 'Arrival register and sale slips'],
    ],
  },
  {
    id: 'broker',
    icon: 'handshake',
    tone: 'paper',
    title: 'Dalali & Outstanding',
    sub: 'Commission, ageing, interest',
    items: [
      ['Dalal Khata, Dalali & Pete Ugahi', 'Broker commission workflow'],
      ['Interest calculation', 'On delayed receipts and payments'],
      ['Outstanding bilty (LR)', 'Reports and party-wise ageing'],
    ],
  },
  {
    id: 'tax',
    icon: 'file',
    tone: 'ink',
    title: 'GST, e-Way & Compliance',
    sub: 'Modern returns on top of Mahajani',
    items: [
      ['GSTR-1 Excel template', 'GSTR-3B generation, RCM handling'],
      ['e-Way Bill JSON upload', 'e-invoice support, e-TDS returns'],
      ['Direct SMS / Email', 'On every transaction'],
    ],
  },
];

const FeatureCard = ({ group }) => (
  <div className="card" style={{padding:28, height:'100%', display:'flex', flexDirection:'column'}}>
    <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:16}}>
      <IconChip name={group.icon} tone={group.tone} size={48}/>
      <span style={{
        fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)',
      }}>0{featureGroups.indexOf(group)+1}</span>
    </div>
    <div style={{marginTop:20}}>
      <h3 className="serif" style={{fontSize:24, fontWeight:600, margin:0, letterSpacing:'-0.015em'}}>
        {group.title}
      </h3>
      <div style={{fontSize:13.5, color:'var(--muted)', marginTop:4}}>{group.sub}</div>
    </div>
    <ul style={{listStyle:'none', padding:0, margin:'20px 0 0', display:'flex', flexDirection:'column', gap:12}}>
      {group.items.map((it,i)=>(
        <li key={i} style={{display:'flex', alignItems:'flex-start', gap:10, paddingTop:12, borderTop:'1px solid var(--line)'}}>
          <span style={{
            width:18, height:18, borderRadius:'50%',
            background:'var(--teal-soft)', color:'var(--teal)',
            display:'grid', placeItems:'center', flexShrink:0, marginTop:2,
          }}>
            <Icon name="check" size={11} stroke={2.5}/>
          </span>
          <div>
            <div style={{fontSize:14, fontWeight:600, color:'var(--ink)'}}>{it[0]}</div>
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
          <h2 className="section-title serif">Sixteen modules, four ways<br/>your mandi already thinks.</h2>
        </div>
        <p className="section-lede">
          We didn't bolt Mahajani onto a generic accounting tool. SoftTrade-Mandi is built around the way grain, kirana, oil-mill and commission traders actually keep books — and then layers GST and e-Way Bill on top.
        </p>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:20}}>
        {featureGroups.map(g => <FeatureCard key={g.id} group={g}/>)}
      </div>
    </div>
  </section>
);

const WorkflowDiagram = () => {
  const steps = [
    { ic:'receipt', label:'Aaita Parchi', sub:'Arrival slip', tone:'paper' },
    { ic:'ledger',  label:'Chittha',      sub:'Daily register', tone:'orange' },
    { ic:'calc',    label:'Talpat',       sub:'T-summary', tone:'paper' },
    { ic:'coins',   label:'Dalali',       sub:'Commission', tone:'paper' },
    { ic:'file',    label:'GSTR-1 / 3B',  sub:'Auto-generated', tone:'teal' },
    { ic:'truck',   label:'e-Way Bill',   sub:'JSON ready', tone:'ink' },
  ];
  return (
    <section style={{background:'var(--paper)', borderTop:'1px solid var(--line-2)', borderBottom:'1px solid var(--line-2)', padding:'88px 0'}}>
      <div className="container">
        <div style={{textAlign:'center', maxWidth:680, margin:'0 auto 48px'}}>
          <div className="section-kicker">How it flows</div>
          <h2 className="section-title serif">From <em>aaita parchi</em> to e-Way Bill —<br/>one entry, one trail.</h2>
        </div>

        <div style={{
          position:'relative',
          display:'grid', gridTemplateColumns:`repeat(${steps.length}, 1fr)`,
          gap:0, alignItems:'stretch',
        }}>
          {/* connecting line */}
          <div style={{
            position:'absolute', left:'8%', right:'8%', top:'34px',
            height:2, background:'repeating-linear-gradient(90deg, var(--line-2) 0 8px, transparent 8px 14px)',
            zIndex:0,
          }}/>
          {steps.map((s,i)=>(
            <div key={i} style={{display:'flex', flexDirection:'column', alignItems:'center', gap:14, position:'relative', zIndex:1}}>
              <div style={{background:'var(--paper)', padding:'0 8px'}}>
                <IconChip name={s.ic} tone={s.tone} size={68}/>
              </div>
              <div style={{textAlign:'center'}}>
                <div style={{fontSize:11, fontWeight:700, letterSpacing:'.14em', color:'var(--muted)'}}>STEP {i+1}</div>
                <div className="serif" style={{fontSize:20, fontWeight:600, marginTop:4, letterSpacing:'-0.01em'}}>{s.label}</div>
                <div style={{fontSize:13, color:'var(--ink-soft)', marginTop:2}}>{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{textAlign:'center', marginTop:48, fontSize:14, color:'var(--ink-soft)'}}>
          <span style={{
            display:'inline-flex', alignItems:'center', gap:8,
            padding:'8px 16px', borderRadius:999,
            background:'#fff', border:'1px solid var(--line-2)',
          }}>
            <Icon name="zap" size={14} stroke={2} style={{color:'var(--orange)'}}/>
            One Chittha entry posts to Talpat, Khatas, GSTR and e-Way Bill simultaneously
          </span>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="pad-section">
    <div className="container">
      <div style={{
        position:'relative', overflow:'hidden',
        background:'var(--ink)',
        borderRadius:24,
        padding:'72px 64px',
        display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:48, alignItems:'center',
      }}>
        {/* decorative */}
        <div style={{
          position:'absolute', right:-100, top:-100,
          width:400, height:400, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(225,83,11,.25), transparent 60%)',
        }}/>
        <div className="paper-grid" style={{
          position:'absolute', inset:0, opacity:.04,
          backgroundImage:'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize:'48px 48px',
        }}/>

        <div style={{position:'relative'}}>
          <div className="eyebrow" style={{background:'rgba(255,255,255,.08)', borderColor:'rgba(255,255,255,.12)', color:'#fff'}}>
            <span className="dot" style={{background:'var(--orange)'}}></span>
            Free walkthrough
          </div>
          <h2 className="serif" style={{fontSize:52, lineHeight:1.05, fontWeight:600, color:'#fff', margin:'20px 0 16px', letterSpacing:'-0.02em'}}>
            Ready to see SoftTrade-Mandi in action?
          </h2>
          <p style={{fontSize:17, color:'rgba(255,255,255,.7)', maxWidth:480, lineHeight:1.6, margin:0}}>
            Book a 30-minute demo with us. We'll walk you through the Mahajani modules on your own data and answer every question — no hard selling.
          </p>
          <div style={{display:'flex', gap:12, marginTop:32, flexWrap:'wrap'}}>
            <button className="btn btn-primary">
              Book a demo <Icon name="arrow" size={16} stroke={2.2} className="arrow"/>
            </button>
            <button className="btn" style={{background:'rgba(255,255,255,.08)', color:'#fff', border:'1px solid rgba(255,255,255,.15)'}}>
              <Icon name="phone" size={14} stroke={2}/> +91 98290 06111
            </button>
          </div>
        </div>

        {/* right card */}
        <div style={{position:'relative'}}>
          <div style={{
            background:'rgba(255,255,255,.06)', border:'1px solid rgba(255,255,255,.10)',
            borderRadius:18, padding:24,
          }}>
            <div style={{fontSize:11.5, fontWeight:700, letterSpacing:'.14em', color:'rgba(255,255,255,.5)'}}>WHAT TO EXPECT</div>
            <div style={{display:'flex', flexDirection:'column', gap:14, marginTop:16}}>
              {[
                ['30-min screen-share', 'On your data, in Hindi or English'],
                ['No commitment', 'Quote shared after — your call'],
                ['Local follow-up', 'Jaipur team available for on-site visit'],
              ].map((r,i)=>(
                <div key={i} style={{display:'flex', gap:12, alignItems:'flex-start'}}>
                  <span style={{
                    width:24, height:24, borderRadius:'50%',
                    background:'var(--orange)', color:'#fff',
                    display:'grid', placeItems:'center', flexShrink:0,
                    fontSize:11, fontWeight:700,
                  }}>{i+1}</span>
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

Object.assign(window, { Features, WorkflowDiagram, FinalCTA });
