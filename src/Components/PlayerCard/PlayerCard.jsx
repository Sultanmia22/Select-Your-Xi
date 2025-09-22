import React, { useState } from "react";
import userImg from "../../assets/user-1.png";
import flagImg from "../../assets/report-1.png";

const PlayerCard = ({ players, setAvailableBalance, availableBalance,purchasedPlayers,setPurchasedPlayers}) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleSelected = (playerData) => {

    const playersPrice = parseInt(playerData.price_usd);
    if (availableBalance < playersPrice) {
      alert("Not Enoguth Coins");
      return;
    } else {
      setIsSelected(true),
        setAvailableBalance(availableBalance - playerData.price_usd);
        setPurchasedPlayers([...purchasedPlayers,playerData])
    }

  };

  return (
    <div>
      <div class="card bg-base-100  shadow-sm p-4 ">
        <figure>
          <img
            className="w-fu h-[300px] object-cover "
            src={players.player_image}
            alt="Shoes"
          />
        </figure>
        <div class="mt-4">
          <div className="flex">
            <img src={userImg} alt="" />
            <h2 class="card-title ml-2"> {players.player_name} </h2>
          </div>

          <div className="flex justify-between items-center mt-4 border-b-1 pb-2 border-gray-300 ">
            <div className="flex items-center  ">
              <img className="w-[20px] h-[20px] " src={flagImg} alt="" />
              <span className="ml-2"> {players.country} </span>
            </div>
            <button className="btn">Alrounder</button>
          </div>

          <div className="flex justify-between font-bold mt-4 ">
            <span>Rating</span>
            <span> {players.rating} </span>
          </div>

          <div className="flex justify-between mt-4 ">
            <span className="font-bold"> {players.bat_style}-Bat</span>
            <span className="text-[#131313]  ">{players.ball_style}-Bowl</span>
          </div>

          <div class="card-actions flex justify-between items-center mt-4 ">
            <p className="font-bold">
              Price: <span>$</span>
              {players.price_usd} USD
            </p>
            <button
              disabled={isSelected}
              onClick={() => handleSelected(players)}
              class="btn"
            >
              {" "}
              {isSelected ? "Selected" : "Choose Player"}{" "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
