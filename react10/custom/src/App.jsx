import React, { useState } from 'react'
import [useState] from 'react'

const App = () => {
  const [count, setCount] = useState(initialValue);

  return (
    <div>
      <p>Count:{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  )
}

export default App
