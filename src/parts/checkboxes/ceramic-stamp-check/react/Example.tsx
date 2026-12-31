import React,{useState} from 'react';
import CeramicStampCheck from './CeramicStampCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <CeramicStampCheck label="焼き上がり" description="釉薬と底面を検品" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
