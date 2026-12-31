import React,{useState} from 'react';
import ClaspCheck from './ClaspCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <ClaspCheck label="留め具を固定" description="移動中の開閉を防止" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
