const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "orange",
  "showMarquee": true,
  "showWorkflow": true,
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
    <div data-screen-label="01 SoftTrade-Brokwin">
      <TopNav />
      <Hero showMarquee={t.showMarquee} />
      {t.showWorkflow && <WorkflowDiagram />}
      <Pricing />
      <Features />
      <CrossLink />
      <FinalCTA />
      <Footer />

      <TweaksPanel>
        <TweakSection title="Brand" />
        <TweakRadio label="Accent" value={t.accent} onChange={(v)=>setTweak('accent', v)} options={Object.keys(accentMap)} />
        <TweakSection title="Layout" />
        <TweakToggle label="Workflow diagram" value={t.showWorkflow} onChange={(v)=>setTweak('showWorkflow', v)}/>
        <TweakToggle label="Marquee strip" value={t.showMarquee} onChange={(v)=>setTweak('showMarquee', v)}/>
        <TweakToggle label="Warm background" value={t.warmBg} onChange={(v)=>setTweak('warmBg', v)}/>
      </TweaksPanel>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
