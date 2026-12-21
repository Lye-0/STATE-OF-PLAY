import React from 'react';
import ShutterWizard, {type ShutterWizardProps} from './ShutterWizard';
const initial: ShutterWizardProps = {
  "label": "写真 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "写真",
      "description": "一連の写真をまとめるタイトルです。",
      "fields": [
        {
          "name": "workspace",
          "label": "シリーズ名",
          "placeholder": "例：雨粒",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "設定",
      "description": "絞りと露出を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "設定メモ",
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
 return <ShutterWizard {...initial} />;
}
