
import React, { useState, useEffect } from 'react';
import logo from '../logo.png';
import { auth } from './firebase';
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut
} from 'firebase/auth';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signup, setSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleAuth = async () => {
    if (!email.trim() || !password.trim()) {
      alert('Please enter email and password.');
      return;
    }

    if (signup && !name.trim()) {
      alert('Please enter your name.');
      return;
    }

    try {
      setBusy(true);

      if (signup) {
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        alert('ZYNORA account created successfully!');
      } else {
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        alert('Welcome to ZYNORA!');
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setBusy(false);
    }
  };

  const forgotPassword = async () => {
    if (!email.trim()) {
      alert('Enter your email address first.');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      alert('Password reset link sent to your email.');
    } catch (error) {
      alert(error.message);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) {
    return <div style={{padding:40,textAlign:'center'}}>Loading ZYNORA...</div>;
  }

  return (
    <div style={{
      minHeight:'100vh',
      background:'#f0f2f5',
      fontFamily:'Arial,sans-serif',
      display:'flex',
      alignItems:'center',
      justifyContent:'center',
      padding:20
    }}>
      <style>{`
        * { box-sizing:border-box; }
        .zynora-card {
          background:white;
          width:100%;
          max-width:400px;
          padding:25px;
          border-radius:14px;
          box-shadow:0 3px 18px #0002;
          text-align:center;
        }
        .zynora-input {
          width:100%;
          padding:15px;
          margin:8px 0;
          border:1px solid #ddd;
          border-radius:8px;
          font-size:16px;
        }
        .zynora-button {
          width:100%;
          padding:14px;
          margin-top:12px;
          border:0;
          border-radius:8px;
          background:#1877f2;
          color:white;
          font-size:17px;
          font-weight:bold;
          cursor:pointer;
        }
        .zynora-link {
          color:#1877f2;
          border:0;
          background:none;
          padding:12px;
          cursor:pointer;
          font-size:14px;
        }
      `}</style>

      <div className="zynora-card">
        <img
          src={logo}
          alt="ZYNORA Logo"
          style={{width:90,height:90,objectFit:'contain'}}
        />

        <h1 style={{color:'#1877f2',margin:'8px 0'}}>
          ZYNORA
        </h1>

        <p style={{color:'#555'}}>
          One World. One Network.
        </p>

        {user ? (
          <>
            <h2>Welcome to ZYNORA!</h2>
            <p>You are logged in as:</p>
            <p style={{fontWeight:'bold',overflowWrap:'anywhere'}}>
              {user.email}
            </p>
            <div style={{
              background:'#e8f1ff',
              padding:25,
              borderRadius:10,
              marginTop:20
            }}>
              <h2>Home Feed 🌍</h2>
              <p>Welcome to your ZYNORA community.</p>
              <p>Your account is connected to Firebase.</p>
            </div>
            <button className="zynora-button" onClick={logout}>
              Log Out
            </button>
          </>
        ) : (
          <>
            <h2>{signup ? 'Create Account' : 'Welcome Back'}</h2>

            {signup && (
              <input
                className="zynora-input"
                placeholder="Full Name"
                value={name}
                onChange={e=>setName(e.target.value)}
              />
            )}

            <input
              className="zynora-input"
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={e=>setEmail(e.target.value)}
            />

            <input
              className="zynora-input"
              type="password"
              placeholder="Password (minimum 6 characters)"
              value={password}
              onChange={e=>setPassword(e.target.value)}
            />

            <button
              className="zynora-button"
              onClick={handleAuth}
              disabled={busy}
            >
              {busy ? 'Please wait...' : signup ? 'Sign Up' : 'Log In'}
            </button>

            {!signup && (
              <button className="zynora-link" onClick={forgotPassword}>
                Forgot Password?
              </button>
            )}

            <hr style={{border:'0',borderTop:'1px solid #ddd'}} />

            <button
              className="zynora-button"
              style={{background:'#36a420'}}
              onClick={()=>setSignup(!signup)}
            >
              {signup ? 'Back to Login' : 'Create New Account'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
