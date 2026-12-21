import React from 'react';
import PillWizard, {type PillWizardProps} from './PillWizard';
const initial: PillWizardProps = {
  "label": "分類 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "分類",
      "description": "一覧を整理するための分類を作ります。",
      "fields": [
        {
          "name": "workspace",
          "label": "分類名",
          "placeholder": "例：参考資料",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "説明",
      "description": "分類の基準を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "説明メモ",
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
 return <PillWizard {...initial} />;
}
