import {useState} from "react";
import API from "./api";

function RouteForm(){

const [data,setData] = useState({});

const handleChange=(e)=>{
setData({...data,[e.target.name]:e.target.value});
};

const submit=async()=>{
await API.post("/route",data);
alert("Route Saved");
};

return(
<div>

<h2>Route Form</h2>

<input name="Origin" placeholder="Origin" onChange={handleChange}/>
<input name="Destination" placeholder="Destination" onChange={handleChange}/>
<input name="Distance" placeholder="Distance" onChange={handleChange}/>
<input name="Fare" placeholder="Fare" onChange={handleChange}/>

<button onClick={submit}>Save</button>

</div>
);

}

export default RouteForm;
