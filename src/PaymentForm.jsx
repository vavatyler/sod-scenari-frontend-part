import {useState} from "react";
import API from "./api";

function PaymentForm(){

const [data,setData]=useState({});

const handleChange=(e)=>{
setData({...data,[e.target.name]:e.target.value});
};

const submit=async()=>{
await API.post("/payment",data);
alert("Payment Saved");
};

return(
<div>

<h2>Payment Form</h2>

<input name="BookingId" placeholder="Booking Id" onChange={handleChange}/>
<input name="AmountPaid" placeholder="Amount Paid" onChange={handleChange}/>
<input name="PaymentDate" type="date" onChange={handleChange}/>
<input name="PaymentMethod" placeholder="Payment Method" onChange={handleChange}/>

<button onClick={submit}>Save</button>

</div>
);

}

export default PaymentForm;