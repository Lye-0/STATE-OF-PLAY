'use client';
import React from 'react';
import {WizardView,type WizardProps} from '../../../../shared/signature/wizard-view';
import '../styles.css';
export type { WizardProps as BookendStageWizardProps };
/** 白い入力面の下へ青黒い工程ドックを置き、書く場所と移動する場所を縦の順序で分けるウィザード。 */
export default function BookendStageWizard(props: WizardProps) {
  return <WizardView {...props} skin="bookend-stage-wizard" />;
}
