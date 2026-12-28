export type Country = {
  name: string;
  capital?: string;
  region: string;
  population: number;
  flags: { png: string; svg: string };
  alpha3Code: string;
};

export type RegionFilter = 'all' | 'Africa' | 'Americas' | 'Asia' | 'Europe' | 'Oceania';