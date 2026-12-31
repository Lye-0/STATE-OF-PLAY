import React, {useState} from 'react';
import SoftFeedbackRating from './SoftFeedbackRating';
const initial = {
  "label": "気分",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <SoftFeedbackRating {...initial} value={value} onValueChange={setValue} />;}
