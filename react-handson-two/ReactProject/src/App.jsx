import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import authService from "./lib/auth";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import "./App.css";
import { Outlet } from "react-router";
import { logout } from "./features/blog/authSlice";
function App() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  const getUser = async () => {
    try {
      const userData = await authService.getCurrentUser();
      if (userData) {
        dispatch(login({ userData }));
      } else {
        dispatch(logout());
      }
    } catch (error) {
      console.log("error occured !!", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUser();
  }, []);
  if (loading) {
    return <h3>Loading...</h3>;
  }
  return (
    <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
      <div className="w-full block">
        <Header />
        <main>
          <Outlet />{" "}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
