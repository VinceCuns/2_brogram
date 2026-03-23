import { Children } from "react";

export default function Layout(props) {
  const { children } = props;
  const header = (
    <header>
      <h1 className="text-gradient">The Brogram</h1>
      <p>
        <strong>The 30 Simple Workouts Program</strong>
      </p>
    </header>
  );
  const footer = (
    <footer>
      <p>
        Built by{" "}
        <a target="_blank" href="https://www.imcvas.com">
          Vincent Cunanan
        </a>
        <br />
        Styled with{" "}
        <a target="_blank" href="https://www.fantacss.smoljames.com">
          FantaCSS
        </a>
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
