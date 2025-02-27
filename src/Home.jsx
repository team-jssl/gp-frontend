import { useAuth } from "react-oidc-context";
import Introduce from "./Introduce.jsx";
import After_Login from "./After_Login.jsx";

function Home() {
  const auth = useAuth();

  if (auth.isAuthenticated) {
    return (
      <After_Login></After_Login>
    );
  }

  return (
   <Introduce></Introduce>
  );
}

export default Home;
