import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function DriversPage(){
  const [drivers,setDrivers] = useState([]);
  const [filter,setFilter] = useState('pending');
  useEffect(()=> { fetchDrivers(); }, [filter]);
  async function fetchDrivers(){
    const res = await axios.get(`/api/admin/drivers?status=${filter}`);
    setDrivers(res.data);
  }
  async function approve(id){
    await axios.post(`/api/admin/drivers/${id}/approve`);
    fetchDrivers();
  }
  async function reject(id){
    const reason = prompt('Reason for rejection:');
    if (!reason) return;
    await axios.post(`/api/admin/drivers/${id}/reject`, { reason });
    fetchDrivers();
  }
  return (
    <div style={{padding:20}}>
      <h2>Drivers - {filter}</h2>
      <select onChange={(e)=>setFilter(e.target.value)} value={filter}>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </select>
      <table style={{width:'100%',marginTop:12, borderCollapse:'collapse'}}>
        <thead><tr><th style={{border:'1px solid #ddd',padding:8}}>Name</th><th style={{border:'1px solid #ddd',padding:8}}>Plate</th><th style={{border:'1px solid #ddd',padding:8}}>Status</th><th style={{border:'1px solid #ddd',padding:8}}>Actions</th></tr></thead>
        <tbody>
          {drivers.map(d=>(
            <tr key={d._id}>
              <td style={{border:'1px solid #ddd',padding:8}}>{d.name}</td>
              <td style={{border:'1px solid #ddd',padding:8}}>{d.plate}</td>
              <td style={{border:'1px solid #ddd',padding:8}}>{d.verificationStatus}</td>
              <td style={{border:'1px solid #ddd',padding:8}}>
                {d.verificationStatus==='pending' && <>
                  <button onClick={()=>approve(d._id)} style={{marginRight:8}}>Approve</button>
                  <button onClick={()=>reject(d._id)}>Reject</button>
                </>}
                {d.documents && d.documents.license && <a href={d.documents.license} target="_blank" rel="noreferrer">Docs</a>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
