import React, { useMemo, useState } from 'react';
import logo from '../logo.png';
import { Home, Compass, Clapperboard, MessageCircle, Bell, UserRound, Search, Plus, Heart, MessageSquare, Share2, Image, Globe2, Users, Send, Menu, X, Languages } from 'lucide-react';

const initialPosts = [
  { id: 1, name: 'Alex Morgan', handle: '@alexm', time: '2h', avatar: 'A', text: 'A little reminder to explore, connect and make every day count. 🌍', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=85', likes: 1280, comments: 84 },
  { id: 2, name: 'Maya Chen', handle: '@mayacreates', time: '5h', avatar: 'M', text: 'Golden hour is always worth the wait. ✨', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&q=85', likes: 864, comments: 32 }
];
const nav = [{ key:'Home', icon:Home }, { key:'Explore', icon:Compass }, { key:'Reels', icon:Clapperboard }, { key:'Messages', icon:MessageCircle }, { key:'Notifications', icon:Bell }, { key:'Profile', icon:UserRound }];

export default function App() {
  const [page,setPage] = useState('Home');
  const [posts,setPosts] = useState(initialPosts);
  const [draft,setDraft] = useState('');
  const [liked,setLiked] = useState([]);
  const [search,setSearch] = useState('');
  const [showComposer,setShowComposer] = useState(false);
  const [language,setLanguage] = useState('English');
  const [menuOpen,setMenuOpen] = useState(false);
  const [following,setFollowing] = useState(false);
  const [message,setMessage] = useState('');
  const [messages,setMessages] = useState(['Welcome to the ZYNORA demo chat!']);
  const filtered = useMemo(()=>posts.filter(p => `${p.name} ${p.text}`.toLowerCase().includes(search.toLowerCase())),[posts,search]);
  const addPost = () => { if (!draft.trim()) return; setPosts([{id:Date.now(),name:'You',handle:'@you',time:'now',avatar:'Y',text:draft.trim(),likes:0,comments:0},...posts]); setDraft(''); setShowComposer(false); setPage('Home'); };
  const toggleLike = id => setLiked(old => old.includes(id) ? old.filter(x=>x!==id) : [...old,id]);
  const sendMessage = () => { if(message.trim()){setMessages([...messages,message.trim()]);setMessage('');} };
  return <div className="app-shell">
    <aside className={`sidebar ${menuOpen?'open':''}`}>
      <div className="brand"><img src={logo} alt="ZYNORA" style={{width:40,height:40,objectFit:'contain'}} /><div><b>ZYNORA</b><small>One World. One Network.</small></div><button className="close-menu" onClick={()=>setMenuOpen(false)}><X size={18}/></button></div>
      <div className="nav-label">MENU</div>
      {nav.map(({key,icon:Icon})=><button key={key} className={`nav-item ${page===key?'active':''}`} onClick={()=>{setPage(key);setMenuOpen(false)}}><Icon size={19}/><span>{key}</span>{key==='Notifications'&&<i className="dot"/>}</button>)}
      <div className="sidebar-bottom"><div className="upgrade-card"><Globe2 size={21}/><b>Your world, connected.</b><p>Discover people and ideas everywhere.</p></div><div className="mini-profile"><div className="avatar you">Y</div><div><b>Your profile</b><small>@you</small></div><span>•••</span></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMenuOpen(true)}><Menu/></button><div className="mobile-brand">ZYNORA</div><div className="search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search people, posts, topics..."/></div><button className="language" onClick={()=>setLanguage(language==='English'?'हिन्दी':'English')}><Languages size={17}/>{language}</button><button className="icon-button" onClick={()=>setPage('Notifications')}><Bell size={19}/><i/></button><div className="avatar you">Y</div></header>
      <div className="content-wrap"><section className="feed-column">
        {page==='Home' && <><div className="welcome"><div><span className="eyebrow">YOUR GLOBAL COMMUNITY</span><h1>Good to see you <em>again.</em></h1><p>Discover what's happening across your world.</p></div><div className="welcome-orb"><Globe2 size={38}/></div></div>
          <div className="stories"><div className="story add-story" onClick={()=>setShowComposer(true)}><div className="story-ring plus"><Plus/></div><span>Your story</span></div>{['Jordan','Sofia','Noah','Ava','Leo'].map((n,i)=><div className="story" key={n}><div className={`story-ring ring-${i}`}><span>{n[0]}</span></div><span>{n}</span></div>)}</div>
          <div className="composer"><div className="avatar you">Y</div><button className="composer-input" onClick={()=>setShowComposer(true)}>Share something with the world...</button><button className="photo-action" onClick={()=>setShowComposer(true)}><Image size={19}/></button><button className="post-button" onClick={()=>setShowComposer(true)}>Create post</button></div>
          <div className="feed-heading"><div><h2>Your feed</h2><p>Fresh perspectives from your community</p></div><button className="filter-button">For you⌄</button></div>
          {filtered.map(post=><article className="post-card" key={post.id}><div className="post-head"><div className="avatar" style={{background:post.avatar==='A'?'#e9e4ff':'#ffe9df',color:'#5d4bba'}}>{post.avatar}</div><div className="post-author"><b>{post.name}</b><small>{post.handle} · {post.time}</small></div><button className="more">•••</button></div><p className="post-text">{post.text}</p>{post.image&&<img className="post-image" src={post.image} alt="Shared landscape"/>}<div className="post-stats"><span>💜 {(post.likes+(liked.includes(post.id)?1:0)).toLocaleString()} likes</span><span>{post.comments} comments · Share</span></div><div className="post-actions"><button className={liked.includes(post.id)?'liked':''} onClick={()=>toggleLike(post.id)}><Heart size={18} fill={liked.includes(post.id)?'currentColor':'none'}/>Like</button><button onClick={()=>setPage('Messages')}><MessageSquare size={18}/>Comment</button><button onClick={()=>navigator.clipboard?.writeText(post.text)}><Share2 size={18}/>Share</button></div></article>)}
          {filtered.length===0&&<div className="empty">No posts match your search.</div>}
        </>}
        {page==='Explore'&&<><span className="eyebrow">DISCOVER SOMETHING NEW</span><h1>Explore <em>the world.</em></h1><div className="explore-grid">{['Travel','Technology','Photography','Culture','Wellness','Creativity'].map((x,i)=><button className={`topic topic-${i}`} key={x} onClick={()=>setSearch(x)}><Globe2/><b>{x}</b><small>Explore community</small></button>)}</div></>}
        {page==='Reels'&&<><span className="eyebrow">SHORT-FORM VIDEO</span><h1>Moments <em>that move.</em></h1><div className="reel-placeholder"><Clapperboard size={42}/><b>Your Reels space</b><p>Short videos and creator tools will live here.</p><button className="primary" onClick={()=>setShowComposer(true)}>Create a moment</button></div></>}
        {page==='Messages'&&<><span className="eyebrow">STAY CLOSE</span><h1>Your <em>messages.</em></h1><div className="chat-card"><div className="chat-person"><div className="avatar">A</div><div><b>Alex Morgan</b><small>Demo conversation</small></div></div><div className="chat-body">{messages.map((m,i)=><div className={`bubble ${i===0?'received':'sent'}`} key={i}>{m}</div>)}</div><div className="chat-compose"><input value={message} onChange={e=>setMessage(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendMessage()} placeholder="Write a message..."/><button onClick={sendMessage}><Send size={18}/></button></div></div></>}
        {page==='Notifications'&&<><span className="eyebrow">YOU'RE ALL CAUGHT UP</span><h1>Your <em>activity.</em></h1><div className="notice"><Heart/> <span><b>Alex Morgan</b> liked a post from your community.<small>12 minutes ago</small></span></div><div className="notice"><Users/> <span><b>Welcome to ZYNORA!</b> Find your people and build your community.<small>Today</small></span></div></>}
        {page==='Profile'&&<><div className="profile-cover"/><div className="profile-info"><div className="avatar you big">Y</div><h1>Your profile</h1><p>@you · New member of ZYNORA</p><button className="outline" onClick={()=>setFollowing(!following)}>{following?'Following':'Edit profile'}</button></div><div className="profile-numbers"><span><b>{posts.filter(p=>p.name==='You').length}</b> Posts</span><span><b>0</b> Followers</span><span><b>0</b> Following</span></div></>}
      </section><aside className="right-column"><div className="side-card"><div className="side-title">Trending now <span>•••</span></div>{[['#DigitalCreators','12.8K posts'],['#TravelDiaries','8.4K posts'],['#FutureTech','6.2K posts'],['#GoodVibes','4.9K posts']].map(([t,c],i)=><div className="trend" key={t}><small>0{i+1} · TRENDING</small><b>{t}</b><span>{c}</span></div>)}<button className="see-more">Explore trends →</button></div><div className="side-card"><div className="side-title">People to discover</div>{[['Sofia Patel','Creative explorer','S'],['Noah Williams','Tech storyteller','N'],['Ava Kim','Photographer','A']].map(([n,d,a])=><div className="suggestion" key={n}><div className="avatar">{a}</div><div><b>{n}</b><small>{d}</small></div><button onClick={e=>e.currentTarget.textContent='Following'}>Follow</button></div>)}</div><div className="side-footer">About · Privacy · Terms · Help<br/>© 2025 ZYNORA</div></aside></div>
    </main>
    {showComposer&&<div className="modal-backdrop" onClick={()=>setShowComposer(false)}><div className="modal" onClick={e=>e.stopPropagation()}><div className="modal-head"><h2>Create a post</h2><button onClick={()=>setShowComposer(false)}><X/></button></div><textarea autoFocus value={draft} onChange={e=>setDraft(e.target.value)} placeholder="What's happening in your world?"/><div className="modal-tools"><span><Image size={18}/> Photo / video</span><span><Globe2 size={18}/> Public</span></div><button className="primary full" disabled={!draft.trim()} onClick={addPost}>Publish post</button></div></div>}
  </div>;
}
