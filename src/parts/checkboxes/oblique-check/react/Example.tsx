import React,{useState} from 'react';
import ObliqueCheck from './ObliqueCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <ObliqueCheck label="斜体を使用" description="見出しだけに適用" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
