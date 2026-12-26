import React,{useState} from 'react';
import WarmOptionCheck from './WarmOptionCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <WarmOptionCheck label="しおりを同期" description="読書位置を端末間で共有" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
