import React from "react";
import { useState } from "react";
import { useAuth } from "react-oidc-context";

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
    <nav className="p-1 shadow bg-neutral-500 dark:bg-gray-900">
      <div className="flex justify-end p-1 dark:bg-gray-900">
        <div 
        className="relative bg-neutral-50 border-2 border-neutral-600 rounded px-4 py-2 inline cursor-pointer text-2xl font-bold before:bg-neutral-900 hover:rounded-b-none before:absolute before:-bottom-0 before:-left-0  before:block before:h-[4px] before:w-full before:origin-bottom-right before:scale-x-0 before:transition before:duration-300 before:ease-in-out hover:before:origin-bottom-left hover:before:scale-x-100"
        onClick={() => auth.signinRedirect()}
        >
          Sign up
        </div>
      </div>
    </nav>
  );
}

export default Introduce_navbar;
