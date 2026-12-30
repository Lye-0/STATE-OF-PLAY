import React, {useState} from 'react';
import PaperFanRating from './PaperFanRating';
const initial = {
  "label": "風の強さ",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <PaperFanRating {...initial} value={value} onValueChange={setValue} />;}
