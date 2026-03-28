import { useNavigate } from "react-router";
import type { Route } from "./+types/home";
import { useEffect, useState } from "react";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Olá Mundo Login" },
    { name: "description", content: "Olá usuário, qual sua lingua?" },
  ];
}

export default function Home() {
  const [userName, setUserName] = useState<string>('')
  const [isDisabled, setIsDisabled] = useState<boolean>(true)

  const navigate = useNavigate()

  const onHandleNavigate = () => {
    const params = new URLSearchParams()
    params.set('name', userName)

    navigate(`/mapa?${params.toString()}`)
  }

  useEffect(() => {
    if (userName.length >= 2 && userName.trim() !== '') {
      setIsDisabled(false)
    } else {
      setIsDisabled(true)
    }
  }, [userName])

  return (
    <div className="w-full h-screen bg-white/90 gap-2 flex items-center justify-center flex-col">
      <div className="flex flex-col gap-2">
        <label
          className="text-black font-semibold w-max"
          htmlFor="userName"
        >
          Digite Seu nome
        </label>
        <input
          type="text"
          className="
            py-2 w-100 px-2 text-black border-2 border-black rounded-md
            focus:border-2 focus:outline-0 focus:border-purple-500 hover:border-blue-500 focus:rounded-none
            placeholder:text-gray-500 placeholder:italic transition-all duration-200
          "
          id='userName'
          placeholder="Ex.: Eduardo Lucas"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
        />
      </div>

      <button
        className="
          w-100 py-2 bg-purple-800 rounded-md border-2 border-purple-800 uppercase font-semibold cursor-pointer
          hover:rounded-none transition-all duration-200 hover:bg-purple-500 hover:border-purple-500
          disabled:bg-gray-500 disabled:border-gray-500 disabled:hover:rounded-md disabled:cursor-default
        "
        disabled={isDisabled}
        onClick={() => onHandleNavigate()}
      >
        Dizer Olá
      </button>
    </div>
  );
}
