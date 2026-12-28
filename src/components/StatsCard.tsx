import type { Country } from "../types"

export type StatsCardProps = {
    total: Country[]
    filtered: Country[]
}

export function StatsCard({total, filtered}: StatsCardProps){
    const totalCountries = total.length
    const filteredCount = filtered.length
    const totalPopulation = total.reduce((acc, item)=> {
       return acc + item.population
    },0)
    const filteredPopulation = filtered.reduce((acc, item)=> {
        return acc + item.population
     },0)
    const filteredRegions = new Set(filtered.map(c=> c.region)).size
    const regionsCount = new Set(total.map(c=> c.region)).size
    const totalRegions = new Set(total.map(c=> c.region)).size
    return(
<div className="stats-row">
  <div className="stat-card">
    <strong>{filteredCount}</strong>
    {filteredCount !== totalCountries && (
      <span className="stat-total">of {totalCountries}</span>
    )}
    <span className="stat-label">Countries</span>
  </div>
  <div className="stat-card">
    <strong>{filteredPopulation.toLocaleString()}</strong>
    {filteredPopulation !== totalPopulation && (
      <span className="stat-total">of {totalPopulation.toLocaleString()}</span>
    )}
    <span className="stat-label">Population</span>
  </div>
  <div className="stat-card">
    <strong>{filteredRegions}</strong>
    {filteredRegions !== totalRegions && (
      <span className="stat-total">of {totalRegions}</span>
    )}
    <span className="stat-label">Regions</span>
  </div>
</div>
        
    )
}