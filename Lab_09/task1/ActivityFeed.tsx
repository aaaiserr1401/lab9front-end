import React from 'react';

interface ActivityFeedProps {
  activities: string[];
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  console.log('Rendering ActivityFeed');
  return (
    <div>
      <h2>Activity Feed</h2>
      <ul>
        {activities.map((activity, index) => (
          <li key={index}>{activity}</li>
        ))}
      </ul>
    </div>
  );
};

export default ActivityFeed;