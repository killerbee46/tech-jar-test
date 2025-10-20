import React from "react";
import Container from "./Container";
import Logo from "./Logo";
import { Link } from "react-router-dom";

const Navbar = () => {
    const menus = [
        {label:'Home', path:'/'},
        {label:'My Tasks', path:'/me'}
    ]
  return (
    <Container>
      <div className="h-full py-3 flex items-center justify-between">
        <Logo />
        <div className="flex gap-2.5">
            {
menus?.map((m)=> {
    return <Link className="text-white font-semibold text-lg" to={m?.path}>
{m?.label}
    </Link>
})
            }
        </div>
      </div>
    </Container>
  );
};

export default Navbar;
