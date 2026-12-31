import React, {useState} from 'react';
import IndexHistory, {type IndexHistoryProps} from './IndexHistory';
const initial: IndexHistoryProps = {
  "label": "研究索引",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "文献収集",
      "description": "同じ調査区の過去十年分を収集。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "植物学・記録"
    },
    {
      "id": "review",
      "title": "標本を分類",
      "description": "海岸で採集した種子を産地ごとに整理。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "植物学"
    },
    {
      "id": "release",
      "title": "図版を添付",
      "description": "縮尺をそろえて断面写真を掲載します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "植物学・予定"
    }
  ]
};
export default function Example() {return <IndexHistory {...initial} />;}
