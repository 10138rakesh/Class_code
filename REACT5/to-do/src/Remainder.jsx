import React, { useRef, useState } from 'react';

const Remainder = () => {
    let inputData = useRef();
    let [data, setData] = useState([]);

    function handleClick() {
        setData([inputData.current.value, ...data]);
    }

    return (
        <div>
            <input type="text" ref={inputData} />
            <button onClick={handleClick}>Add</button>
        </div>
    );
};

export default Remainder;
