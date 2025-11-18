import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import UserProfileCard from "./components/UserProfileCard.jsx";
import "./index.css";

function App() {
  return (
    <div>
      <Header />

      <div className="main-content">
        {/* Example user profile card */}
        <UserProfileCard
          name="Mercy Bandaru"
          role="Software Developer"
          profilePic="https://th.bing.com/th/id/R.652770b3c32192f966e6ccc212e0be80?rik=hSvLDqeIHlDANQ&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2f7%2f3%2f4%2f107082.jpg&ehk=0zFoiGqdbezjGDdWnQcUDB2Ywjy2QVRxBdruRIdfF40%3d&risl=&pid=ImgRaw&r=0"
        />
      </div>

      <Footer />
    </div>
  );
}

export default App;
