import { data, useNavigate, useSearchParams } from "react-router";
import type { Route } from "./+types/home";
import { lazy, Suspense, useEffect, useState } from "react";
import type { LocationType } from "~/types/location.type";
import type { HelloType } from "~/types/hello.type";
import { getCoordsByCountry, getCountryByCoords, getIp, getLocation } from "~/services/geo.service";
import { getHello } from "~/services/hello.service";
import type { LatLngExpression } from "leaflet";
import type { CountryType } from "~/types/country.type";

const Map = lazy(() => import('~/components/Map'))

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Mapa | Olá Mundo" },
    { name: "description", content: "Olá usuário, qual sua lingua?" },
  ];
}

export default function Mapa() {
  const [userLocation, setLocation] = useState<LocationType | null>(null)
  const [selectedLocation, setSelectedLocation] = useState<CountryType>()
  const [greeting, setGreeting] = useState<HelloType | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [mapLoading, setMapLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [coords, setCoords] = useState<LatLngExpression | null>(null)

  const [searchParams] = useSearchParams()
  const userName = searchParams.get('name') ?? ''
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const ip = await getIp()
        const dataLocation = await getLocation(ip)
        const [dataHello, dataCoord] = await Promise.all([getHello(dataLocation.countryCode), getCoordsByCountry(dataLocation.countryCode)])
        setLocation(dataLocation)
        setGreeting(dataHello)
        setSelectedLocation(dataCoord)

        if (dataCoord) {
          setCoords(dataCoord.latlng)
        }
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message)
        } else {
          setError("Erro indefinido")
        }
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  async function handleMapClick(lat: number, lng: number) {
    try {
      setMapLoading(true)
      const countryCode = await getCountryByCoords(lat, lng)

      const [dataHello, dataCoord] = await Promise.all([
        getHello(countryCode),
        getCoordsByCountry(countryCode)
      ])

      setSelectedLocation(dataCoord)
      setGreeting(dataHello)
      setCoords([lat, lng])
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message)
      } else {
        setError("Erro ao clicar no mapa")
      }
    } finally {
      setMapLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="w-full h-screen bg-white/90 flex flex-col items-center justify-center gap-2">
        <p className="text-black font-semibold">Carregando informações...</p>
        <div role="status">
          <svg aria-hidden="true" className="w-8 h-8 text-gray-300 animate-spin fill-brand" viewBox="0 0 100 101" fill="purple" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
          </svg>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-8">
          <h1 className="text-8xl font-black text-black -rotate-2">
            OPS!
          </h1>

          <div className="border-4 border-black bg-red-300 p-6 max-w-md -rotate-1">
            <p className="text-xl font-black text-black mb-2">
              NÃO CONSEGUIMOS ACESSAR SUA LOCALIZAÇÃO
            </p>
            <p className="text-black font-semibold">
              Tivemos um problema ao requisitar sua localização ou a selecionada no mapa.
              Verifique as permissões do navegador ou tente novamente.
            </p>
          </div>

          <button
            onClick={() => navigate("/")}
            className="mt-4 px-10 py-3 bg-yellow-300 text-black font-black uppercase border-4 border-black hover:translate-x-1 hover:translate-y-1 active:translate-x-2 active:translate-y-2 transition-all duration-100 cursor-pointer"
          >
            ← Voltar
          </button>
        </div>
      </div>
    )
  }

  if (!loading && !error && userLocation && greeting) {
    return (
      <div className="w-full h-screen bg-white flex">
        <div className="w-1/2 h-full flex flex-col justify-center px-16 gap-8">
          <div>
            <h1 className="text-6xl font-black text-black leading-tight">
              {greeting.hello}, {userName}
            </h1>
            {userLocation.country !== selectedLocation?.name && (
              <p className="text-lg font-semibold text-red-500">
                Você esta cumprimentando em {selectedLocation?.name === 'Israel' ? "um estado ilegítimo" : "um país diferente do seu"}
              </p>
            )}
          </div>

          <div className="flex items-start gap-6">
            <div className="flex flex-col gap-6">
              <p className="text-lg font-semibold text-black mt-2">
                Dados da <span className="font-extrabold">sua</span> localização
              </p>
              <div className="border-4 border-black p-4 bg-red-300 w-fit rotate-1">
                <p className="text-sm font-bold">IP</p>
                <p className="text-2xl font-black">{userLocation.query}</p>
              </div>

              <div className="border-4 border-black p-4 bg-yellow-300 w-fit -rotate-1">
                <p className="text-sm font-bold">CIDADE</p>
                <p className="text-2xl font-black">{userLocation.city}</p>
              </div>

              <div className="border-4 border-black p-4 bg-blue-300 w-fit rotate-1">
                <p className="text-sm font-bold">{userLocation.country === "Israel" ? '"PAÍS"' : "PAÍS"}</p>
                <p className="text-2xl font-black">{userLocation.country}</p>
              </div>

              <div className="border-4 border-black p-4 bg-pink-300 w-fit -rotate-1">
                <p className="text-sm font-bold">FUSO</p>
                <p className="text-2xl font-black">{userLocation.timezone}</p>
              </div>
            </div>

            <div className="w-0.5 self-stretch bg-black ml-10"></div>

            {selectedLocation && (
              <div className="flex flex-col gap-6">
                <p className="text-lg font-semibold text-black mt-2">
                  Dados do <span className="font-extrabold">{selectedLocation.name === 'Israel' ? '"país"' : "país"}</span> selecionado
                </p>
                <div className="flex gap-4">
                  <div className="border-4 border-black p-4 bg-green-300 w-fit rotate-1">
                    <p className="text-sm font-bold">{selectedLocation.name === "Israel" ? 'ESTADO ILEGÍTIMO' : "PAÍS"}</p>
                    <p className="text-2xl font-black">{selectedLocation.name}</p>
                  </div>

                  <img
                    src={selectedLocation.flag}
                    alt="flag"
                    className="w-18 h-12 object-cover border-4 border-black -rotate-1"
                  />
                </div>

                <div className="border-4 border-black p-4 bg-purple-300 w-fit -rotate-1">
                  <p className="text-sm font-bold">CAPITAL</p>
                  <p className="text-2xl font-black">
                    {selectedLocation.capital ?? "N/A"}
                  </p>
                </div>

                <div className="border-4 border-black p-4 bg-orange-300 w-fit rotate-1">
                  <p className="text-sm font-bold">POPULAÇÃO</p>
                  <p className="text-2xl font-black">
                    {selectedLocation.population.toLocaleString()}
                  </p>
                </div>

                <div className="border-4 border-black p-4 bg-cyan-300 w-fit -rotate-1">
                  <p className="text-sm font-bold">CONTINENTE</p>
                  <p className="text-2xl font-black">
                    {selectedLocation.continents?.[0]}
                  </p>
                </div>
              </div>
            )}

          </div>

          <button
            onClick={() => navigate("/")}
            className="w-80 py-3 bg-purple-500 text-black font-black uppercase border-4 border-black hover:translate-x-1 hover:translate-y-1 active:translate-x-2 active:translate-y-2 transition-all duration-100 cursor-pointer"
          >
            ← Voltar
          </button>
        </div>

        <div className="w-1/2 h-full flex relative flex-col items-center justify-center gap-2 text-black">
          <p className="w-[80%] font-bold">Seleciona outro lugar no mapa para dizer {greeting.hello}</p>
          <div className="w-[80%] h-[80%] bg-green-300 border-4 border-black relative flex items-center justify-center text-black font-bold text-xl">

            <Suspense fallback={<p>Carregando mapa...</p>}>
              <div className={`absolute inset-0 transition-opacity duration-300 ${coords ? 'opacity-100' : 'opacity-0'}`}>
                <Map coords={coords ?? [0, 0]} onClick={handleMapClick} />
              </div>
            </Suspense>

            {mapLoading && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20">
                <svg className="w-12 h-12 animate-spin text-white" viewBox="0 0 100 101" fill="none">
                  <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor" />
                  <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill" />
                </svg>
              </div>
            )}

          </div>
        </div>
      </div>
    )
  }
}
