import React, {useState} from 'react';
import RibbonScoreRating from './RibbonScoreRating';
const initial = {
  "label": "順位の目安",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <RibbonScoreRating {...initial} value={value} onValueChange={setValue} />;}
