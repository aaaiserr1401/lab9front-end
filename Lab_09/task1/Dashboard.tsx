import React, { useState, useEffect, useCallback } from 'react';
import UserCard from './UserCard';
import AnalyticsChart from './AnalyticsChart';
import ActivityFeed from './ActivityFeed';
import Button from './Button';

const Dashboard: React.FC = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setCount(c => c + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleIncrement = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  const user = { name: 'John', age: 30 };
  const data = [1, 2, 3, 4, 5];
  const activities = ['Logged in', 'Updated profile', 'Posted a comment'];

  console.log('Rendering Dashboard');

  return (
    <div>
      <h1>Dashboard - Count: {count}</h1>
      <Button onClick={handleIncrement}>Increment</Button>
      <UserCard user={user} />
      <AnalyticsChart data={data} />
      <ActivityFeed activities={activities} />
    </div>
  );
};

export default Dashboard;