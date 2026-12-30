import React, {useState} from 'react';
import StoneMilestoneTimeline, {type StoneMilestoneTimelineProps} from './StoneMilestoneTimeline';
const initial: StoneMilestoneTimelineProps = {
  "label": "石畳の復元",
  "defaultExpanded": [
    "review"
  ],
  "items": [
    {
      "id": "idea",
      "title": "石材を回収",
      "description": "敷石に番号を付けて取り外しました。",
      "date": "09.12",
      "dateTime": "2026-09-12",
      "status": "done",
      "meta": "南門前・記録"
    },
    {
      "id": "review",
      "title": "敷き直し",
      "description": "旧道の傾斜に沿って石を戻す。",
      "date": "09.18",
      "dateTime": "2026-09-18",
      "status": "active",
      "meta": "南門前"
    },
    {
      "id": "release",
      "title": "通行再開",
      "description": "目地が安定してから柵を撤去します。",
      "date": "09.24",
      "dateTime": "2026-09-24",
      "status": "pending",
      "meta": "南門前・予定"
    }
  ]
};
export default function Example() {return <StoneMilestoneTimeline {...initial} />;}
