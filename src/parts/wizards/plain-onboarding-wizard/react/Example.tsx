import React from 'react';
import PlainOnboardingWizard, {type PlainOnboardingWizardProps} from './PlainOnboardingWizard';
const initial: PlainOnboardingWizardProps = {
  "label": "登録 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "登録",
      "description": "プロフィールに使う名前を決めましょう。",
      "fields": [
        {
          "name": "workspace",
          "label": "表示名",
          "placeholder": "例：Aoi",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "紹介",
      "description": "チームへの挨拶を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "紹介メモ",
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
 return <PlainOnboardingWizard {...initial} />;
}
