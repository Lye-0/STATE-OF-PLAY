import React,{useState} from 'react';
import SmallSettingCheck from './SmallSettingCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <SmallSettingCheck label="行番号を表示" description="エディタの左端に表示" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
