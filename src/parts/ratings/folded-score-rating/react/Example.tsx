import React, {useState} from 'react';
import FoldedScoreRating from './FoldedScoreRating';
const initial = {
  "label": "折りの精度",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <FoldedScoreRating {...initial} value={value} onValueChange={setValue} />;}
