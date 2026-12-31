import React, {useState} from 'react';
import ChapterRibbonHistory, {type ChapterRibbonHistoryProps} from './ChapterRibbonHistory';
const initial: ChapterRibbonHistoryProps = {
  "label": "連載小説",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "旅立ち",
      "description": "少年は古い鍵を手に家を出る。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "第二話・記録"
    },
    {
      "id": "review",
      "title": "月の船",
      "description": "夜明け前の運河に、見慣れない船が着いた。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "第二話"
    },
    {
      "id": "release",
      "title": "帰還",
      "description": "満月の夜、町の明かりを目印に港へ。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "第二話・予定"
    }
  ]
};
export default function Example() {return <ChapterRibbonHistory {...initial} />;}
