import "./App.css";

import AvailablePlayers from "./Components/AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./Components/SelectedPlayers/SelectedPlayers";
import Navbar from "./Components/Navbar/Navbar";
import { Suspense, useState } from "react";

//! Fetch API 
const fetchPlayers = async () => {
  const res = await fetch("/player.json")
  return res.json()
}
const playersPromise = fetchPlayers()

function App() {
const [toggle,setToggle] = useState(true)

//! Balance manage useState 
const [availableBalance,setAvailableBalance] = useState(6000000)

//! Manage Selected Players useState 
const [purchasedPlayers,setPurchasedPlayers] = useState([])

//! Remove Function 
const removePlayers = (p) => {
  const filteredPlayerData = purchasedPlayers.filter(ply => ply.player_name != p.player_name) 
  setPurchasedPlayers(filteredPlayerData)
}

  return (
    <>
    <Navbar availableBalance={availableBalance}></Navbar>

    <div className=" max-w-[1200px] mx-auto flex justify-between items-center mt-8 mb-5 ">
      <h1 className="font-bold text-2xl"> {toggle===true ? 'Available Players' : `Selected Players(${purchasedPlayers.length}/6)`} </h1>
      <div>
        <button onClick={()=> setToggle(true)} className={`py-2 px-5 border-2 border-gray-100 rounded-l-2xl border-r-0 ${toggle ===true ? "bg-[#E7FE29]" : " "} font-bold cursor-pointer`} >Available</button>
        <button onClick={()=> setToggle(false)} className={`py-2 px-5 border-2 border-gray-100 rounded-r-2xl border-l-0 ${toggle ===false ? "bg-[#E7FE29]" : " "} font-semibold text-[#131313] cursor-pointer `} >Selected {purchasedPlayers.length} </button>
      </div>
    </div>

    {
      toggle === true ? 
       <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>

      <AvailablePlayers

       playersPromise={playersPromise} 
       setAvailableBalance={setAvailableBalance}
       availableBalance={availableBalance} 
      purchasedPlayers={purchasedPlayers}
      setPurchasedPlayers={setPurchasedPlayers}
      ></AvailablePlayers>

    </Suspense>  : 

    <SelectedPlayers
     purchasedPlayers={purchasedPlayers}
     removePlayers={removePlayers}
    >
    </SelectedPlayers>

    }
  
    </>
  );
}

export default App;
