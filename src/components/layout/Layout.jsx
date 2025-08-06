import { Link } from "react-router-dom";

import classes from "./Layout.module.css";

function Layout(props) {
  const path = window.location.pathname;

  return (
    <div className={classes.app}>
      <nav className={classes.nav}>
        <div className={classes.brand}>
          <h3>Brand Name</h3>
        </div>
        <div className={classes.menu}>
          <ul>
            <li>
              <Link
                to="/"
                className={
                  path === "/" ? classes.navActiveItem : classes.navItem
                }
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={
                  path === "/about" ? classes.navActiveItem : classes.navItem
                }
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/help"
                className={
                  path === "/help" ? classes.navActiveItem : classes.navItem
                }
              >
                Help
              </Link>
            </li>

            <li>
              <Link
                to="/clock"
                className={
                  path === "/clock" ? classes.navActiveItem : classes.navItem
                }
              >
                Clock
              </Link>
            </li>

            <li>
              <Link
                to="/tasks"
                className={
                  path === "/tasks" ? classes.navActiveItem : classes.navItem
                }
              >
                Tasks
              </Link>
            </li>

            <li>
              <Link
                to="/form"
                className={
                  path === "/form" ? classes.navActiveItem : classes.navItem
                }
              >
                Form
              </Link>
            </li>

            <li>
              <Link
                to="/form2"
                className={
                  path === "/form2" ? classes.navActiveItem : classes.navItem
                }
              >
                Form2
              </Link>
            </li>

          </ul>
        </div>
      </nav>
      <main className={classes.main}>{props.children}</main>
      <footer className={classes.footer}>
        <h3>Footer</h3>

        <ul>
          <li>Footer Link One</li>
          <li>Footer Link Two</li>
          <li>Footer Link Three</li>
        </ul>
      </footer>
    </div>
  );
}

export default Layout;
