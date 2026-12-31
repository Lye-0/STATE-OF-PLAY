import React,{useState} from 'react';
import MarginFlagCheck from './MarginFlagCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <MarginFlagCheck label="付箋を残す" description="このページを見返す" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
