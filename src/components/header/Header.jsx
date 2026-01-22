import React from "react";
import { Container, Logo, LogOutBtn } from "..";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const authStatus = useSelector((state) => {
    return state.auth.status;
  });

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      // agar user logout ha to staute huwa false, aur !authStatus kr k active hogya true
      active: !authStatus,
    },
    {
      name: "SignUp",
      slug: "/signup",
      // agar user logout ha to staute huwa false, aur !authStatus kr k active hogya true
      active: !authStatus,
    },
    {
      name: "All Post",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    },
  ];
  return (
    <Container>
      <header className="py-3 shadow bg-gray-500">
        <nav className="flex">
          <div className="mr-4">
            <Link to="/">
              <Logo width="70" />
            </Link>
          </div>

          <ul className="flex ml-auto">
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
                    onClick={() => navigate(item.slug)}
                  >
                    {item.name}
                  </button>
                </li>
              ) : null,
            )}
            {authStatus && (
              <li>
                <LogOutBtn />
              </li>
            )}
          </ul>
        </nav>
      </header>
    </Container>
  );
}

export default Header;
