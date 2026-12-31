import React,{useState} from 'react';
import BookplateCheck from './BookplateCheck';
/** Example only. Replace the labels and form values with your application's data. */
export default function Example(){
  const [checked,setChecked]=useState(false);
  return <BookplateCheck label="蔵書に追加" description="この本を本棚に記録" badge="" checked={checked} onCheckedChange={setChecked} name="preference" value="yes"/>;
}
