
import type { Country } from "../types"

type CountryCardProps = {
    country: Country
    onView: (country: Country) => void
}

export function CountryCard({country, onView}: CountryCardProps){
  
       
    return(
<li className="country-card">
  <h3>{country.name}</h3>
  <button className="btn" onClick={() => onView(country)}>View Details</button>
</li>
    )


}
