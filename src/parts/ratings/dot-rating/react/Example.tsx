import React, {useState} from 'react';
import DotRating from './DotRating';
const initial = {
  "label": "混み具合",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <DotRating {...initial} value={value} onValueChange={setValue} />;}
