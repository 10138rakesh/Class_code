



























import React from 'react'; 

const FormOutput = ({ data, handleDelete }) => {
    return (
        <>
            {data.map((item, index) => (
                <div 
                    key={index} 
                    className='bg-amber-900 p-5 border'
                >
                    <div className='text-3xl bg-amber-700 text-white flex justify-evenly items-center p-3 rounded-md'>
                        <span>{index + 1}</span>
                        <span>{item.name}</span>
                        <span>{item.regNo}</span>
                        <span>{item.cgpa}</span>

                        <button 
                            onClick={() => handleDelete(index)} 
                            className='bg-red-500 p-2 rounded-md hover:bg-red-700'
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </>
    );
};

export default FormOutput;
