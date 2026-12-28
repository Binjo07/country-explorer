import type { Country } from "../types"

type ModalProps = {
    country: Country | null;
    onClose: () => void
}

export function CountryModal({country, onClose}: ModalProps){
    if (country === null){
        return null
    }

    return(
        <div className="modal-overlay" onClick={onClose}>
  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
    <button className="modal-close" onClick={onClose}>X</button>
    <img src={country.flags.svg} alt={country.name} />
    <h2>{country.name}</h2>
    <p>Capital: {country.capital ?? 'No capital'}</p>
    <p>Region: {country.region}</p>
    <p>Population: {country.population.toLocaleString()}</p>
  </div>
</div>
    )
}