import React,{useState} from 'react';
import EmbossedDiscCheck from './EmbossedDiscCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <EmbossedDiscCheck label="証明印を付ける" description="印刷用の控えに刻印" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
