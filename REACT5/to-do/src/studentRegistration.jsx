import React, { useRef, useState } from "react";

const StudentRegistration = () => {
  let nameRef = useRef();
  let cgpaRef = useRef();
  let sectionRef = useRef();

  let [output, setOutput] = useState("");

  function handleSubmit() {
    let name = nameRef.current.value;
    let cgpa = cgpaRef.current.value;
    let section = sectionRef.current.value;

    setOutput(`Name: ${name}, CGPA: ${cgpa}, Section: ${section}`);
  }

   return (
    <div>
      <h2>Student Registration</h2>

      <input
        type="text"
        placeholder="Enter Name"
        ref={nameRef}
      /><br /><br />

      <input
        type="text"
        placeholder="Enter CGPA"
        ref={cgpaRef}
      /><br /><br />

      <input
        type="text"
        placeholder="Enter Section"
        ref={sectionRef}
      /><br /><br />

      <button onClick={handleSubmit}>Submit</button>

      <h3>{output}</h3>
    </div>
  );
};

export default StudentRegistration;