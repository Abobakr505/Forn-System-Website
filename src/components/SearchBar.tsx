
import React from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  placeholder?: string;
}

const SearchBar = ({ searchTerm, onSearchChange, placeholder = "ابحث عن شخص..." }: SearchBarProps) => {
  return (
    <div className="relative w-full max-w-md">
      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-500">
        <Search className="h-4 w-4" />
      </div>
      <Input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={placeholder}
        className="pl-10 bg-white/80 border-amber-600 focus:border-amber-400 focus:ring-amber-400 placeholder:text-amber-500"
      />
    </div>
  );
};

export default SearchBar;
