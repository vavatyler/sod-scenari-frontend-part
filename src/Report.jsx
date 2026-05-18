import {useEffect,useState} from "react";
import API from "./api";

function Report(){

const [report,setReport]=useState([]);

const loadReport=async()=>{
const res = await API.get("/report/daily");
setReport(res.data);
};

useEffect(()=>{
loadReport();
},[]);

return(
<div>

<h2>Daily Sales Report</h2>

{report.map((r,index)=>(

<div key={index}>

<p>
Passenger {r.PassengerId}
|
{r.Origin} - {r.Destination}
|
Seat {r.SeatNumber}
|
Amount {r.AmountPaid}
</p>

</div>

))}

</div>
);

}

export default Report;
