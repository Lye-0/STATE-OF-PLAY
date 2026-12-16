import React from 'react';
import LgcWizardsLens, {type LgcWizardsLensProps} from './LgcWizardsLens';
const initial: LgcWizardsLensProps = {
  "label": "撮影 / デモ",
  "steps": [
    {
      "id": "name",
      "title": "撮影",
      "description": "レンズを向ける対象を決めます。",
      "fields": [
        {
          "name": "workspace",
          "label": "被写体",
          "placeholder": "例：水面",
          "required": true
        }
      ]
    },
    {
      "id": "note",
      "title": "光源",
      "description": "光の当て方を記入できます。",
      "fields": [
        {
          "name": "note",
          "label": "光源メモ",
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
 return <LgcWizardsLens {...initial} />;
}
