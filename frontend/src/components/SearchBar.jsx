import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="flex items-center gap-3 bg-gray-800 px-4 py-2 rounded-md border border-gray-700 w-full">
      <Search size={18} className="text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search..."
        className="bg-transparent outline-none text-gray-200 w-full"
      />
    </div>
  );
}
