import React, {useState} from 'react';
import StonePipRating from './StonePipRating';
const initial = {
  "label": "重み",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <StonePipRating {...initial} value={value} onValueChange={setValue} />;}
