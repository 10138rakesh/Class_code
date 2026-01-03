import React, { useContext } from 'react';
import FormInput from './FormInput';
import FormOutput from './FormOutput';
import MyContext from './MyContext';

const Form = () => { 
    const { handleAdd, data, handleDelete } = useContext(MyContext);

    return (
        <div>
            <FormInput handleAdd={handleAdd} />
            <FormOutput data={data} handleDelete={handleDelete} />
        </div>
    );
};

export default Form;
