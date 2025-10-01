import React from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/hero-section/HeroSection";
import InfoSection from "../components/InfoSection";
import NowPlayingSwiper from "../components/now-playing-swiper/NowPlayingSwiper";
import ListRankingHome from "../components/list-ranking-home/ListRankingHome";
import "./css/HomePage.css";
import { Link } from "react-router-dom";
import TrailerRankingHome from "../components/trailer-movie-ranking/TrailerMovieRanking";
import Footer from "../components/footer/Footer";

const HomePage = () => {
  return (
    <div className="home-page">
      <Navbar />

      <HeroSection />

      <NowPlayingSwiper />

      <TrailerRankingHome />

      <ListRankingHome />

      <InfoSection />

      <div className="auth-buttons">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/register">
          <button>Register</button>
        </Link>
      </div>

      <Footer />
    </div>
  );
};

export default HomePage;
