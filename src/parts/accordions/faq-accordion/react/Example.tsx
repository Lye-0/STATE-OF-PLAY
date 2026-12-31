'use client';
import React from 'react';
import FaqAccordion from './FaqAccordion';
const items=[
{value:"section-1",title:"名前を変えるには？",subtitle:"アカウント",badge:"",content:<><p>プロフィールで表示名を編集して保存します。</p></>},
{value:"section-2",title:"メールの変更",subtitle:"アカウント",badge:"",content:<><p>新しいアドレスに届いた確認リンクを開いてください。</p></>},
{value:"section-3",title:"ログインできないとき",subtitle:"アカウント",badge:"",content:<><p>登録済みのアドレスからパスワードを再設定できます。</p></>}
];
export default function Example(){return <FaqAccordion items={items} defaultExpanded={['section-1']}/>;}
