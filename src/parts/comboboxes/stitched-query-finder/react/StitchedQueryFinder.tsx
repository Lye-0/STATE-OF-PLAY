'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderCombobox, mountCombobox} from '../../../../shared/foundation/combobox';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "stitched-query-finder",
  "kind": "comboboxes",
  "variant": "essential",
  "label": "生地を探す",
  "description": "",
  "defaultValue": "",
  "multiple": false,
  "placeholder": "織り方や素材で検索",
  "items": [
    {
      "value": "aurora",
      "label": "リネン",
      "description": "麻のさらりとした手触り",
      "badge": "LINEN",
      "icon": "spark"
    },
    {
      "value": "folio",
      "label": "ツイル",
      "description": "綿の緻密な綾織り",
      "badge": "TWILL",
      "icon": "file"
    },
    {
      "value": "mercury",
      "label": "メルトン",
      "description": "厚手のウール",
      "badge": "WOOL",
      "icon": "clock"
    },
    {
      "value": "quiet",
      "label": "シフォン",
      "description": "軽い透け感のある絹",
      "badge": "SILK",
      "icon": "info"
    },
    {
      "value": "archive",
      "label": "別珍",
      "description": "現在は選択できません",
      "badge": "SOON",
      "disabled": true,
      "icon": "file"
    }
  ]
};
export type StitchedQueryFinderProps = FoundationProps;
/** 実際の織り地と縫い代を持つ、布見本の候補入力。左の短い紫線を廃し、中央が8pxくびれる織り地と、四辺の6–8pxの縫い代を読む布の周りへ作る。左右の糸が読む布と下の織り地を跨ぎ、activeで糸の色だけ変わる。本文は動かさない。 */
export default forwardRef<HTMLDivElement, StitchedQueryFinderProps>(function StitchedQueryFinder(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderCombobox} mountContent={mountCombobox}/>;
});
