import React,{useState} from 'react';
import TwoLineCheck from './TwoLineCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <TwoLineCheck label="返信を受け取る" description="この投稿への返信をまとめて通知" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
