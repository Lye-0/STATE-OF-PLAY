import React, {useState} from 'react';
import PlainReviewRating from './PlainReviewRating';
const initial = {
  "label": "使いやすさ",
  "defaultValue": 3,
  "max": 5,
  "clearable": true
};
export default function Example() {const [value,setValue]=useState(3);return <PlainReviewRating {...initial} value={value} onValueChange={setValue} />;}
