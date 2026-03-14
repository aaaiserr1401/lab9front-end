export interface Item {
  id: number;
  name: string;
  category: string;
}

export const generateItems = (count: number = 10000): Item[] => {
  const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'];
  const items: Item[] = [];
  for (let i = 0; i < count; i++) {
    items.push({
      id: i,
      name: `Item ${i}`,
      category: categories[i % categories.length],
    });
  }
  return items;
};