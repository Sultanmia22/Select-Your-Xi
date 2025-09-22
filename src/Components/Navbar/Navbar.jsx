import React from "react";
import navImg from '../../assets/logo.png'
import dolarImg from '../../assets/Currency.png'
const Navbar = ({availableBalance}) => {
  return (

    <div>
      <div class="navbar max-w-[1200px] mx-auto ">

        <div class="flex-1">
          <a class="btn btn-ghost text-xl">
            <img src={navImg} alt="" />
          </a>
        </div>

        <div class="flex items-center">
          <span className="mr-2">{availableBalance}</span>
          <span className="mr-2">Coin</span>
          <img className="mr-2" src={dolarImg} alt="" />
        </div>
        
      </div>
    </div>

  );
};

export default Navbar;
