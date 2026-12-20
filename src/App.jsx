
import React, { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { FirebaseAuthentication } from "@capacitor-firebase/authentication";
import {
  PhoneAuthProvider,
  signInWithCredential,
  onAuthStateChanged,
  signOut
} from "firebase/auth";
import { auth } from "./firebase";

export default function App() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [verificationId, setVerificationId] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return unsubscribe;
  }, []);

  const sendOTP = async () => {
    const number = phone.trim();

    if (!/^\+[1-9]\d{7,14}$/.test(number)) {
      setMessage("पूरा मोबाइल नंबर country code के साथ लिखें। जैसे +97798XXXXXXXX");
      return;
    }

    if (!Capacitor.isNativePlatform()) {
      setMessage("OTP Login के लिए Android APK इस्तेमाल करें।");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const handle = await FirebaseAuthentication.addListener(
        "phoneCodeSent",
        (event) => {
          setVerificationId(event.verificationId);
          setMessage("OTP भेज दिया गया है। अपना SMS चेक करें।");
          setLoading(false);
        }
      );

      const failedHandle = await FirebaseAuthentication.addListener(
        "phoneVerificationFailed",
        (event) => {
          setMessage(event.message || "OTP भेजने में समस्या हुई।");
          setLoading(false);
        }
      );

      await FirebaseAuthentication.signInWithPhoneNumber({
        phoneNumber: number,
        timeout: 60
      });

      window.setTimeout(() => {
        handle.remove();
        failedHandle.remove();
      }, 120000);

    } catch (error) {
      setMessage(error.message || "OTP भेजने में समस्या हुई।");
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    if (!verificationId || otp.trim().length < 6) {
      setMessage("कृपया 6 अंकों का OTP डालें।");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const credential = PhoneAuthProvider.credential(
        verificationId,
        otp.trim()
      );

      await signInWithCredential(auth, credential);
      setMessage("Login सफल हुआ!");
    } catch (error) {
      setMessage(error.message || "OTP गलत है। दोबारा कोशिश करें।");
    }

    setLoading(false);
  };

  const logout = async () => {
    try {
      await signOut(auth);
      await FirebaseAuthentication.signOut();
      setPhone("");
      setOtp("");
      setVerificationId("");
      setMessage("आप Logout हो गए हैं।");
    } catch (error) {
      setMessage(error.message || "Logout नहीं हुआ।");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div style={styles.logo}>Z</div>
        <h1>ZYNORA</h1>
        <p>One World. One Network.</p>
      </div>

      {user ? (
        <div style={styles.card}>
          <h2>Welcome to ZYNORA!</h2>
          <p>आपका मोबाइल नंबर सफलतापूर्वक Login हो गया है।</p>
          <p style={styles.number}>{user.phoneNumber}</p>
          <button style={styles.button} onClick={logout}>
            Logout
          </button>
        </div>
      ) : (
        <div style={styles.card}>
          <h2>Welcome Back!</h2>
          <p>अपने मोबाइल नंबर से Login करें</p>

          <label style={styles.label}>Mobile Number</label>
          <input
            style={styles.input}
            type="tel"
            placeholder="+97798XXXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          {!verificationId ? (
            <button
              style={styles.button}
              onClick={sendOTP}
              disabled={loading}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          ) : (
            <>
              <label style={styles.label}>Enter OTP</label>
              <input
                style={styles.input}
                type="number"
                placeholder="6 Digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
              <button
                style={styles.button}
                onClick={verifyOTP}
                disabled={loading}
              >
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
              <button
                style={styles.backButton}
                onClick={() => {
                  setVerificationId("");
                  setOtp("");
                  setMessage("");
                }}
              >
                Change Mobile Number
              </button>
            </>
          )}

          {message && <p style={styles.message}>{message}</p>}
        </div>
      )}

      <footer style={styles.footer}>
        © 2026 ZYNORA. All Rights Reserved.
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#eef3f9",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "35px 18px",
    boxSizing: "border-box"
  },
  header: {
    textAlign: "center",
    color: "#1877f2",
    marginBottom: "25px"
  },
  logo: {
    width: "65px",
    height: "65px",
    borderRadius: "20px",
    background: "#1877f2",
    color: "white",
    fontSize: "43px",
    fontWeight: "bold",
    display: "grid",
    placeItems: "center",
    margin: "auto"
  },
  card: {
    width: "100%",
    maxWidth: "390px",
    background: "white",
    padding: "25px",
    borderRadius: "18px",
    boxShadow: "0 5px 25px #00000012",
    boxSizing: "border-box",
    textAlign: "center"
  },
  label: {
    display: "block",
    textAlign: "left",
    fontWeight: "bold",
    marginTop: "20px",
    marginBottom: "8px"
  },
  input: {
    width: "100%",
    padding: "14px",
    border: "1px solid #ccd5e0",
    borderRadius: "10px",
    fontSize: "16px",
    boxSizing: "border-box",
    outlineColor: "#1877f2"
  },
  button: {
    width: "100%",
    padding: "14px",
    marginTop: "20px",
    background: "#1877f2",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer"
  },
  backButton: {
    marginTop: "15px",
    border: "none",
    background: "transparent",
    color: "#1877f2",
    fontSize: "15px"
  },
  message: {
    color: "#1877f2",
    marginTop: "18px",
    overflowWrap: "anywhere"
  },
  number: {
    color: "#1877f2",
    fontWeight: "bold"
  },
  footer: {
    marginTop: "auto",
    paddingTop: "35px",
    color: "#777",
    fontSize: "12px"
  }
};
