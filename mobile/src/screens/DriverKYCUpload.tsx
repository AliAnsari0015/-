import React, {useState} from 'react';
import {View, Text, Button, Image, TextInput, StyleSheet} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';

export default function DriverKYCUpload({ navigation }: any){
  const [cpr, setCpr] = useState(null);
  const [license, setLicense] = useState(null);
  const [vehicleReg, setVehicleReg] = useState(null);
  const [insurance, setInsurance] = useState(null);

  async function pickImage(setter){
    const res = await ImagePicker.launchImageLibraryAsync({mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7});
    if (!res.cancelled) setter(res.uri);
  }
  async function upload(){
    const form = new FormData();
    if (cpr) form.append('cprImage', { uri: cpr, name: 'cpr.jpg', type: 'image/jpeg' } as any);
    if (license) form.append('licenseImage', { uri: license, name: 'license.jpg', type: 'image/jpeg' } as any);
    if (vehicleReg) form.append('vehicleRegImage', { uri: vehicleReg, name: 'vr.jpg', type: 'image/jpeg' } as any);
    if (insurance) form.append('insuranceImage', { uri: insurance, name: 'ins.jpg', type: 'image/jpeg' } as any);
    // replace with your backend endpoint
    await axios.post('http://YOUR_API/api/drivers/apply', form, { headers: { 'Content-Type': 'multipart/form-data' } });
    alert('Uploaded. Awaiting verification.');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>رفع مستندات السائق</Text>
      <Button title="اختر صورة CPR" onPress={()=>pickImage(setCpr)} />
      {cpr && <Image source={{uri:cpr}} style={{width:120,height:80}}/>}
      <Button title="اختر صورة رخصة القيادة" onPress={()=>pickImage(setLicense)} />
      {license && <Image source={{uri:license}} style={{width:120,height:80}}/>}
      <Button title="اختر صورة تسجيل المركبة" onPress={()=>pickImage(setVehicleReg)} />
      {vehicleReg && <Image source={{uri:vehicleReg}} style={{width:120,height:80}}/>}
      <Button title="اختر صورة التأمين" onPress={()=>pickImage(setInsurance)} />
      {insurance && <Image source={{uri:insurance}} style={{width:120,height:80}}/>}
      <Button title="رفع المستندات" onPress={upload} />
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex:1, padding:20 }, title: { fontSize:20, fontWeight:'700', marginBottom:12 } });
