import React,{useState} from 'react';
import CushionCheck from './CushionCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <CushionCheck label="おやすみモード" description="朝までお知らせを休止" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
