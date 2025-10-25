import React, { useState } from 'react'
import { apiCallingForAddDetails } from './function';

function StudentDetailsAdd() {
    const[stateVariableName,setstateVariableName]=useState();
const[stateVariableJob,setstateVariableJob]=useState();

function inputName_onchange(e){
setstateVariableName(e.target.value);
}
function inputJob_onchange(e){
setstateVariableJob(e.target.value);
}
function addStudentdetails_Onclick(e){
 apiCallingForAddDetails(stateVariableName,stateVariableJob)
 alert("Job Added SuccessFully")
}
  return (
    <>
      <div>
        <table>
            <caption>Students Job Preference Add:</caption>
            <tr><label htmlFor="">Name:</label>
        <input type="text" name="" id=""value={stateVariableName} onChange={inputName_onchange} /><br></br></tr>
        <tr>
                    <label htmlFor="">Job:</label>
        <input type="text" name="" id="" value={stateVariableJob} onChange={inputJob_onchange} /><br></br>
        </tr>

        <input type="button" value="Add Job" onClick={addStudentdetails_Onclick}/></table>
      </div>
    </>
  )
}

export default StudentDetailsAdd
