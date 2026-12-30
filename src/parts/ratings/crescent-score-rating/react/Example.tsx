import React, {useState} from 'react';
import CrescentScoreRating from './CrescentScoreRating';
const initial = {
  "label": "夜の明るさ",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <CrescentScoreRating {...initial} value={value} onValueChange={setValue} />;}
