import React from 'react';
import deleteImg from '../../assets/delete.png'
const SelectedCard = ({player,removePlayers}) => {
 console.log(player)
    //! Remove Function 
    const handleRemove = () => {
        removePlayers(player)
    }

    return (
        <div>
             <div className='border-2 border-gray-300 flex justify-between items-center p-3 rounded-xl'>

                {/* LEFT DIV */}
                <div className='flex items-center'>  
                    <img src={player.player_image} alt="" className='w-[50px] h-[50px] rounded-xl ' />
                    <div className='ml-2'>
                        <h1 className='text-xl font-bold'>{player.player_name}</h1>
                        <p>{player.playing_role}t</p>
                    </div>
                </div>

                {/* RIGHT DIV */}
                <div>
                   <img onClick={handleRemove} src={deleteImg} alt="" />
                </div>

            </div>
        </div>
    );
};

export default SelectedCard;