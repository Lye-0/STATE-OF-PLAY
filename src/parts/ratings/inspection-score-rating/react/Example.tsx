import React, {useState} from 'react';
import InspectionScoreRating from './InspectionScoreRating';
const initial = {
  "label": "検品結果",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <InspectionScoreRating {...initial} value={value} onValueChange={setValue} />;}
