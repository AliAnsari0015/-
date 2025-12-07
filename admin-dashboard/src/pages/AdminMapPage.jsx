import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function AdminMapPage(){
  const [drivers,setDrivers] = useState([]);
  useEffect(()=> {
    const t = setInterval(()=> load(),5000);
    load();
    return ()=>clearInterval(t);
  },[]);
  async function load(){
    const d = await axios.get('/api/admin/drivers?status=approved');
    setDrivers(d.data);
  }
  return (
    <div style={{padding:20}}>
      <h3>Live map</h3>
      <div id="map" style={{height:600, border:'1px solid #ccc'}}>Map placeholder - integrate react-leaflet and add markers for drivers: {drivers.length} drivers</div>
    </div>
  );
}
