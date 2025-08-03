import React from 'react';
interface GreetingProps {
  name: string; // the component expects a string called 'name'
}
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
