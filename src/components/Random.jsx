import axios from 'axios';
import React, { useEffect } from 'react'
import { useState } from 'react';
import Spinner from './Spinner';
import useGif from '../hooks/useGif';


const API_KEY = import.meta.env.VITE_GIPHY_API_KEY;


const Random = () => {
    // const [gif, setGif] = useState('');
    // const[loading, setLoading] = useState(false);

    // async function fetchData() {
    //     setLoading(true);
    //     const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
    //     const {data}= await axios.get(url);
    //     const imageSource = data.data.images.downsized_large.url;
    //     console.log(imageSource);
    //     setGif(imageSource);
    //     setLoading(false);
    // }

    // useEffect(() => {
    //     fetchData();
    // }, []); 
    
    const {gif, loading, fetchData} = useGif();
  return (
    <div className='w-1/2  bg-green-500 rounded-lg border-2 border-black 
    flex flex-col items-center mt-[15px] gap-y-5'>
        <h1 className='mt-[15px] text-2xl underline uppercase font-bold'>A Random Gif</h1>

        {
            loading ? <Spinner /> : <img src={gif} width="450" />
        }

        <button onClick={() => fetchData()}
        className='w-10/12 bg-[#C4F2D3] text-lg py-2 rounded-lg mb-[20px]'>
            Generate Gif
        </button>

    </div>

  )
}

export default Random