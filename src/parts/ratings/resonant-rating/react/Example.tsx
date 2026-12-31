import React, {useState} from 'react';
import ResonantRating from './ResonantRating';
const initial = {
  "label": "響き",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <ResonantRating {...initial} value={value} onValueChange={setValue} />;}
