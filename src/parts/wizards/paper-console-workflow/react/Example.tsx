import React from 'react';
import PaperConsoleWorkflow, {type PaperConsoleWorkflowProps} from './PaperConsoleWorkflow';
const initial: PaperConsoleWorkflowProps = {
  "label": "公演 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "公演",
      "description": "プログラムの表紙に使う題名です。",
      "fields": [
        {
          "name": "workspace",
          "label": "公演名",
          "placeholder": "例：春の夜曲",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "演目",
      "description": "曲順と出演者を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "演目メモ",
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
 return <PaperConsoleWorkflow {...initial} />;
}
