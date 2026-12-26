import React,{useState} from 'react';
import StitchedSquareCheck from './StitchedSquareCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <StitchedSquareCheck label="縫い代を追加" description="裁断線の外側に1cm" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
