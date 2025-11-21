import React from 'react'
import Fragment from 'react'

function Devices({deviceData,myCurrentDateTime,index}){
   return(
     <tr key={index}>
         <td>{deviceData.deviceId}</td>
         <td>{myCurrentDateTime}</td>
         <td>{deviceData.deviceName}</td>
         <td>{deviceData.deviceVoltage}</td>
     </tr>
     )}
  export default Devices