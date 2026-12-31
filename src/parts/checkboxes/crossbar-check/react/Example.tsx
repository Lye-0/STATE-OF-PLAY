import React,{useState} from 'react';
import CrossbarCheck from './CrossbarCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <CrossbarCheck label="グリッドを表示" description="交点と基準線を重ねる" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
