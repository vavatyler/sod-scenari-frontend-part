import {useState} from "react";
import API from "./api";

function Ticket(){

const [id,setId]=useState("");
const [ticket,setTicket]=useState([]);

const getTicket=async()=>{
const res = await API.get("/ticket/"+id);
setTicket(res.data);
};

return(
<div>

<h2>Ticket Receipt</h2>

<input
placeholder="Booking ID"
onChange={(e)=>setId(e.target.value)}
/>

<button onClick={getTicket}>
Generate Ticket
</button>

{ticket.map((t,index)=>(

<div key={index}>

<p>Passenger: {t.FirstName} {t.LastName}</p>

<p>Route: {t.Origin} - {t.Destination}</p>

<p>Seat: {t.SeatNumber}</p>

<p>Travel Date: {t.TravelDate}</p>

<p>Amount Paid: {t.AmountPaid}</p>

<p>Payment: {t.PaymentMethod}</p>

</div>

))}

</div>
);

}

export default Ticket;
