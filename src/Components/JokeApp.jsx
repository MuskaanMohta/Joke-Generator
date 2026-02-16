import React, { useEffect, useState } from 'react'
import "./JokeApp.css"
function JokeApp() {
    const[joke, setJoke]=useState("");
    const[setup,setSetup]=useState("");
    const[delivery,setDelivery]=useState("");
    
    //Function to fetch jokes from api using async await
    const getJoke=async ()=>{
        const res = await fetch("https://sv443.net/jokeapi/v2/joke/Programming");
        const data = await res.json();

        //Reset all previous values to blank 
        setJoke("");
        setDelivery("");
        setSetup("");

        if(data.type==="single"){
            setJoke(data.joke);
        }else{
            setSetup(data.setup);
            setDelivery(data.delivery);
        }
    };
    useEffect(()=>{
        getJoke();
    },[]);
    return (
        <div className='container'>
            <h1 className='heading'><strong>Random Jokes</strong></h1>
            <div className='joke-box'>
                {joke && <p>{joke}</p>}
                {setup && (
                    <>
                        <p><strong>{setup}</strong></p>
                        <p>{delivery}</p>
                    </>
                )}
            </div>
            <button onClick={getJoke}>Get Joke</button>
        </div>
  )
}

export default JokeApp
