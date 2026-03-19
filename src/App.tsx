import './App.css'
import Home from "./components/Home.tsx";
import Navbar from "./components/Navbar.tsx";
import {useAuth} from "./context/AuthContext.tsx";
import Login from "./components/Login.tsx";

function App() {

    const { isAuthenticated }: any = useAuth();

    if (!isAuthenticated) {
        return <Login />;
    }

  return (
    <div className="App">
        <Navbar />
        <Home />
    </div>
  )
}

export default App
