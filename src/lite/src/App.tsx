import { personas, type Persona } from './data/persona'
import { cases, inventoryNote, type CaseItem } from './data/content'
import { channels, entries, signals, type Channel, type Entry } from './data/channel'
import { activities, type Activity } from './data/activity'
import './App.css'

function Badge({ status }: { status: CaseItem['status'] | Activity['status'] }) {
  const tone = status === '在发' || status === '进行中' ? 'online' : 'wip'
  return <span className={`badge ${tone}`}>{status}</span>
}

function PersonaCard({ item }: { item: Persona }) {
  return (
    <article className="card">
      <div className="cardTop">
        <h3>{item.name}</h3>
      </div>
      <p className="summary">{item.note}</p>
    </article>
  )
}

function CaseCard({ item }: { item: CaseItem }) {
  return (
    <article className="card">
      <div className="cardTop">
        <h3>{item.name}</h3>
        <Badge status={item.status} />
      </div>
      <span className="level">{item.kind}</span>
      <p className="summary">{item.summary}</p>
      {item.url && (
        <a className="go" href={item.url}>
          玩一下 →
        </a>
      )}
    </article>
  )
}

function ChannelCard({ item }: { item: Channel }) {
  return (
    <article className="card">
      <div className="cardTop">
        <h3>{item.name}</h3>
      </div>
      <p className="summary">{item.note}</p>
    </article>
  )
}

function EntryCard({ entry }: { entry: Entry }) {
  return (
    <article className="card">
      <div className="cardTop">
        <h3>{entry.label}</h3>
      </div>
      <p className="summary">{entry.note}</p>
      {entry.url && (
        <a className="go" href={entry.url}>
          去上课 →
        </a>
      )}
    </article>
  )
}

function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <article className="card">
      <div className="cardTop">
        <h3>{activity.name}</h3>
        <Badge status={activity.status} />
      </div>
      <p className="summary">{activity.note}</p>
    </article>
  )
}

export default function App() {
  return (
    <main className="page">
      <header className="hero">
        <h1>量潮营销云 · AI 编程班</h1>
        <p>业务的公开档案：画像 → 内容 → 渠道 → 活动，依次从模糊到精确。</p>
      </header>

      <section aria-labelledby="persona">
        <div className="trackHead">
          <h2 id="persona">画像</h2>
          <p>卖给谁：浅用 AI、把编程当门槛的人。</p>
        </div>
        <div className="grid">
          {personas.map((item) => (
            <PersonaCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="content">
        <div className="trackHead">
          <h2 id="content">内容</h2>
          <p>
            堆数量就是可信度：不解释，把东西摆出来。{inventoryNote}
          </p>
        </div>
        <div className="grid">
          {cases.map((item) => (
            <CaseCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="channel">
        <div className="trackHead">
          <h2 id="channel">渠道</h2>
          <p>投放、拉新、找人、收口，以及从这儿进来的入口。</p>
        </div>
        <div className="grid">
          {channels.map((item) => (
            <ChannelCard key={item.name} item={item} />
          ))}
          {entries.map((entry) => (
            <EntryCard key={entry.label} entry={entry} />
          ))}
          {signals.map((signal) => (
            <article className="card" key={signal}>
              <div className="cardTop">
                <h3>市场信号</h3>
              </div>
              <p className="summary">{signal}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="activity">
        <div className="trackHead">
          <h2 id="activity">活动</h2>
          <p>
            按逻辑顺序：先演示验证，再公开摊开，再放大，最后让人带人——每步的素材来自上一步，出口都接回演示。
          </p>
        </div>
        <div className="grid">
          {activities.map((activity) => (
            <ActivityCard key={activity.name} activity={activity} />
          ))}
        </div>
      </section>
    </main>
  )
}
