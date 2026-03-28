export type CountryType = {
  capital: string;
  latlng: [number, number];
  population: number
  continents: string[]
  name: string
  flag: string
};

export type ReverseGeoResponse = {
  address?: {
    country_code?: string;
  };
};
