import React,{useState} from 'react';
import SwitchyardCheck from './SwitchyardCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <SwitchyardCheck label="分岐を有効化" description="別経路にも出力" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
