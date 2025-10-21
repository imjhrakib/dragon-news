import React from "react";
import { Outlet } from "react-router";
import Header from "../components/Header/Header";
import LatestNews from "../components/LatestNews/LatestNews";
import Navbar from "../components/Navbar/Navbar";
import LeftAside from "../components/HomeLayout/LeftAside/LeftAside";
import RightAside from "../components/HomeLayout/LeftAside/RightAside";

const HomeLayout = () => {
  return (
    <div>
      <header className="w-11/12 mx-auto my-3">
        <Header></Header>
        <section>
          <LatestNews></LatestNews>
        </section>
        <nav>
          <Navbar></Navbar>
        </nav>
      </header>
      <main className="w-11/12 mx-auto gap-5 grid grid-cols-12 my-5">
        <aside className="left_aside col-span-3 sticky top-0 h-fit">
          <LeftAside></LeftAside>
        </aside>
        <section className="main_content col-span-6">
          <Outlet />
        </section>
        <aside className="right_aside col-span-3 sticky top-0 h-fit">
          <RightAside></RightAside>
        </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
