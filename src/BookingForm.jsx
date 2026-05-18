import {useState,useEffect} from "react";
import API from "./api";

function BookingForm(){

const [data,setData]=useState({});
const [bookings,setBookings]=useState([]);

const handleChange=(e)=>{
setData({...data,[e.target.name]:e.target.value});
};

const submit=async()=>{
await API.post("/booking",data);
alert("Booking Saved");
loadBookings();
};

const loadBookings=async()=>{
const res = await API.get("/booking");
setBookings(res.data);
};

useEffect(()=>{
loadBookings();
},[]);

const deleteBooking=async(id)=>{
await API.delete("/booking/"+id);
loadBookings();
};

return(
<div>

<h2>Booking Form</h2>

<input name="PassengerId" placeholder="Passenger Id" onChange={handleChange}/>
<input name="RouteId" placeholder="Route Id" onChange={handleChange}/>
<input name="SeatNumber" placeholder="Seat Number" onChange={handleChange}/>
<input name="TravelDate" type="date" onChange={handleChange}/>
<input name="BookingDate" type="date" onChange={handleChange}/>
<input name="BookingStatus" placeholder="Status" onChange={handleChange}/>

<button onClick={submit}>Save</button>

<h3>All Bookings</h3>

{bookings.map((b)=>(
<div key={b.BookingId}>

{b.BookingId} - Seat {b.SeatNumber}

<button onClick={()=>deleteBooking(b.BookingId)}>
Delete
</button>

</div>
))}

</div>
);

}

export default BookingForm;
