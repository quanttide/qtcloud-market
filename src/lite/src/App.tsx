import { cases, inventoryNote, type CaseItem } from './data/content'
import { entries, signals } from './data/channel'
import { activities, type Activity } from './data/activity'
import './App.css'

function Badge({ status }: { status: CaseItem['status'] | Activity['status'] }) {
  const tone = status === '在发' || status === '进行中' ? 'online' : 'wip'
  return <span className={`badge ${tone}`}>{status}</span>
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
  const wall = cases.filter((item) => item.kind !== '过程')
  const processes = cases.filter((item) => item.kind === '过程')

  return (
    <main className="page">
      <header className="hero">
        <h1>量潮营销云 · 案例墙</h1>
        <p>
          堆数量就是可信度：学生做出来的东西一条条摆在这里，不解释，把东西摆出来。
          {inventoryNote}
        </p>
      </header>

      <section aria-labelledby="wall">
        <div className="trackHead">
          <h2 id="wall">案例墙</h2>
          <p>官方参考答案与学生作品对照，成果可核查；每个作品是一个入口。</p>
        </div>
        <div className="grid">
          {wall.map((item) => (
            <CaseCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="process">
        <div className="trackHead">
          <h2 id="process">过程记录</h2>
          <p>学生自己写的学习记录——过程同样是料，同样不用组织。</p>
        </div>
        <div className="grid">
          {processes.map((item) => (
            <CaseCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="activity">
        <div className="trackHead">
          <h2 id="activity">活动（按顺序）</h2>
          <p>
            先演示验证，再公开摊开，再放大，最后让人带人——每步的素材来自上一步，出口都接回演示。
          </p>
        </div>
        <div className="grid">
          {activities.map((activity) => (
            <ActivityCard key={activity.name} activity={activity} />
          ))}
        </div>
      </section>

      <section aria-labelledby="entry">
        <div className="trackHead">
          <h2 id="entry">入口</h2>
          <p>在别处看到这里的人，从这儿进来。</p>
        </div>
        <div className="grid">
          {entries.map((entry) => (
            <article className="card" key={entry.label}>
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
          ))}
        </div>
      </section>

      <section aria-labelledby="signal">
        <div className="trackHead">
          <h2 id="signal">市场信号</h2>
        </div>
        <div className="grid">
          {signals.map((signal) => (
            <article className="card" key={signal}>
              <p className="summary">{signal}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
