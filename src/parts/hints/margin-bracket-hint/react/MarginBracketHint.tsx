'use client';
import React, {forwardRef} from 'react';
import {FoundationWidget, type FoundationProps} from '../../../../shared/foundation/react';
import {renderHint, mountHint} from '../../../../shared/foundation/feedback';
import type {FoundationConfig} from '../../../../shared/foundation/core';
import '../styles.css';
const config: FoundationConfig = {
  "id": "margin-bracket-hint",
  "kind": "hints",
  "variant": "essential",
  "label": "余白の基準",
  "description": "",
  "defaultValue": null,
  "interactive": true,
  "content": "製本する側には、綴じるための余白を追加します。"
};
export type MarginBracketHintProps = FoundationProps;
/** 裏板から差し出した注釈紙をクリップで留めるヒント。折れた紙端と独立した仕様の付箋で前後を作り、本文は平らな明るい列で読む。 */
export default forwardRef<HTMLDivElement, MarginBracketHintProps>(function MarginBracketHint(props, ref) {
  return <FoundationWidget {...props} ref={ref} config={config} renderContent={renderHint} mountContent={mountHint}/>;
});
