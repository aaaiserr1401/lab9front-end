import React, { useState, useMemo, useCallback } from 'react';
import { FixedSizeList as List } from 'react-window';
import { Item } from './generateItems';

interface VirtualListProps {
  items: Item[];
}

const VirtualList: React.FC<VirtualListProps> = ({ items }) => {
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

  const renderItem = useCallback(({ index, style }: { index: number; style: React.CSSProperties }) => {
    const item = filteredItems[index];
    return (
      <div style={style}>
        {item.name} - {item.category}
      </div>
    );
  }, [filteredItems]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search by name or category"
        value={filter}
        onChange={handleFilterChange}
      />
      <List
        height={400}
        itemCount={filteredItems.length}
        itemSize={50}
        width={300}
      >
        {renderItem}
      </List>
    </div>
  );
};

export default VirtualList;