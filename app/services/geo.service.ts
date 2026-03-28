import type { LocationType } from "~/types/location.type";

export async function getIp(): Promise<string> {
  try {
    const response = await fetch("https://api.ipify.org?format=json");
    const data: { ip: string } = await response.json();
    return data.ip;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error("Erro ao buscar IP:" + error.message);
    } else {
      throw new Error("Erro não identificado ao buscar Localização: " + error);
    }
  }
}

export async function getLocation(ip: string): Promise<LocationType> {
  try {
    const response = await fetch(`http://ip-api.com/json/${ip}`);
    const data: LocationType = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error("Erro ao buscar Localização: " + error.message);
    } else {
      throw new Error("Erro não identificado ao buscar Localização: " + error);
    }
  }
}
