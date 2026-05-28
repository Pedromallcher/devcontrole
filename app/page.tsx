import Image from "next/image";
import hero from "@/assets/hero.svg"

export default function Home() {
  return (
    <main className="flex flex-col  items-center min-h-[calc(100vh-80px)] justify-center text-black bg-zinc-50 font-sans">
      <h2 className="font-medium text-2xl mb-2">Gerencie sua empresa</h2>
      <h1 className="font-bold text-3xl mb-8 text-blue-500 md:text-4xl ">Atendimento,clientes</h1>
      
        <Image
          className="max-w-sm md:max-w-md"
          src={hero}
          width={300}
       
          alt=""
        />
     
    </main>
  );
}
