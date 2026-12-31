import React,{useState} from 'react';
import PerforatedCheck from './PerforatedCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <PerforatedCheck label="控えを発行" description="注文に領収書を添付" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
