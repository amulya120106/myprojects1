import React,{useState,useEffect}from'react';
function DogsApp()
{
    let[dogImage,setDogImage]=useState(null)
    useEffect(()=>{
        fetch("http//dog.ceo/api/breds/image/random").then(response=>response.json()).then(data=>setDogImage(DataTransfer.message))},[])
        return(
            <div>
                {DogImage&&<img src={dogImage}alt="Random Images of Dogs Breeds"/>}</div>
        );
    }
    export default DogsApp;