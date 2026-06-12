import Image from "next/image";
import Link from "next/link";


import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["100", "400", "700", "900"],
  subsets: ["latin"],
});

export default function Home() {
  return (
    <>
      <main className="bg-purple-100">
        <section className="grid grid-cols-2 h-[50vh]">
          <div className=" flex flex-col gap-4 items-center justify-center">
            <p className={`text-3xl font-bold ${poppins.className}`}>

              The best URL shortener in the market
            </p>
            <p className="px-25 text-center">
              We are the most straight forward URl shortener in the world. No need to give your details, or data to do your task....
            </p>

             <div className='flex gap-3 text-white justify-start'>
                   <Link href="/shorten"> <button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold'>Try Now</button></Link>
                   <Link href="/github"> <button className='bg-purple-500 rounded-lg shadow-lg p-3 py-1 font-bold'>GitHub</button></Link>
                </div>
            

          </div>
          <div className=" flex justify-start relative">
            <Image alt="imageeeee" src={"/bear.png"} fill={true} />
          </div>
         
        </section>
      </main>
    </>
  )
}
