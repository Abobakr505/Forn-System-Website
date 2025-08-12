
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface FilterOptionsProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const FilterOptions = ({ activeFilter, onFilterChange }: FilterOptionsProps) => {
  const filters = [
    { key: 'all', label: 'الكل', icon: '👥' },
    { key: 'with-phone', label: 'لديهم هواتف', icon: '📞' },
    { key: 'with-debt', label: 'لديهم مديونية', icon: '💰' },
    { key: 'large-families', label: 'عائلات كبيرة (5+ أفراد)', icon: '👨‍👩‍👧‍👦' },
    { key: 'high-flour', label: 'استهلاك دقيق عالي', icon: '🌾' }
  ];

  return (
    <Card className="mb-6 border-amber-200 bg-white/60 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-amber-800 flex items-center gap-2">
          <span>🔍</span>
          تصفية النتائج
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <Button
              key={filter.key}
              variant={activeFilter === filter.key ? "default" : "outline"}
              size="sm"
              onClick={() => onFilterChange(filter.key)}
              className={`flex items-center gap-2 transition-all duration-200 ${
                activeFilter === filter.key
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                  : 'border-amber-300 text-amber-700 hover:bg-amber-50'
              }`}
            >
              <span>{filter.icon}</span>
              {filter.label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default FilterOptions;
