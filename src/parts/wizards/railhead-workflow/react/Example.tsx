import React from 'react';
import RailheadWorkflow, {type RailheadWorkflowProps} from './RailheadWorkflow';
const initial: RailheadWorkflowProps = {
  "label": "鉄道 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "鉄道",
      "description": "始点と終点を結ぶ路線の名前です。",
      "fields": [
        {
          "name": "workspace",
          "label": "路線名",
          "placeholder": "例：海岸線",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "停車",
      "description": "停車する駅を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "停車メモ",
          "placeholder": "任意",
          "type": "textarea"
        }
      ]
    },
    {
      "id": "review",
      "title": "確認",
      "description": "項目名から修正できます。保存・送信はしません。",
      "review": true
    }
  ]
};
export default function Example() {
 return <RailheadWorkflow {...initial} />;
}
