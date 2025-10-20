import { useSearchParams } from "react-router-dom";

export default function SearchBar({ onSearch }:any) {
  const [searchParams, setSearchParams] = useSearchParams()

 const handleSearch = (query:string) => {
const timer = setTimeout(() => {
      searchParams.set('query',query)
      setSearchParams(searchParams)
    }, 500);
    return () => clearTimeout(timer);
 }

  return (
    <div>
      <input
      type="text"
      placeholder="Search tasks..."
      className="border outline-0 p-1 rounded min-w-[100px]"
      onChange={(e) => handleSearch(e.target.value)}
    />
    </div>
  );
}
