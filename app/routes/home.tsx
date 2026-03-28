import { useNavigate } from "react-router";
import type { Route } from "./+types/home";
import { useEffect, useState } from "react";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Olá Mundo" },
    { name: "description", content: "Olá usuário, qual sua lingua?" },
  ];
}

export default function Home() {
  const [userName, setUserName] = useState<string>('');
  const [isDisabled, setIsDisabled] = useState<boolean>(true);
  const navigate = useNavigate();

  const onHandleNavigate = () => {
    const params = new URLSearchParams();
    params.set('name', userName);
    navigate(`/mapa?${params.toString()}`);
  };

  useEffect(() => {
    setIsDisabled(userName.trim().length < 2);
  }, [userName]);

  return (
    <div className="w-full h-screen bg-white/90 flex flex-col items-center justify-center gap-6">

      <h1 className="text-6xl font-black text-black -rotate-2 mb-6">
        Olá Mundo!
      </h1>

      <div className="flex flex-col gap-4">
        <label
          className="text-black font-black w-max"
          htmlFor="userName"
        >
          Digite seu nome
        </label>

        <input
          type="text"
          id="userName"
          placeholder="Ex.: Eduardo Lucas"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="
            border-4 border-black bg-yellow-300 text-black font-bold px-4 py-3
            placeholder:italic placeholder:text-gray-500
            focus:outline-none focus:border-purple-500 hover:border-purple-500
            transition-all duration-200
          "
        />
      </div>

      <button
        disabled={isDisabled}
        onClick={onHandleNavigate}
        className={`
          px-12 py-3 text-black font-black uppercase border-4 
          ${isDisabled ? 'bg-gray-400 border-gray-400 cursor-not-allowed' : 'bg-purple-500 border-black cursor-pointer'}
          hover:translate-x-1 hover:translate-y-1 active:translate-x-2 active:translate-y-2
          transition-all duration-100
        `}
      >
        Dizer Olá
      </button>
    </div>
  );
}