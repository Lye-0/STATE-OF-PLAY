import React from 'react';
import TicketWorkflow, {type TicketWorkflowProps} from './TicketWorkflow';
const initial: TicketWorkflowProps = {
  "label": "入場 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "入場",
      "description": "入場券に印刷するイベント名です。",
      "fields": [
        {
          "name": "workspace",
          "label": "催事名",
          "placeholder": "例：夜間開館",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "注意",
      "description": "入場時のお願いを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "注意メモ",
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
 return <TicketWorkflow {...initial} />;
}
