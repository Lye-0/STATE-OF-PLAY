import React, {useState} from 'react';
import BarRating from './BarRating';
const initial = {
  "label": "集中度",
  "defaultValue": 3,
  "max": 5,
  "scrub": true,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <BarRating {...initial} value={value} onValueChange={setValue} />;}
