import React, { useState } from 'react';
import MyContext from './MyContext';
import Form from './Form';

const App = () => {

    const [data, setData] = useState([]);

    function handleAdd(e) {
        setData(old => [e, ...old]);
    }

    function handleDelete(e) {
        setData(data => data.filter((value, index) => index !== e));
    }

    return (
        <div>
            <MyContext.Provider value={{ handleAdd, handleDelete, data }}>
                <Form />
            </MyContext.Provider>
        </div>
    );
};

export default App;
