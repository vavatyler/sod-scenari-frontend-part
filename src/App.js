import RouteForm from "./RouteForm";
import BusForm from "./BusForm";
import PassengerForm from "./PassengerForm";
import BookingForm from "./BookingForm";
import PaymentForm from "./PaymentForm";
import Ticket from "./Ticket";
import Report from "./Report";

function App(){

return(

<div>

<h1>BUS TICKET BOOKING SYSTEM</h1>

<RouteForm/>

<hr/>

<BusForm/>

<hr/>

<PassengerForm/>

<hr/>

<BookingForm/>

<hr/>

<PaymentForm/>

<hr/>

<Ticket/>

<hr/>

<Report/>

</div>

);

}

export default App;
