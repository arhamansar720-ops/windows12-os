"use client";

import { useEffect, useState } from "react";
import LoginScreen from "@/components/LoginScreen";
import Desktop from "@/components/Desktop";
import { supabase, supabaseConfigured } from "@/lib/supabaseClient";

export default function Page() {
  const [booting, setBooting] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  // Every load starts fresh: any previous Supabase session is cleared so
  // the login screen always appears first, and the desktop never carries
  // over windows/files/state from a prior visit.
  useEffect(() => {
    (async () => {
      if (supabaseConfigured) {
        try { await supabase.auth.signOut(); } catch {}
      }
      const t = setTimeout(() => setBooting(false), 1300);
      return () => clearTimeout(t);
    })();
  }, []);

  if (booting) {
    return (
      <div id="boot">
        <svg className="logo" viewBox="0 0 100 100" width="54" height="54">
          <rect x="6" y="6" width="40" height="40" rx="9" fill="#4c8dff" />
          <rect x="54" y="6" width="40" height="40" rx="9" fill="#7c5cfc" />
          <rect x="6" y="54" width="40" height="40" rx="9" fill="#00cfdd" />
          <rect x="54" y="54" width="40" height="40" rx="9" fill="#8db4ff" />
        </svg>
        <div className="bar"><div className="fill" /></div>
        <div className="txt">STARTING WINDOWS 12</div>
      </div>
    );
  }

  if (!userEmail) {
    return (
      <div className="os-root">
        <div className="wallpaper" />
        <div className="orb o1" />
        <div className="orb o2" />
        <div className="orb o3" />
        <div className="grain" />
        <LoginScreen onSignedIn={(email) => setUserEmail(email)} />
      </div>
    );
  }

  return <Desktop userEmail={userEmail} onSignOut={() => setUserEmail(null)} />;
}
