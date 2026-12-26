import React,{useState} from 'react';
import QuarterCutCheck from './QuarterCutCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <QuarterCutCheck label="四分割ガイド" description="画面を四つの領域に分割" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
