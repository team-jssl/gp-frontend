import { useAuth } from "react-oidc-context";
import Introduce from "./Introduce.jsx";
import After_Login from "./After_Login.jsx";
import HiMind_Home from "./pages/Home/HiMind_Home.jsx"

function Home() {
  const auth = useAuth();

  if (auth.isAuthenticated) {
    return (
      <HiMind_Home></HiMind_Home>
    );
  }

  return (
   <Introduce></Introduce>
  );
}

export default Home;