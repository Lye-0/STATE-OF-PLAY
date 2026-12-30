import React, {useState} from 'react';
import DialmarkHistory, {type DialmarkHistoryProps} from './DialmarkHistory';
const initial: DialmarkHistoryProps = {
  "label": "星の観測",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "日没",
      "description": "太陽が西の山に沈みました。",
      "date": "17:24",
      "dateTime": "17:24",
      "status": "done",
      "meta": "観測台・記録"
    },
    {
      "id": "review",
      "title": "月の出",
      "description": "東の空に月が昇り、稜線を照らします。",
      "date": "18:43",
      "dateTime": "18:43",
      "status": "active",
      "meta": "観測台"
    },
    {
      "id": "release",
      "title": "南中",
      "description": "月が南の空で最も高くなります。",
      "date": "23:56",
      "dateTime": "23:56",
      "status": "pending",
      "meta": "観測台・予定"
    }
  ]
};
export default function Example() {return <DialmarkHistory {...initial} />;}
