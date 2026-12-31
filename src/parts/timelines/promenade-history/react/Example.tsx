import React, {useState} from 'react';
import PromenadeHistory, {type PromenadeHistoryProps} from './PromenadeHistory';
const initial: PromenadeHistoryProps = {
  "label": "海辺の散策",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "灯台",
      "description": "展望台の脇から海へ下る。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "南ルート・記録"
    },
    {
      "id": "review",
      "title": "防波堤",
      "description": "遊歩道に沿って港の先端まで。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "南ルート"
    },
    {
      "id": "release",
      "title": "砂浜",
      "description": "足元の岩場を抜けて白砂の入り江へ。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "南ルート・予定"
    }
  ]
};
export default function Example() {return <PromenadeHistory {...initial} />;}
