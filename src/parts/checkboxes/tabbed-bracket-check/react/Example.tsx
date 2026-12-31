import React,{useState} from 'react';
import TabbedBracketCheck from './TabbedBracketCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <TabbedBracketCheck label="範囲を固定" description="選択した区間を保持" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
