import React,{useState} from 'react';
import EssentialCheck from './EssentialCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <EssentialCheck label="変更を通知" description="更新時にメールで受け取る" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
