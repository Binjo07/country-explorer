import type { RegionFilter } from "../types";

export type FilterProps = {
    search : string;
    region: RegionFilter;
    onSearchChange: (value: string) => void;
    onRegionChange: (region: RegionFilter) => void
}

export function FilterBar({search, region, onSearchChange, onRegionChange}: FilterProps){
    return(
        <div className="filter-bar">   
            <input value={search} onChange={(e)=>onSearchChange(e.target.value)} placeholder="Search countries..." />
            <button className={`btn ${region === 'all' ? 'btn-active' : ''}`} onClick={()=>onRegionChange('all')}>All</button>
            <button className={`btn ${region === 'Africa' ? 'btn-active' : ''}`} onClick={()=>onRegionChange('Africa')}>Africa</button>
            <button className={`btn ${region === 'Americas' ? 'btn-active' : ''}`} onClick={()=>onRegionChange('Americas')}>Americas</button>
            <button className={`btn ${region === 'Asia' ? 'btn-active' : ''}`} onClick={()=>onRegionChange('Asia')}>Asia</button>
            <button className={`btn ${region === 'Europe' ? 'btn-active' : ''}`} onClick={()=>onRegionChange('Europe')}>Europe</button>
            <button className={`btn ${region === 'Oceania' ? 'btn-active' : ''}`} onClick={()=>onRegionChange('Oceania')}>Oceania</button>
        </div>
    )
}