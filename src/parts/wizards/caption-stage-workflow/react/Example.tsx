import React from 'react';
import CaptionStageWorkflow, {type CaptionStageWorkflowProps} from './CaptionStageWorkflow';
const initial: CaptionStageWorkflowProps = {
  "label": "写真 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "写真",
      "description": "写真に短い題を添えましょう。",
      "fields": [
        {
          "name": "workspace",
          "label": "作品名",
          "placeholder": "例：白い午後",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "解説",
      "description": "撮影の背景を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "解説メモ",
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
 return <CaptionStageWorkflow {...initial} />;
}
