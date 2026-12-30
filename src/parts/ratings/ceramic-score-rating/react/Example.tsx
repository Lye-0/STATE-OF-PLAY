import React, {useState} from 'react';
import CeramicScoreRating from './CeramicScoreRating';
const initial = {
  "label": "手ざわり",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <CeramicScoreRating {...initial} value={value} onValueChange={setValue} />;}
