import React,{useState} from 'react';
import InsetLensCheck from './InsetLensCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <InsetLensCheck label="レンズ補正" description="周辺の歪みを自動調整" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
