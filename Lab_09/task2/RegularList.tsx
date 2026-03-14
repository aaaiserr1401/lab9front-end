import React, { useState, useMemo, useCallback } from 'react';
import { Item } from './generateItems';

interface RegularListProps {
  items: Item[];
}

const RegularList: React.FC<RegularListProps> = ({ items }) => {
  const [filter, setFilter] = useState('');

  const filteredItems = useMemo(() => {
    return items.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase()) ||
      item.category.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);

  const handleFilterChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(e.target.value);
  }, []);

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name or category"
        value={filter}
        onChange={handleFilterChange}
      />
      <div style={{ height: 400, overflow: 'auto' }}>
        {filteredItems.map(item => (
          <div key={item.id} style={{ height: 50 }}>
            {item.name} - {item.category}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RegularList;