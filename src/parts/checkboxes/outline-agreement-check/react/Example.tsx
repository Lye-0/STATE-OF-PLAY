import React,{useState} from 'react';
import OutlineAgreementCheck from './OutlineAgreementCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <OutlineAgreementCheck label="受取内容を確認" description="数量と状態を確認しました" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
