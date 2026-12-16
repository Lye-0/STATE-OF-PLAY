import React from 'react';
import StageWorkflow, {type StageWorkflowProps} from './StageWorkflow';
const initial: StageWorkflowProps = {
  "label": "舞台 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "舞台",
      "description": "舞台にかける作品を選びます。",
      "fields": [
        {
          "name": "workspace",
          "label": "演目名",
          "placeholder": "例：青い鳥",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "照明",
      "description": "場面ごとの明るさを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "照明メモ",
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
 return <StageWorkflow {...initial} />;
}
