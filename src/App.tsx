import React from 'react';
import { generateItems } from '../Lab_09/task2/generateItems';
import VirtualList from '../Lab_09/task2/VirtualList';
import RegularList from '../Lab_09/task2/RegularList';

const items = generateItems(10000);

function App() {
  return (
    <div style={{ display: 'flex' }}>
      <div>
        <h2>Virtual List</h2>
        <VirtualList items={items} />
      </div>
      <div>
        <h2>Regular List</h2>
        <RegularList items={items} />
      </div>
    </div>
  );
}

export default App;
