
import React, { useRef } from 'react';

const FormInput = ({ handleAdd }) => {
  let inputName = useRef();
  let inputRegNo = useRef();
  let inputCgpa = useRef();

  function handleClick() {
    let newData = {
      name: inputName.current.value,
      regNo: inputRegNo.current.value,
      cgpa: inputCgpa.current.value
    };

    handleAdd(newData);

    // Clear inputs
    inputName.current.value = '';
    inputRegNo.current.value = '';
    inputCgpa.current.value = '';
  }

  return (
    <div className='bg-red text-white text-3xl p-3 text-center space-x-8'>
      
      <input
        ref={inputName}
        className='p-3 text-black'
        type="text"
        placeholder='Enter Name'
      />

      <input
        ref={inputRegNo}
        className='p-3 text-black'
        type="text"
        placeholder='Enter Registration Number'
      />

      <input
        ref={inputCgpa}
        className='p-3 text-black'
        type="text"
        placeholder='Enter CGPA'
      />

      <button
        onClick={handleClick}
        className='bg-blue-500 p-2 rounded-md hover:bg-blue-700'
      >
        Add
      </button>
    </div>
  );
};

export default FormInput;
