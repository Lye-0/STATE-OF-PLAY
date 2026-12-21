import React from 'react';
import CompactWizard, {type CompactWizardProps} from './CompactWizard';
const initial: CompactWizardProps = {
  "label": "チーム / デモ",
  "steps": [
    {
      "id": "name",
      "title": "チーム",
      "description": "参加するメンバーに表示される名前です。",
      "fields": [
        {
          "name": "workspace",
          "label": "チーム名",
          "placeholder": "例：Studio",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "目標",
      "description": "今月の目標を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "目標メモ",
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
 return <CompactWizard {...initial} />;
}
