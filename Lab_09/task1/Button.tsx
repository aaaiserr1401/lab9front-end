import React from 'react';

interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = React.memo(({ onClick, children }) => {
  console.log('Rendering Button');
  return <button onClick={onClick}>{children}</button>;
});

export default Button;