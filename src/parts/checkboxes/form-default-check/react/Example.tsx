import React,{useState} from 'react';
import FormDefaultCheck from './FormDefaultCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <FormDefaultCheck label="利用規約に同意" description="内容を確認してから選択" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
