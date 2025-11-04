import React from "react";
import Header from "./header";
import Footer from "./../footer";   // Capital F for component

function Layout({ children }) {
  return (
    <>
      <Header />
      <div>{children}</div>
      <Footer />   {/* Correct component usage */}
    </>
  );
}

export default Layout;
