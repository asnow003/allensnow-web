"use client";

import { useEffect } from "react";

// Firebase web config for the allensnowcom project. These values identify the project and are
// meant to ship to the browser; they are not secrets.
const firebaseConfig = {
  apiKey: "AIzaSyA4zboYKqiRz5S4A2seZWcC5v_oqzKdFpo",
  authDomain: "allensnowcom.firebaseapp.com",
  projectId: "allensnowcom",
  storageBucket: "allensnowcom.appspot.com",
  messagingSenderId: "24515259412",
  appId: "1:24515259412:web:a1fa95ddf11f9fe39c0b01",
  measurementId: "G-VD1MQXTCCL",
};

/**
 * Starts Firebase Analytics (Google Analytics 4) in production. GA4 records the first page view
 * and later in-app navigations itself, so nothing is logged by hand here.
 */
export default function Analytics() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    let cancelled = false;
    (async () => {
      const [{ initializeApp, getApps }, { getAnalytics, isSupported }] = await Promise.all([
        import("firebase/app"),
        import("firebase/analytics"),
      ]);
      if (cancelled || !(await isSupported())) return;
      const app = getApps()[0] ?? initializeApp(firebaseConfig);
      getAnalytics(app);
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
