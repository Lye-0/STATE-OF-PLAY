import React, {useState} from 'react';
import NotchedDiscRating from './NotchedDiscRating';
const initial = {
  "label": "切削精度",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <NotchedDiscRating {...initial} value={value} onValueChange={setValue} />;}
