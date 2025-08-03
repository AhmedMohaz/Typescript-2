import React, { Component } from 'react';
interface CounterProps {}


interface CounterState {
  count: number;
}

// Step 3: Extend the class using the interfaces
class Counter extends Component<CounterProps, CounterState> {
  // Step 4: Initialize state using the typed interface
  state: CounterState = {
    count: 0,
  };

  // Step 5: Method to increment the counter
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  // Step 6: Render the UI
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
