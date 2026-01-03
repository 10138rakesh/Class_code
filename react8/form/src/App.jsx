import React, { useReducer } from "react";
import Form from "./form";
import MyContext from "./MyContext";

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [action.payload, ...state];

    case "DELETE":
      return state.filter((_, index) => index !== action.payload);

    default:
      return state;
  }
}

const App = () => {
  const [data, dispatch] = useReducer(reducer, []);

  function addData(item) {
    dispatch({ type: "ADD", payload: item });
  }

  function handleDelete(index) {
    dispatch({ type: "DELETE", payload: index });
  }

  return (
    <>
      <MyContext.Provider value={{ data, addData, handleDelete }}>
        <Form handleAdd={addData} />
      </MyContext.Provider>
    </>
  );
};

export default App;




