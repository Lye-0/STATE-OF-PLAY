import React,{useState} from 'react';
import NightPreferenceCheck from './NightPreferenceCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <NightPreferenceCheck label="夜間の通知" description="音を鳴らさずに表示" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
