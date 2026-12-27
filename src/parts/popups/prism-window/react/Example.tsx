import React,{useState,useId} from 'react';
import PrismWindow from './PrismWindow';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <PrismWindow title="光のスペクトル" description="光の欠片を、あなたのデザインへ。" kicker="LIGHT STUDIES / 05" triggerLabel="分光を見る" open={open} onOpenChange={setOpen} confirmLabel="コレクションを見る" cancelLabel="閉じる">
    <div className="pp-split"><div className="pp-art pp-art-prism" aria-hidden="true"><i></i><i></i><i></i><span>FORM / LIGHT</span></div><div className="pp-note"><h3>屈折と分散</h3><p>白い光は波長によって違う角度に曲がります。</p><div className="pp-tags"><span>SPECTRUM</span><span>STUDY 05</span></div></div></div>
  </PrismWindow>;
}
