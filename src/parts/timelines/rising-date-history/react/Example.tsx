import React, {useState} from 'react';
import RisingDateHistory, {type RisingDateHistoryProps} from './RisingDateHistory';
const initial: RisingDateHistoryProps = {
  "label": "登山計画",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "登山口",
      "description": "沢を渡り、最初の標識を通過。",
      "date": "09:05",
      "dateTime": "09:05",
      "status": "done",
      "meta": "標高2100m・記録"
    },
    {
      "id": "review",
      "title": "森林限界",
      "description": "この先は尾根に沿って北へ。",
      "date": "09:32",
      "dateTime": "09:32",
      "status": "active",
      "meta": "標高2100m"
    },
    {
      "id": "release",
      "title": "山頂",
      "description": "三角点から北側の峰を望めます。",
      "date": "10:18",
      "dateTime": "10:18",
      "status": "pending",
      "meta": "標高2100m・予定"
    }
  ]
};
export default function Example() {return <RisingDateHistory {...initial} />;}
