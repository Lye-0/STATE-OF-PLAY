import React, {useState} from 'react';
import DarkroomColor from './DarkroomColor';
const initial = {
  "label": "暗室",
  "defaultValue": "#FB3C37",
  "palette": [
    "#FB3C37",
    "#B93155",
    "#6A357F",
    "#342776",
    "#171736",
    "#FF8350"
  ]
};
export default function Example() {const [value,setValue]=useState('#FB3C37');return <DarkroomColor {...initial} value={value} onValueChange={setValue} />;}
