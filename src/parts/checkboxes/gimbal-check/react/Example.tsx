import React,{useState} from 'react';
import GimbalCheck from './GimbalCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <GimbalCheck label="水平を保つ" description="カメラの傾きを補正" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
