import React from "react";

export default function Layout(props) {
  const { children } = props;

  const header = (
    <header>
      <h1 className="text-gradient ">NextRep</h1>
      <p>
        <strong>The Best 30 Days Workout Program</strong>
      </p>
    </header>
  );

  const footer = (
    <footer>
      <p>
        Built by Ahmad Aman
        <br />
        Created with | HTML | Javascript | React.JS | Bootstrap | FantaCSS |
      </p>
    </footer>
  );

  return (
    <>
      {header}
      {children}
      {footer}
    </>
  );
}
