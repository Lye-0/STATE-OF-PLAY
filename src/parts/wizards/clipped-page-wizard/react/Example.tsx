import React from 'react';
import ClippedPageWizard, {type ClippedPageWizardProps} from './ClippedPageWizard';
const initial: ClippedPageWizardProps = {
  "label": "資料 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "資料",
      "description": "後で探すときの手がかりになります。",
      "fields": [
        {
          "name": "workspace",
          "label": "資料名",
          "placeholder": "例：取材ノート",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "要点",
      "description": "残しておく情報を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "要点メモ",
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
 return <ClippedPageWizard {...initial} />;
}
