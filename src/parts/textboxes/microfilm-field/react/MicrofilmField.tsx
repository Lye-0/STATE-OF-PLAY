'use client';
import React from 'react';
import {TextFieldView,type TextFieldProps} from '../../../../shared/text-field-view';
import '../styles.css';
export type {TextFieldProps} from '../../../../shared/text-field-view';
/** 上下の送り孔を持つフィルムへ、暗室の読取り窓を切り出す入力。文字の確定と削除に合わせてリールが回り、送り孔が一コマずつ進んで戻る。フィルムの縁は文字を囲む固定した窓の外へ置く。 */
export default function MicrofilmField({className='',...props}:TextFieldProps){
 return <TextFieldView {...props} multiline={props.multiline ?? false} type={props.type ?? 'text'} clearable={props.clearable ?? true} showCount={props.showCount ?? false} autoGrow={props.autoGrow ?? false} className={`sop-microfilm-field ${className}`}/>;
}
