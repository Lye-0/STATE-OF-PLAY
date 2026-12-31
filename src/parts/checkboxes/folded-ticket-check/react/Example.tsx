import React,{useState} from 'react';
import FoldedTicketCheck from './FoldedTicketCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <FoldedTicketCheck label="入場済みにする" description="このチケットを使用済みに" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
