import React from 'react'

type FilterType = "all" | "expense" | "income";
interface FilterProps {
  filter: FilterType;
  setFilter: React.Dispatch<React.SetStateAction<FilterType>>;
}
const filters: FilterType[] = ["all", "expense", "income"];

const FilterTab = ({ filter, setFilter }: FilterProps) => {
  return (
    <div className='p-6 border-b border-zinc-800/50 bg-zinc-900/50'>
      <div className='flex space-x-1 bg-zinc-950/80 rounded-xl p-1 border border-zinc-800/50'>
        {filters.map((filtertype) => (
          <button 
            key={filtertype}
            onClick={() => setFilter(filtertype)}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium capitalize transition-all duration-200 ${
              filter === filtertype
                ? "bg-zinc-800 text-white shadow-sm border border-zinc-700/50"
                : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50"
            }`}
          >
            {filtertype === "all" ? "All Entries" : filtertype}
          </button>
        ))}
      </div>
    </div>
  )
}

export default FilterTab