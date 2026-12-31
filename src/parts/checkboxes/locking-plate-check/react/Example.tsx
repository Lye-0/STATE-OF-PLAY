import React,{useState} from 'react';
import LockingPlateCheck from './LockingPlateCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <LockingPlateCheck label="編集をロック" description="閲覧のみ許可" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
