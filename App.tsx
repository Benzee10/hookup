import React, { useEffect, useMemo, useState } from 'react';
import { communities } from './src/data/communities.js';
import './styles.css';

type Platform = 'telegram' | 'whatsapp';
type Community = { id: string; name: string; platform: string; type: string; description: string; image: string; category?: string; inviteUrl: string; keywords?: string[]; featured?: boolean; published: boolean; order: number; memberCount?: number | null };
const entries = communities as Community[];
const KEY = 'premium-connect-age-confirmed';
const labels: Record<Platform, string> = { telegram: 'Telegram', whatsapp: 'WhatsApp' };

function Icon({ platform, size = 20 }: { platform: Platform; size?: number }) {
  return platform === 'telegram' ? <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.4 3.2 2.8 10.4c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.1.8.8.8.5 0 .7-.2.9-.4l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.2-15.2c.3-1.3-.5-1.9-1.5-1.5ZM9.1 13l9.4-5.9c.5-.3.9-.1.5.2l-7.8 7.1-.3 3.2L9.1 13Z"/></svg> : <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a9.8 9.8 0 0 0-8.4 14.8L2.2 22l5.3-1.4A9.9 9.9 0 1 0 12 2Zm0 17.9a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.3.2-.4.5-1 .1-.2 0-.4 0-.5l-.7-1.7c-.2-.4-.3-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2 0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.9 4.5 3.9 1.7.7 2.4.7 3.3.6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>;
}
function Brand() { return <a className="brand" href="#telegram" aria-label="Premium Connect directory"><span className="brand-mark">P<span>✳</span></span><span className="brand-text">PREMIUM <b>CONNECT</b><small>COMMUNITY DIRECTORY</small></span></a>; }
function readAge() { try { return localStorage.getItem(KEY) === 'yes'; } catch { return false; } }

