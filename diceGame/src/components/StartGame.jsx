import React from 'react'

const StartGame = () => {
  return (
    <container>
      <img src="images/dices.png" alt="" />
      <div>
        <h1>Dice Game</h1>
      </div>
      <button className='flex text-white py-2.5 px-4.5 bg-black rounded-[5px]'>Play Now</button>
    </container>
  )
}

export default StartGame
