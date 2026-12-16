import React from 'react';
import ClearProcessWizard, {type ClearProcessWizardProps} from './ClearProcessWizard';
const initial: ClearProcessWizardProps = {
  "label": "申請 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "申請",
      "description": "一覧で用件が分かる件名にします。",
      "fields": [
        {
          "name": "workspace",
          "label": "件名",
          "placeholder": "例：機材の購入",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "理由",
      "description": "利用目的を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "理由メモ",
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
 return <ClearProcessWizard {...initial} />;
}
