"use client"

import React from 'react'
import { useState } from 'react'
import Link from 'next/link';

import { Poppins } from "next/font/google";

const poppins = Poppins({
    weight: ["100", "400", "700", "900"],
    subsets: ["latin"],
});

const Shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setgenerated] = useState("")


    const generate = () => {
        if (url.length > 1 && shorturl.length > 1) {


            const myHeaders = new Headers();
            myHeaders.append("Content-Type", "application/json");

            const raw = JSON.stringify({
                "url": url,
                "shorturl": shorturl
            });

            const requestOptions = {
                method: "POST",
                headers: myHeaders,
                body: raw,
                redirect: "follow"
            };

            fetch("/api/generate", requestOptions)
                .then((response) => response.json())
                .then((result) => {
                    setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
                    seturl("")
                    setshorturl("")
                    console.log(result)
                    alert(result.message)
                }
                )
                .catch((error) => console.error(error));
        }
    }

    return (
        <div className='mx-auto w-[50vw] bg-purple-100 my-16 p-8 rounded-lg'>
            <h1 className={`font-bold text-2xl ${poppins.className}`}>Generate your short URLs</h1>
            <div className='flex flex-col gap-5 my-5'>
                <input type="text" value={url} className='p-4 bg-white focus:outline-purple-300 rounded-lg' placeholder='Enter your URL' onChange={(e) => {
                    seturl(e.target.value)
                }} />
                <input type="text" value={shorturl} className='p-4 bg-white focus-within:outline-indigo-400 rounded-lg' placeholder='Enter your preferred short URL text' onChange={(e) => {
                    setshorturl(e.target.value)
                }} />
                <button onClick={generate} className='bg-purple-500 my-3 rounded-lg shadow-lg p-3  font-bold text-white '>Generate</button>
            </div>
            {generated && <>
                <span className='font-bold text-lg'> Your Link: </span>
                <div>
                    <Link target='_blank' href={generated}> {generated}</Link></div>
            </>
            }
        </div>
    )
}

export default Shorten