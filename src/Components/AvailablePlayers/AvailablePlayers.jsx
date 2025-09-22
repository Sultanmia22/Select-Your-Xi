import React, { use } from "react";
import PlayerCard from "../PlayerCard/PlayerCard";
const AvailablePlayers = ({ playersPromise, setAvailableBalance,availableBalance,purchasedPlayers,setPurchasedPlayers }) => {
  const playersData = use(playersPromise);
  console.log(playersData)
  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* CARD */}
        
        {
        playersData.map(players => <PlayerCard

           players={players}
           setAvailableBalance={setAvailableBalance}
           availableBalance={availableBalance} 
          purchasedPlayers={purchasedPlayers}
          setPurchasedPlayers={setPurchasedPlayers}
        ></PlayerCard>)
        }
    
    </div>
  );
};

export default AvailablePlayers;
