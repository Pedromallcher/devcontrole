'use client'

import Link from "next/link"
import { FiUsers , FiLogOut , FiLoader , FiLock } from "react-icons/fi";
import { signIn , signOut , useSession } from "next-auth/react";





export  function Header() { 


  const {status , data} = useSession();

  console.log(status)

  async function handleLogin(){
    await signIn();
  
  }

  async function HanldeLogout() {
    await signOut();
    
  }


    return (
      <header className="w-full flex items-center px-2 py-4 bg-white h-20 text-black">
        <div className="flex items-center justify-between w-full px-4">
          <div>
            <Link href="/">
              <h1 className="font-bold text-2xl pl-1 hover:tracking-widest duration-300">
                <span className="text-blue-500">DEV</span>CONTROLE
              </h1>
            </Link>
          </div>
          {status === "loading"&&(
          <button className="animate-spin">
            <FiLoader size={26} color="blue" />
          </button>
          )}
          
          {status === "unauthenticated" &&(
          <button onClick={handleLogin}>
            <FiLock size={26} color="blue" />
          </button>
          )}
          {status === "authenticated" && (
            <div className="flex items-center gap-3 text-[27px] hover:">
              <Link href="/dashboard">
                <FiUsers className="hover:text-blue-500" />
              </Link>
              <button onClick={HanldeLogout} >
                <FiLogOut className="hover:text-red-500" />
              </button>
            </div>
          )}
        </div>
      </header>
    );
    
}