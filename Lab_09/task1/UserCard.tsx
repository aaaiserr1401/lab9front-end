import React from 'react';

interface User {
  name: string;
  age: number;
}

interface UserCardProps {
  user: User;
}

const UserCard: React.FC<UserCardProps> = React.memo(({ user }) => {
  console.log('Rendering UserCard');
  return (
    <div>
      <h2>User: {user.name}, Age: {user.age}</h2>
    </div>
  );
}, (prevProps, nextProps) => {
  return prevProps.user.name === nextProps.user.name && prevProps.user.age === nextProps.user.age;
});

export default UserCard;