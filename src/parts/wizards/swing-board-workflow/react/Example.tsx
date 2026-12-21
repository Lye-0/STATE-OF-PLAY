import React from 'react';
import SwingBoardWorkflow, {type SwingBoardWorkflowProps} from './SwingBoardWorkflow';
const initial: SwingBoardWorkflowProps = {
  "label": "案内 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "案内",
      "description": "案内板に表示する目的地です。",
      "fields": [
        {
          "name": "workspace",
          "label": "行き先",
          "placeholder": "例：南ゲート",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "補足",
      "description": "集合時の注意を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "補足メモ",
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
 return <SwingBoardWorkflow {...initial} />;
}
