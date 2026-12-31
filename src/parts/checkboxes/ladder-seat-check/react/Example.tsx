import React,{useState} from 'react';
import LadderSeatCheck from './LadderSeatCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <LadderSeatCheck label="次の段階へ" description="この工程を完了として記録" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
