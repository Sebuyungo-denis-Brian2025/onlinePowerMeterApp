import { useEffect, useState } from 'react'
import './App.css'
import { Fragment } from 'react';
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import Devices from './Devices';



function App() {

   const[deviceId,setDeviceId]=useState(' ');
   const[deviceData,setDeviceData]=useState([]);
   const[myFetchedData,setMyfetchedData]=useState();
   const[deviceVoltage,setDeviceVoltage]=useState();
   const[mydate,setmyDate]=useState();
  

  

   /*const[deviceData,setDeviceData]=useState({
    deviceName:"deviceFour",
    deviceVoltage:2,
    date:"12/3/2025"
   });

*/
   const date=new Date();
   const getCurrentDate=`${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}`
   const hour=date.getHours();
   const minute=date.getMinutes();
   const second=date.getSeconds()
   const currentTime=`${hour}:${minute}:${second}`;
   const myCurrentTime=currentTime;
   const myCurrentDateTime=`${getCurrentDate} ${myCurrentTime}`;
  
  
 /*
 const insertVoltageData=async()=>{
 await fetch("http://Localhost:9095/api/device/insertDeviceData",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify(deviceData)
 })
 .then(res=>{
  if(res.ok===true){
  console.log("Data inserted sucessfully") }
  else
    console.log("insertion failed")
  })
 .then(data=>console.log(data))
 .catch(err=>console.log(err))
   }
  

   insertVoltageData();

    {
    deviceData.filter(deviceData=>(
        deviceData.filter((deviceData)=>(
        deviceData.deviceId===' ' ? deviceData:
        deviceData.deviceId.toString.includes(deviceId)||
        deviceData.deviceName.includes(deviceId)
        ).map(deviceData,index=>{
  return(
      <tr key={index}>
        <td>{deviceData.deviceId}</td>
        <td>{myCurrentDateTime}</td>
        <td>{deviceData.deviceName}</td>
        <td>{deviceData.deviceVoltage}</td>
     </tr>
        )}))
    ))
}
*/

   const getDeviceData=()=>{
   fetch(`http://localhost:9095/api/device/getDevicesData`)
   .then(res=>res.json())
   .then(data=>setDeviceData(data))
   .catch(err=>console.log(err))
   .finally(console.log("Processing done"))
   }

  const onChangeHandler=(event)=>{
  setDeviceId(event.target.value);
 }

   /*useEffect(()=>{
    fetch(`http://localhost:9095/api/device/getDeviceData/${deviceId}`)
    .then(res=> res.json())
    .then(data=>setMyfetchedData(data))
    .catch(err=>console.log(err))
    .finally(console.log("processing done"))
  })
*/
   
return(
    <Fragment>
      <div className="container bg-body-warning">
    <p className="text-center display-6 mt-3">NETWORK MONITOR</p>  
  </div>
  <div className="container">
    <div className="input-group input-group-lg mt-10 mb-3" style={{width:1100,height:80}}>
     <span className="input-group-text" id="inputGroup-sizing-lg text-bg-warning">Search</span>
 <input type="text" className="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" placeholder='Select by device Id or Device Name' onChange={onChangeHandler}></input>
 <div className="mt-3 mb-3 mx-50">
<button type="button" className="btn btn-secondary text-bg-warning mx-3" style={{width:150, height:50}} onClick={getDeviceData}>Send Request</button>
</div>
</div>
<table className="table table table-secondary table-striped table-hover">
  <thead>
    <tr>
      <th scope="col">Device Id</th>
      <th scope="col">Date/Time</th>
      <th scope="col">Device Name</th>
      <th scope="col">Device Voltage</th>
    </tr>
  </thead>
  <tbody>
    {
    deviceData.filter( deviceData=>
     deviceId ===" " ? deviceData:deviceData.deviceName.includes(deviceId)||deviceData.deviceId.toString().includes(deviceId)||deviceData.deviceVoltage.toString().includes(deviceId))
    .map((deviceData,index)=>
    <Devices  deviceData={deviceData} myCurrentDateTime={myCurrentDateTime} index={index}/>
  )   
}
</tbody>
  </table>
</div>
</Fragment>
)
}
export default App
