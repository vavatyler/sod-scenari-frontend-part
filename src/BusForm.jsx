import {useState} from "react";
import API from "./api";

function BusForm(){

const [data,setData]=useState({});

const handleChange=(e)=>{
setData({...data,[e.target.name]:e.target.value});
};

const submit=async()=>{
await API.post("/bus",data);
alert("Bus Saved");
};

return(
<div>

<h2>Bus Form</h2>

<input name="BusNumber" placeholder="Bus Number" onChange={handleChange}/>
<input name="BusType" placeholder="Bus Type" onChange={handleChange}/>
<input name="Capacity" placeholder="Capacity" onChange={handleChange}/>
<input name="RegistrationPlate" placeholder="Plate Number" onChange={handleChange}/>

<button onClick={submit}>Save</button>

</div>
);

}

export default BusForm;
