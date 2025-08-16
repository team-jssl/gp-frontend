import React from "react";
import { useState } from "react";
import { useAuth } from "react-oidc-context";
import logo from "../assets/HiMind.png";

function Introduce_navbar() {
  const auth = useAuth();

  const signOutRedirect = () => {
    const clientId = "52cd73hi67cb3a86kl0e6gqgov";
    const logoutUri = "https://gp.jssl.kr/";
    const cognitoDomain =
      "https://auth-dev.gp.jssl.kr.auth.ap-northeast-2.amazoncognito.com/";
    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(
      logoutUri
    )}`;
  };

  return (
    <div className="py-3">
      <div className="flex items-center justify-between max-w-screen px-5 mx-auto">
        <div className="flex items-center">
          <img src={logo} className="h-12 mr-3 sm:h-14" alt="Landwind Logo" />
        </div>
        <div
          className="px-10 py-2 bg-gradient-to-r from-blue-500 to-[#9747ff] text-white text-lg font-bold rounded-2xl transition-transform transform-gpu hover:-translate-y-1 hover:shadow-lg"
          role="button"
          onClick={() => auth.signinRedirect()}
        >
          로그인
        </div>
      </div>
    </div>
  );
}

export default Introduce_navbar;
