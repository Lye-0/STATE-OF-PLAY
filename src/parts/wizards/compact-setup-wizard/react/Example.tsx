import React from 'react';
import CompactSetupWizard, {type CompactSetupWizardProps} from './CompactSetupWizard';
const initial: CompactSetupWizardProps = {
  "label": "会議 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "会議",
      "description": "招待状に表示する会議の名前です。",
      "fields": [
        {
          "name": "workspace",
          "label": "会議名",
          "placeholder": "例：週次レビュー",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "議題",
      "description": "話し合いたいことを記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "議題メモ",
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
 return <CompactSetupWizard {...initial} />;
}
