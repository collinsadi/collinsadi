import alien from './assets/alien.jpg'

type Item = { name: string; description: string; href: string }

// Edit these lists to change what the page shows.
const work: Item[] = [
  { name: 'Remulator', description: 'A sleep lab that runs in your browser', href: 'https://remulator.duetdreaming.com' },
  { name: 'Reeng', description: 'A smart ring for instant stablecoin payments', href: 'https://reeng.xyz' },
  { name: 'ERC-8174', description: 'Lets AI agents read smart contracts', href: 'https://intentspec.collinsadi.xyz' },
  { name: 'Opaque', description: 'Private payments with zero-knowledge proofs', href: 'https://opaque.cash' },
  { name: 'Skyscrap', description: 'A jetpack shooter you can play in your browser', href: 'https://skyscrap.fun' },
  {
    name: 'diamondscaffold',
    description: 'A Rust CLI for upgradeable smart contracts',
    href: 'https://github.com/collinsadi/diamonds',
  },
]

const writing: Item[] = [
  { name: '0x', description: 'My journal, someone figuring it out', href: 'https://0x.collinsadi.xyz' },
  { name: 'Research notes', description: 'Sleep, dreams and the brain, with sources', href: 'https://research.duetdreaming.com' },
]

const elsewhere = [
  { name: 'GitHub', href: 'https://github.com/collinsadi' },
  { name: 'X', href: 'https://x.com/codellins' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/collinsadi' },
  { name: 'Telegram', href: 'https://t.me/collinsadi_eth' },
]

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

function List({ items }: { items: Item[] }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.name}>
          <a className="item" href={item.href} {...external}>
            <span className="item-name">{item.name}</span>
            <span className="item-desc">{item.description}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function App() {
  return (
    <main>
      <header>
        <img className="avatar" src={alien} alt="Collins Adi's avatar, an alien in a red headscarf" width={56} height={56} />
        <h1>Collins Adi</h1>
        <p className="tagline">Engineer &amp; researcher in Nairobi</p>
      </header>

      <p className="intro">
        I build where money meets software: stablecoin payments you can wear, privacy tools for crypto, and
        standards that let AI agents read smart contracts. Lately I research sleep, dreams and EEG at{' '}
        <a className="inline-link" href="https://research.duetdreaming.com" {...external}>
          Duet Dreaming
        </a>
        .
      </p>

      <section className="first" aria-labelledby="work">
        <h2 id="work">work</h2>
        <List items={work} />
      </section>

      <section aria-labelledby="writing">
        <h2 id="writing">writing</h2>
        <List items={writing} />
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">contact</h2>
        <p className="contact">
          Say hello at{' '}
          <a className="inline-link" href="mailto:hello@collinsadi.xyz">
            hello@collinsadi.xyz
          </a>{' '}
          or{' '}
          <a className="inline-link" href="https://cal.com/collinsadi/30min" {...external}>
            book a call
          </a>
          .
        </p>
        <ul className="socials">
          {elsewhere.map((link) => (
            <li key={link.name}>
              <a href={link.href} {...external}>
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer>Engineer by trade, researcher by habit.</footer>
    </main>
  )
}
