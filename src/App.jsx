import React, { useState } from 'react';
import {
  Home, Compass, Clapperboard, MessageCircle, Bell,
  UserRound, Search, Plus, Heart, MessageSquare,
  Share2, Image, Globe2, Users, Send, Menu, X,
  Languages
} from 'lucide-react';
import logo from '../logo.png';

export default function App() {
  const [page, setPage] = useState('Home');
  const [loggedIn, setLoggedIn] = useState(false);
  const [signup, setSignup] = useState(false);
  const [menu, setMenu] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [posts, setPosts] = useState([
    { id: 1, name: 'ZYNORA Community', time: 'Just now', text: 'Welcome to ZYNORA! One World. One Network. 🌍', likes: 125, liked: false },
    { id: 2, name: 'Alex Morgan', time: '2 hours ago', text: 'Connecting people around the world. ❤️', likes: 84, liked: false },
    { id: 3, name: 'Sarah Williams', time: 'Yesterday', text: 'New day, new opportunities! ✨', likes: 56, liked: false }
  ]);

  const navItems = [
    { name: 'Home', icon: Home },
    { name: 'Explore', icon: Compass },
    { name: 'Reels', icon: Clapperboard },
    { name: 'Friends', icon: Users },
    { name: 'Messages', icon: MessageCircle },
    { name: 'Notifications', icon: Bell },
    { name: 'Profile', icon: UserRound },
    { name: 'Monetization', icon: Globe2 }
  ];

  const addPost = () => {
    const text = prompt('What is on your mind?');
    if (text?.trim()) {
      setPosts([{ id: Date.now(), name: 'You', time: 'Just now', text, likes: 0, liked: false }, ...posts]);
      setPage('Home');
    }
  };

  const toggleLike = (id) => {
    setPosts(posts.map(p => p.id === id
      ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) }
      : p
    ));
  };

  if (!loggedIn) {
    return (
      <div className="auth-page">
        <style>{`
          *{box-sizing:border-box}
          body{margin:0;font-family:Arial,sans-serif;background:#f0f2f5}
          .auth-page{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;background:#f0f2f5}
          .auth-wrap{width:100%;max-width:950px;display:grid;grid-template-columns:1fr 380px;gap:45px;align-items:center}
          .auth-brand h1{font-size:48px;color:#1877f2;margin:10px 0}
          .auth-brand p{font-size:22px;line-height:1.5;color:#333}
          .auth-card{background:white;padding:22px;border-radius:12px;box-shadow:0 3px 15px #0002}
          .auth-card input{width:100%;padding:15px;margin:7px 0;border:1px solid #ddd;border-radius:7px;font-size:16px}
          .auth-btn{width:100%;padding:14px;border:0;border-radius:7px;background:#1877f2;color:white;font-size:18px;font-weight:bold;margin-top:10px}
          .auth-link{display:block;text-align:center;color:#1877f2;margin:17px 0;text-decoration:none}
          .auth-create{background:#36a420;color:white;border:0;padding:13px 20px;border-radius:7px;font-weight:bold;font-size:16px;display:block;margin:10px auto 0}
          @media(max-width:650px){.auth-wrap{display:flex;flex-direction:column;gap:20px}.auth-brand{text-align:center}.auth-brand h1{font-size:38px}.auth-brand p{font-size:17px}.auth-card{width:100%}}
        `}</style>
        <div className="auth-wrap">
          <div className="auth-brand">
            <img src={logo} alt="ZYNORA" style={{width:100,height:100,objectFit:'contain'}} />
            <h1>ZYNORA</h1>
            <p>One World. One Network.<br/>Connect with the world.</p>
          </div>
          <div className="auth-card">
            <h2 style={{textAlign:'center',color:'#1877f2'}}>
              {signup ? 'Create Account' : 'Welcome Back'}
            </h2>
            {signup && <input placeholder="Full Name" />}
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email or Mobile Number" />
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
            <button className="auth-btn" onClick={() => {
              if (!email.trim() || !password.trim()) {
                alert('Please enter your email/mobile and password.');
                return;
              }
              alert('This is a demo screen. Real account login needs a secure backend.');
            }}>{signup ? 'Sign Up' : 'Log In'}</button>
            <a className="auth-link" href="#" onClick={e=>{e.preventDefault();alert('Password recovery will be available after backend setup.')}}>Forgot Password?</a>
            <hr style={{border:'0',borderTop:'1px solid #ddd'}} />
            <button className="auth-create" onClick={()=>setSignup(!signup)}>
              {signup ? 'Back to Login' : 'Create New Account'}
            </button>
            <p style={{textAlign:'center',fontSize:12,color:'#777',marginTop:18}}>
              Email and mobile OTP authentication will be connected with the backend.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{background:'#f0f2f5',minHeight:'100vh',fontFamily:'Arial,sans-serif'}}>
      <style>{`
        *{box-sizing:border-box}
        .topbar{height:62px;background:white;display:flex;align-items:center;justify-content:space-between;padding:0 18px;position:sticky;top:0;z-index:5;box-shadow:0 1px 4px #0002}
        .brand{display:flex;align-items:center;gap:9px;color:#1877f2;font-size:23px;font-weight:bold}
        .searchbox{background:#f0f2f5;border:0;border-radius:25px;padding:12px;width:240px}
        .nav{display:flex;justify-content:center;gap:35px}
        .nav button{border:0;background:none;color:#65676b;padding:12px;cursor:pointer}
        .nav button.active{color:#1877f2;border-bottom:3px solid #1877f2}
        .layout{max-width:1250px;margin:20px auto;display:grid;grid-template-columns:220px minmax(0,650px) 260px;gap:20px;padding:0 12px}
        .panel{background:white;border-radius:10px;padding:15px;margin-bottom:15px}
        .sideitem{display:flex;align-items:center;gap:12px;padding:12px;border:0;background:white;width:100%;text-align:left;font-size:15px;border-radius:7px;cursor:pointer}
        .sideitem:hover{background:#f0f2f5}
        .post{background:white;border-radius:10px;padding:17px;margin-bottom:15px}
        .posthead{display:flex;align-items:center;gap:10px}
        .avatar{width:42px;height:42px;border-radius:50%;background:#dce9ff;color:#1877f2;display:flex;align-items:center;justify-content:center;font-weight:bold}
        .action{border:0;background:white;padding:10px;cursor:pointer;color:#65676b}
        .bluebtn{background:#1877f2;color:white;border:0;border-radius:7px;padding:11px 17px;font-weight:bold;cursor:pointer}
        @media(max-width:850px){.layout{grid-template-columns:1fr}.leftside,.rightside{display:none}.nav{gap:5px}.searchbox{display:none}}
        @media(max-width:500px){.nav{gap:0}.nav button{padding:9px 7px}.topbar{padding:0 8px}.brand{font-size:18px}}
      `}</style>

      <header className="topbar">
        <div className="brand">
          <img src={logo} alt="ZYNORA" style={{width:38,height:38,objectFit:'contain'}} />
          ZYNORA
        </div>
        <input className="searchbox" placeholder="Search ZYNORA..." />
        <div className="nav">
          {navItems.slice(0,5).map(item => {
            const Icon = item.icon;
            return <button key={item.name} className={page===item.name?'active':''} onClick={()=>setPage(item.name)} title={item.name}><Icon size={23}/></button>;
          })}
        </div>
        <button className="action" onClick={()=>setMenu(!menu)}><Menu size={24}/></button>
      </header>

      <div className="layout">
        <aside className="leftside">
          <div className="panel">
            {navItems.map(item=>{
              const Icon=item.icon;
              return <button className="sideitem" key={item.name} onClick={()=>setPage(item.name)}>
                <Icon color="#1877f2" size={21}/>{item.name}
              </button>;
            })}
            <button className="sideitem" onClick={addPost}><Plus color="#1877f2"/> Create Post</button>
          </div>
        </aside>

        <main>
          {page==='Home' && <>
            <div className="panel">
              <div style={{display:'flex',gap:10,alignItems:'center'}}>
                <div className="avatar">Y</div>
                <button onClick={addPost} style={{flex:1,textAlign:'left',border:0,borderRadius:25,padding:14,background:'#f0f2f5',color:'#65676b'}}>What's on your mind?</button>
              </div>
              <hr style={{border:0,borderTop:'1px solid #eee',margin:'15px 0'}}/>
              <div style={{display:'flex',justifyContent:'space-around'}}>
                <button className="action" onClick={addPost}><Image color="#45bd62"/> Photo / Video</button>
                <button className="action" onClick={()=>setPage('Reels')}><Clapperboard color="#f3425f"/> Reel</button>
              </div>
            </div>
            {posts.map(post=><div className="post" key={post.id}>
              <div className="posthead">
                <div className="avatar">{post.name[0]}</div>
                <div><b>{post.name}</b><div style={{fontSize:12,color:'#777',marginTop:4}}>{post.time} · 🌍</div></div>
              </div>
              <p style={{lineHeight:1.5,margin:'18px 0'}}>{post.text}</p>
              <div style={{color:'#777',fontSize:13}}>{post.likes} Likes</div>
              <hr style={{border:0,borderTop:'1px solid #eee'}}/>
              <div style={{display:'flex',justifyContent:'space-around'}}>
                <button className="action" onClick={()=>toggleLike(post.id)}><Heart size={18} color={post.liked?'#e41e3f':'#65676b'} fill={post.liked?'#e41e3f':'none'}/> Like</button>
                <button className="action"><MessageSquare size={18}/> Comment</button>
                <button className="action"><Share2 size={18}/> Share</button>
              </div>
            </div>)}
          </>}

          {page==='Explore' && <div className="panel"><h2>Explore 🌍</h2><p>Discover people and communities around the world.</p><input className="searchbox" placeholder="Search people, pages and groups"/></div>}
          {page==='Reels' && <div className="panel"><h2>Reels 🎬</h2><p>Short videos from the ZYNORA community.</p><button className="bluebtn">Create Reel</button></div>}
          {page==='Friends' && <div className="panel"><h2>Friends 👥</h2><p>Find people and connect with new friends.</p><button className="bluebtn">Find Friends</button></div>}
          {page==='Messages' && <div className="panel"><h2>Messages 💬</h2><p>Your conversations will appear here after messaging backend setup.</p></div>}
          {page==='Notifications' && <div className="panel"><h2>Notifications 🔔</h2><p>You are all caught up!</p></div>}
          {page==='Profile' && <div className="panel"><h2>Your Profile</h2><div className="avatar" style={{width:75,height:75}}>Y</div><h3>ZYNORA User</h3><p>Welcome to your profile.</p><button className="bluebtn">Edit Profile</button></div>}
          {page==='Monetization' && <div className="panel">
            <h2>Creator Monetization 💰</h2>
            <p>Build your audience and explore earning opportunities.</p>
            <h3>Professional Dashboard</h3>
            <p>Views: --</p><p>Estimated Earnings: --</p>
            <button className="bluebtn">Creator Eligibility</button>
            <p style={{fontSize:12,color:'#777'}}>Real payouts, ads and subscriptions require backend, payment setup and approval.</p>
          </div>}
        </main>

        <aside className="rightside">
          <div className="panel"><h3>Sponsored</h3><p style={{color:'#777'}}>Promotions will appear here.</p></div>
          <div className="panel"><h3>Contacts</h3><p>Connect with your friends on ZYNORA.</p></div>
          <div className="panel"><h3>Languages</h3><p><Languages size={17}/> English · हिंदी · नेपाली</p></div>
        </aside>
      </div>
    </div>
  );
}
