import React, {useState} from 'react';
import ShorelineHistory, {type ShorelineHistoryProps} from './ShorelineHistory';
const initial: ShorelineHistoryProps = {
  "label": "潮汐表",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "干潮",
      "description": "浅瀬の砂地が広く現れました。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "西の浜・記録"
    },
    {
      "id": "review",
      "title": "上げ潮",
      "description": "潮位が上がり、岩礁が水面下に隠れます。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "西の浜"
    },
    {
      "id": "release",
      "title": "満潮",
      "description": "潮位は約二時間後に最高点に達します。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "西の浜・予定"
    }
  ]
};
export default function Example() {return <ShorelineHistory {...initial} />;}
