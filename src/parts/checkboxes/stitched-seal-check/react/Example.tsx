import React,{useState} from 'react';
import StitchedSealCheck from './StitchedSealCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <StitchedSealCheck label="仕上げ済み" description="糸端と縫い目を確認" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
