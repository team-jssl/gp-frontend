import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "react-oidc-context";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import store from "./store.js";

import fs from 'node:fs'

// ID: team.jssl.gp@gmail.com
// PW: LqoTc&4zqgcJwcye9^wi

const hasCertFiles =
  fs.existsSync('./cert/localhost.key') &&
  fs.existsSync('./cert/localhost.crt')

const cognitoAuthConfig = {
  authority:
    "https://cognito-idp.ap-northeast-2.amazonaws.com/ap-northeast-2_hNEaaR4x3",
  client_id: "52cd73hi67cb3a86kl0e6gqgov",
  /* merge할때 : 위 주석 제거 , test할때 : 아래 주석 제거 */
  //redirect_uri: "https://gp.jssl.kr/",
  //redirect_uri: "http://localhost:5173/",


  // https로 하면 깃에 업로드가 안돼서, 임시로 http로 바꿔서 올림. https로 작업할거면 나중에 1) 'https:'로 바꾸고 2) cert에 localhost.crt / localhost.key를 추가하기
  silent_redirect_uri: hasCertFiles ? "https://gp.jssl.kr/" : "http://gp.jssl.kr/",
  //silent_redirect_uri: "http://localhost:5173/",

  response_type: "code",
  scope: "email openid profile",
  automaticSilentRenew: true,
  silentRequestTimeoutInSeconds: 120,
};



createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <AuthProvider {...cognitoAuthConfig}>
        <App />
      </AuthProvider>
    </Provider>
  </StrictMode>
);
