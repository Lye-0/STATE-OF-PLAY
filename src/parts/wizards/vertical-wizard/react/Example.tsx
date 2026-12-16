import React from 'react';
import VerticalWizard, {type VerticalWizardProps} from './VerticalWizard';
const initial: VerticalWizardProps = {
  "label": "作業 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "作業",
      "description": "担当する作業に名前を付けます。",
      "fields": [
        {
          "name": "workspace",
          "label": "作業名",
          "placeholder": "例：動作確認",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "手順",
      "description": "確認する項目を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "手順メモ",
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
 return <VerticalWizard {...initial} />;
}
