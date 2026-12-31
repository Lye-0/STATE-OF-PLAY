import React,{useState} from 'react';
import SaddleLoopCheck from './SaddleLoopCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <SaddleLoopCheck label="持ち出し許可" description="館外での利用を許可" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
