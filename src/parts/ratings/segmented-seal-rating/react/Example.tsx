import React, {useState} from 'react';
import SegmentedSealRating from './SegmentedSealRating';
const initial = {
  "label": "承認度",
  "defaultValue": 3,
  "max": 5,
  "scrub": true,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <SegmentedSealRating {...initial} value={value} onValueChange={setValue} />;}
