import { problems, steps, gains, showcase, LITE_URL, type Item } from './content'
import './App.css'

function Card({ item }: { item: Item }) {
  return (
    <article className="card">
      <div className="cardTop">
        <h3>{item.name}</h3>
      </div>
      <p className="summary">{item.note}</p>
    </article>
  )
}

export default function App() {
  return (
    <main className="page">
      <header className="hero">
        <h1>量潮营销云</h1>
        <p>隐性经验显性化、显性经验系统化——把老王的脑子，变成公司的系统。</p>
      </header>

      <section aria-labelledby="why">
        <div className="trackHead">
          <h2 id="why">为什么需要</h2>
          <p>三个事实，每个公司都占至少一条。</p>
        </div>
        <div className="grid">
          {problems.map((item) => (
            <Card key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="how">
        <div className="trackHead">
          <h2 id="how">怎么做</h2>
          <p>两步是一条线：先逼出来，再连起来。</p>
        </div>
        <div className="grid">
          {steps.map((item) => (
            <Card key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="gain">
        <div className="trackHead">
          <h2 id="gain">得到什么</h2>
          <p>公司怕的不是没发帖，是老王请假就不知道怎么获客。</p>
        </div>
        <div className="grid">
          {gains.map((item) => (
            <Card key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="showcase">
        <div className="trackHead">
          <h2 id="showcase">先看实物</h2>
        </div>
        <div className="grid">
          <article className="card">
            <div className="cardTop">
              <h3>{showcase.name}</h3>
            </div>
            <p className="summary">{showcase.note}</p>
            <a className="go" href={LITE_URL}>
              看业务档案 →
            </a>
          </article>
        </div>
      </section>

      <footer className="hero">
        <p className="summary">量潮 · qtcloud</p>
      </footer>
    </main>
  )
}
