// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BNPL from "./pages/BNPL";
import Marketplace from "./pages/Marketplace";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Lending from "./pages/Lending";
import Loan from "./pages/Loan";
import Profile from "./pages/Profile";

const routes = {
  "/": Home,
  "/about": About,
  "/contact": Contact,
  "/bnpl": BNPL,
  "/marketplace": Marketplace,
  "/login": Login,
  "/signup": Signup,
  "/lend": Lending,
  "/loan": Loan,
  "/profile": Profile
};

export default function App() {
  const [path, setPath] = React.useState(window.location.pathname);

  React.useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = (to) => {
    if (to === path) return;
    window.history.pushState({}, "", to);
    setPath(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const PageComponent = routes[path] || Home;
  // render the selected page as a component and pass navigate
  return (
    <div className="app-root">
      <Navbar navigate={navigate} />
      <main className="page-container">
        <PageComponent navigate={navigate} />
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} Vaultara</footer>
    </div>
  );
}
