import React from 'react';
import RibbonWorkflow, {type RibbonWorkflowProps} from './RibbonWorkflow';
const initial: RibbonWorkflowProps = {
  "label": "贈物 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "贈物",
      "description": "カードに添える宛名です。",
      "fields": [
        {
          "name": "workspace",
          "label": "贈り先",
          "placeholder": "例：高橋様",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "手紙",
      "description": "添える言葉を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "手紙メモ",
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
 return <RibbonWorkflow {...initial} />;
}
