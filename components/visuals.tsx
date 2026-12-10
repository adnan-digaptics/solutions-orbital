import type { VisualKind } from '@/lib/content';

/* Original, code-drawn product illustrations (no stock imagery, no licensing).
   Every figure is illustrative, uses placeholder numbers and carries no client data. */

function Chrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="vz">
      <div className="vz-bar">
        <i />
        <i />
        <i />
        <span>{title}</span>
      </div>
      <div className="vz-body">{children}</div>
    </div>
  );
}

const bars = [38, 56, 44, 72, 60, 88, 76];

function Dashboard() {
  return (
    <Chrome title="operations / overview">
      <div className="vz-kpis">
        {['Orders', 'Leads', 'Revenue'].map((k, i) => (
          <div key={k} className="vz-kpi">
            <span>{k}</span>
            <b>{['1,284', '342', 'PKR 4.8M'][i]}</b>
            <em>{['+12%', '+8%', '+15%'][i]}</em>
          </div>
        ))}
      </div>
      <div className="vz-chart">
        {bars.map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="vz-rows">
        <p><i /> <b>Lahore branch</b> <em>On target</em></p>
        <p><i /> <b>Karachi branch</b> <em>Review</em></p>
        <p><i /> <b>Islamabad branch</b> <em>On target</em></p>
      </div>
    </Chrome>
  );
}

function Mobile() {
  return (
    <div className="vz-phones">
      {[0, 1].map((n) => (
        <div key={n} className={`vz-phone ${n ? 'two' : ''}`}>
          <div className="vz-notch" />
          <div className="vz-screen">
            <b>{n ? 'Order tracking' : 'Welcome back'}</b>
            <div className="vz-card-lg" />
            {[0, 1, 2].map((r) => (
              <p key={r}>
                <i />
                <span />
              </p>
            ))}
            <div className="vz-btn" />
          </div>
        </div>
      ))}
    </div>
  );
}

function Architecture() {
  return (
    <Chrome title="system / architecture">
      <svg viewBox="0 0 360 220" role="img" aria-label="System architecture diagram">
        <g stroke="rgba(255, 194, 71,.45)" strokeWidth="1.2" fill="none">
          <path d="M60 50 H150 M60 110 H150 M60 170 H150 M210 110 H300 M180 70 V90 M180 130 V150" strokeDasharray="4 4" />
        </g>
        {[
          [20, 30, 'Web'],
          [20, 90, 'Mobile'],
          [20, 150, 'Partners'],
          [150, 90, 'API'],
          [150, 20, 'Auth'],
          [150, 150, 'Queue'],
          [270, 90, 'DB'],
        ].map(([x, y, t]) => (
          <g key={String(t)}>
            <rect x={x as number} y={y as number} width="64" height="40" rx="6" fill="#1a1610" stroke="#f26a1b" strokeOpacity=".7" />
            <text x={(x as number) + 32} y={(y as number) + 25} textAnchor="middle" fontSize="11" fill="#f6f0e4">{t}</text>
          </g>
        ))}
      </svg>
    </Chrome>
  );
}

function Chat() {
  return (
    <Chrome title="assistant / conversation">
      <div className="vz-chat">
        <p className="them">Do you cover cash on delivery for outstation orders?</p>
        <p className="us">Yes, COD is available for most cities. Delivery usually takes 3 to 5 working days. <em>Source: Shipping policy</em></p>
        <p className="them">Can I change my address?</p>
        <p className="us">I will connect you with the team to confirm that. <em>Handing over to a person</em></p>
      </div>
    </Chrome>
  );
}

function Workflow() {
  return (
    <Chrome title="workflow / lead routing">
      <svg viewBox="0 0 360 200" role="img" aria-label="Workflow diagram">
        <g stroke="rgba(255, 194, 71,.5)" strokeWidth="1.4" fill="none">
          <path d="M84 100 H120 M200 100 C225 100 225 50 250 50 M200 100 C225 100 225 150 250 150" />
        </g>
        {[
          [20, 80, 64, 'Form'],
          [120, 80, 80, 'Qualify'],
          [250, 30, 90, 'CRM'],
          [250, 130, 90, 'WhatsApp'],
        ].map(([x, y, w, t]) => (
          <g key={String(t)}>
            <rect x={x as number} y={y as number} width={w as number} height="40" rx="8" fill="#1a1610" stroke="#ffb400" strokeOpacity=".8" />
            <text x={(x as number) + (w as number) / 2} y={(y as number) + 25} textAnchor="middle" fontSize="11" fill="#f6f0e4">{t}</text>
          </g>
        ))}
        <circle cx="160" cy="100" r="3" fill="#ffc247" />
      </svg>
    </Chrome>
  );
}

function Commerce() {
  return (
    <Chrome title="store / catalogue">
      <div className="vz-shop">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}>
            <span style={{ opacity: 0.45 + i * 0.12 }} />
            <b />
            <em />
          </div>
        ))}
      </div>
      <div className="vz-cart"><span>Cart · 3 items</span><b>Checkout</b></div>
    </Chrome>
  );
}

function Code() {
  return (
    <Chrome title="app / orders.ts">
      <pre className="vz-code">
        <span className="c">{'// validate, store, notify'}</span>
        {'\n'}
        <span className="k">export async function</span> createOrder(input) {'{'}
        {'\n  '}
        <span className="k">const</span> order = <span className="k">await</span> db.orders.create(input);
        {'\n  '}
        <span className="k">await</span> notify(order.customerId);
        {'\n  '}
        <span className="k">return</span> order;
        {'\n'}
        {'}'}
      </pre>
    </Chrome>
  );
}

function Cloud() {
  return (
    <Chrome title="infrastructure / status">
      <div className="vz-stack">
        {['Load balancer', 'App containers · 3', 'Database · primary + replica', 'Backups · daily'].map((t, i) => (
          <p key={t}><i style={{ opacity: 1 - i * 0.15 }} />{t}<em>Healthy</em></p>
        ))}
      </div>
    </Chrome>
  );
}

function Design() {
  return (
    <Chrome title="design / components">
      <div className="vz-design">
        <div className="sw">
          {['#f26a1b', '#ffb400', '#ffc247', '#0e0c0a'].map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </div>
        <div className="vz-ui">
          <span className="a" />
          <span className="b" />
          <span className="c" />
        </div>
        <div className="vz-ui2"><b /><b /><b /></div>
      </div>
    </Chrome>
  );
}

function Support() {
  return (
    <Chrome title="support / health">
      <div className="vz-stack">
        {['Uptime · 99.9% target', 'Security patches · up to date', 'Open tickets · 2', 'Next review · Monday'].map((t, i) => (
          <p key={t}><i style={{ opacity: 1 - i * 0.12 }} />{t}</p>
        ))}
      </div>
    </Chrome>
  );
}

export function Visual({ kind }: { kind: VisualKind | string }) {
  switch (kind) {
    case 'mobile':
      return <Mobile />;
    case 'architecture':
      return <Architecture />;
    case 'chat':
      return <Chat />;
    case 'workflow':
      return <Workflow />;
    case 'commerce':
      return <Commerce />;
    case 'code':
      return <Code />;
    case 'cloud':
      return <Cloud />;
    case 'design':
      return <Design />;
    case 'support':
      return <Support />;
    default:
      return <Dashboard />;
  }
}
