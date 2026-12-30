import React, {useState} from 'react';
import RailSignalRating from './RailSignalRating';
const initial = {
  "label": "受信レベル",
  "defaultValue": 3,
  "max": 5,
  "scrub": true,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <RailSignalRating {...initial} value={value} onValueChange={setValue} />;}
