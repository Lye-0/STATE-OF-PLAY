import React from 'react';
import ControlSequenceWizard, {type ControlSequenceWizardProps} from './ControlSequenceWizard';
const initial: ControlSequenceWizardProps = {
  "label": "接続 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "接続",
      "description": "機器を識別できる名前を付けます。",
      "fields": [
        {
          "name": "workspace",
          "label": "接続先",
          "placeholder": "例：Lab01",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "条件",
      "description": "接続に必要な条件を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "条件メモ",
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
 return <ControlSequenceWizard {...initial} />;
}
