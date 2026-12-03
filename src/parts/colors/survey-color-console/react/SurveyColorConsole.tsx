'use client';
import React from 'react';
import {ColorView,type ColorProps} from '../../../../shared/signature/color-view';
import '../styles.css';
export type { ColorProps as SurveyColorConsoleProps };
/** 広いSV面の下へ三つの測定欄を並べ、ラベル・目盛・数値を一緒に読むカラーピッカー。 */
export default function SurveyColorConsole(props: ColorProps) {
  return <ColorView {...props} skin="survey-color-console" />;
}
