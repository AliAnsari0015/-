import React, {useState} from 'react';
import {View, Switch, Text} from 'react-native';
import axios from 'axios';
export default function AvailabilityToggle({ driverId }: any){
  const [online,setOnline] = useState(false);
  async function toggle(val){
    setOnline(val);
    await axios.post(`http://YOUR_API/api/drivers/${driverId}/availability`, { online: val });
  }
  return (<View style={{flexDirection:'row',alignItems:'center'}}><Text style={{marginRight:8}}>متاح</Text><Switch value={online} onValueChange={toggle} /></View>);
}
