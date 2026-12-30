import React, {useState} from 'react';
import HeartRating from './HeartRating';
const initial = {
  "label": "お気に入り度",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <HeartRating {...initial} value={value} onValueChange={setValue} />;}
