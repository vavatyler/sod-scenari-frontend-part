import {useState} from "react";
import API from "./api";

function PassengerForm(){

const [data,setData] = useState({});

const handleChange = (e)=>{

setData({...data,[e.target.name]:e.target.value});

};

const submit = async()=>{

await API.post("/passenger",data);

alert("Passenger Saved");

};

return(

<div>

<h1>Passenger Form</h1>

<input
name="FirstName"
placeholder="First Name"
onChange={handleChange}
/>

<input
name="LastName"
placeholder="Last Name"
onChange={handleChange}
/>

<input
name="PhoneNumber"
placeholder="Phone Number"
onChange={handleChange}
/>

<input
name="NationalID"
placeholder="National ID"
onChange={handleChange}
/>

<button onClick={submit}>
Save
</button>

</div>

);

}

export default PassengerForm;