function App() {
  const [age, setAge] = useState<'ask' | 'entered' | 'exit'>(() => readAge() ? 'entered' : 'ask');
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<Platform>(location.hash === '#whatsapp' ? 'whatsapp' : 'telegram');
  const visible = useMemo(() => entries.filter(item => item.published && (item.platform === 'telegram' || item.platform === 'whatsapp')).sort((a, b) => a.order - b.order), []);
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const matching = visible.filter(item => [item.name, item.description, item.category || '', ...(item.keywords || [])].join(' ').toLocaleLowerCase().includes(normalizedQuery));
  useEffect(() => {
    if (age !== 'entered') return;
    const update = () => {
      const whatsapp = document.getElementById('whatsapp');
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(whatsapp && (whatsapp.getBoundingClientRect().top <= 190 || (atBottom && whatsapp.getBoundingClientRect().top < window.innerHeight)) ? 'whatsapp' : 'telegram');
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [age, query]);
  useEffect(() => {
    if (age === 'entered' && (location.hash === '#telegram' || location.hash === '#whatsapp')) {
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    }
  }, [age]);
  const enter = () => { try { localStorage.setItem(KEY, 'yes'); } catch { /* browsing remains possible if storage is disabled */ } setAge('entered'); };

  if (age === 'exit') return <main className="exit-page"><Brand/><div className="exit-card"><span className="eyebrow">ACCESS RESTRICTED</span><h1>This directory is for adults only.</h1><p>You have left the directory. No community listings are available on this page.</p><a href="https://www.google.com/" className="exit-link">Continue to Google <span>↗</span></a></div></main>;
  if (age === 'ask') return <main className="gate"><div className="gate-top"><Brand/><span className="gate-label">PRIVATE DIRECTORY <span> / </span> 18+</span></div><div className="gate-center"><div className="age-card" role="dialog" aria-modal="true" aria-labelledby="age-title" aria-describedby="age-description"><div className="age-card-top"><span className="eyebrow"><span className="status-dot"/> AGE VERIFICATION</span><span className="gate-index">01 / 01</span></div><div className="age-symbol">18<span>+</span></div><h1 id="age-title">A more private<br/><em>kind of connection.</em></h1><p id="age-description">This directory contains adult-oriented community listings. You must be 18 years or older to enter.</p><div className="age-actions"><button autoFocus className="enter-button" onClick={enter}>I am 18 or older — Enter <span>↗</span></button><button className="under-button" onClick={() => setAge('exit')}>I am under 18 — Exit</button></div><div className="gate-note"><span>◈</span> Your choice is remembered on this device.</div></div><p className="gate-footer">ADULTS ONLY <span>•</span> ENTER RESPONSIBLY <span>•</span> 18+</p></div></main>;

  return <div className="site"><header className="header"><div className="header-inner"><Brand/><nav className="desktop-links" aria-label="Main navigation"><a href="#telegram">Telegram</a><a href="#whatsapp">WhatsApp</a></nav><div className="header-right"><span className="adults-tag">18+ ONLY</span><span className="header-rule"/><span className="directory-label">THE DIRECTORY <span>↗</span></span></div></div><div className="subnav"><div className="subnav-inner"><nav className="platform-nav" aria-label="Community sections">{(['telegram', 'whatsapp'] as Platform[]).map(platform => <a key={platform} className={`${platform} ${active === platform ? 'active' : ''}`} href={`#${platform}`} onClick={() => setActive(platform)} aria-current={active === platform ? 'location' : undefined}><Icon platform={platform} size={17}/>{labels[platform]}<span className="nav-count">{visible.filter(item => item.platform === platform).length}</span></a>)}</nav><label className="search"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg><span className="sr-only">Search communities</span><input type="search" placeholder="Search communities..." value={query} onChange={event => setQuery(event.target.value)}/><span className="search-hint">⌕</span></label></div></div></header>
  <main className="directory"><div className="directory-title"><span className="eyebrow"><span className="status-dot"/> COMMUNITY DIRECTORY</span><h1>Browse communities</h1></div>
    {(['telegram', 'whatsapp'] as Platform[]).map((platform, index) => { const all = visible.filter(item => item.platform === platform); const items = matching.filter(item => item.platform === platform); return <section className={`section ${platform}`} id={platform} key={platform} aria-labelledby={`${platform}-title`}><div className="section-header"><div className="section-heading"><div className="section-icon"><Icon platform={platform} size={24}/></div><div><div className="section-kicker">0{index + 1} <span>/</span> {platform === 'telegram' ? 'DISCOVER CHANNELS' : 'FIND YOUR GROUP'}</div><h2 id={`${platform}-title`}>{platform === 'telegram' ? 'Telegram Channels & Groups' : 'WhatsApp Groups'}</h2><p>{platform === 'telegram' ? 'Explore channels and communities on Telegram.' : 'Find your people and join the conversation on WhatsApp.'}</p></div></div><div className="listing-count"><strong>{String(all.length).padStart(2, '0')}</strong><span>{all.length === 1 ? 'LISTING' : 'LISTINGS'}</span></div></div><div className="section-rule"/>{items.length ? <div className="cards">{items.map(item => <article className="card" key={item.id}><div className="card-image"><img src={item.image} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer"/><span className="image-badge"><span/> {labels[platform]}</span>{item.featured && <span className="featured">✦ FEATURED</span>}</div><div className="card-body"><div className="card-meta"><span>{item.category || 'Community'}</span><span> / </span><span>{item.type}</span></div><h3>{item.name}</h3><p>{item.description}</p>{item.memberCount != null && <div className="members">{item.memberCount.toLocaleString()} members</div>}<a className="join" href={item.inviteUrl} target="_blank" rel="noopener noreferrer"><Icon platform={platform} size={18}/> Join {labels[platform]} <span>↗</span></a></div></article>)}</div> : <div className="empty"><span>⌕</span><div><strong>No communities found</strong><p>{normalizedQuery ? 'Try a different search term.' : 'There are no listings in this section yet.'}</p></div></div>}</section>; })}
  </main><footer><div><Brand/><span>AN ADULT COMMUNITY DIRECTORY</span></div><p>For adults 18 and over. Please respect the rules and privacy of every community.</p><span>© {new Date().getFullYear()} PREMIUM CONNECT</span></footer></div>;
}
export default App;
