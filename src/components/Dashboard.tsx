import { useEffect, useState } from "react";
import { type RegionFilter, type Country } from "../types";
import { StatsCard } from "./StatsCard";
import { CountryList } from "./CountryList";
import { CountryModal } from "./CountryModal";
import { FilterBar } from "./FilterBar";

export function Dashboard(){
 const [countries, setCountries] = useState<Country[]>([])
 const [loading, setLoading] = useState(true)
 const [error, setError] = useState('')
 const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)
 const [search, setSearch] = useState('')
 const [regionFilter, setRegionFilter] = useState<RegionFilter>('all')
 const load = async () =>{
    setLoading(true)
    setError('')
    try{
        const response = await fetch ('https://countries.dev/countries?fields=name,region,capital,population,flags,alpha3Code')
        if (!response.ok){
            throw new Error('Failed to fetch countries')
        }
        const data : Country[] = await response.json()
        setCountries(data)
    } catch(error){
        if (error instanceof Error){
            setError(error.message)}
    }finally{
        setLoading(false)
    }
 }
 useEffect (()=>{
    load()
 },[])

 const visibleCountries = countries.filter((c)=>c.name.toLowerCase().includes(search.toLowerCase())).filter((c)=>(
    regionFilter === 'all' ? true : c.region === regionFilter
 ))
 return(
    <div>
        <button disabled={loading} onClick={load}>{loading? 'loading' : 'Refresh'}</button>
        {loading ? 
            <p>Loading...</p> : error !== '' ? 
        <div>
            <p>Error: {error}</p>
            <button onClick={load}>Retry</button>
        </div>     
        :
        <div>
            <FilterBar search={search} region={regionFilter} onSearchChange={setSearch} onRegionChange={setRegionFilter} />
            <StatsCard filtered={visibleCountries} total={countries} />
            <CountryList countries={visibleCountries} onView={(country)=>setSelectedCountry(country)} />
            <CountryModal country={selectedCountry} onClose={()=>setSelectedCountry(null)} />
        </div>
        }
    </div>
 )
}