import type { Country } from "../types"
import { CountryCard } from "./CountryCard"

export type CountryListProps = {
    countries: Country[]
    onView: (country: Country) => void
}

export function CountryList({countries, onView}: CountryListProps){
    return(
<ul className="country-list">
  {countries.map((country) => (
    <CountryCard key={country.alpha3Code} country={country} onView={onView} />
  ))}
</ul>
    )
}