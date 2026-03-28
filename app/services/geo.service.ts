import type { CountryType, ReverseGeoResponse } from "~/types/country.type";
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
    const response = await fetch(`https://ipapi.co/${ip}/json/`);
    const data = await response.json();

    if (!data) {
      throw new Error("Não foi possível identificar a localização");
    }

    return {
      city: data.city,
      country: data.country_name,
      countryCode: data.country_code,
      region: data.region_code,
      regionName: data.region_name,
      query: data.ip,
      timezone: data.timezone,
      zip: data.postal
    }
  } catch (error) {
    if (error instanceof Error) {
      throw new Error("Erro ao buscar Localização: " + error.message);
    } else {
      throw new Error("Erro não identificado ao buscar Localização: " + error);
    }
  }
}

export async function getCoordsByCountry(cc: string): Promise<CountryType> {
  try {
    const response = await fetch(`https://restcountries.com/v3.1/alpha/${cc}`);
    const data = await response.json();

    if (!data) {
      throw new Error("País não encontrado");
    }

    const country = data[0];

    return {
      capital: country.capital?.[0] ?? "Desconhecido",
      latlng: country.latlng,
      population: country.population,
      continents: country.continents,
      name: country.name.common,
      flag: country.flags.svg
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error("Erro ao buscar GeoLocalização: " + error.message);
    } else {
      throw new Error(
        "Erro não identificado ao buscar GeoLocalização: " + error,
      );
    }
  }
}

export async function getCountryByCoords(
  lat: number,
  lng: number,
): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
    );
    const data: ReverseGeoResponse = await response.json();

    const countryCode = data.address?.country_code;

    if (!countryCode) {
      throw new Error("Não foi possível identificar o país");
    }

    return countryCode.toUpperCase();
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(
        "Erro ao buscar país pelas coordenadas: " + error.message,
      );
    } else {
      throw new Error("Erro desconhecido ao buscar país pelas coordenadas");
    }
  }
}
