import React,{useState,useId} from 'react';
import ConsoleBayDialog from './ConsoleBayDialog';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <ConsoleBayDialog title="モニター出力" description="試聴する音声の出力先を選びます。" kicker="AUDIO" triggerLabel="信号を選ぶ" open={open} onOpenChange={setOpen} confirmLabel="決定" cancelLabel="戻る">
    <div className="pp-study" aria-hidden="true"><svg viewBox="0 0 240 120"><path d="M10 56v8M15 55v10M20 50v20M25 44v32M30 38v44M35 36v48M40 39v42M45 46v28M50 55v10M55 41v38M60 27v66M65 18v84M70 15v90M75 19v82M80 29v62M85 45v30M90 52v16M95 36v48M100 25v70M105 20v80M110 22v76M115 29v62M120 40v40M125 51v18M130 53v14M135 48v24M140 47v26M145 49v22M150 54v12M155 55v10M160 53v14M165 55v10M170 53v14M175 45v30M180 36v48M185 29v62M190 26v68M195 29v62M200 38v44M205 52v16M210 45v30M215 30v60M220 18v84M225 14v92M230 16v88" pathLength="1"/></svg></div><fieldset className="pp-options"><legend>出力先</legend><label><input type="radio" data-popup-radio-group="selection" value="ヘッドホン" defaultChecked/><span>ヘッドホン</span></label><label><input type="radio" data-popup-radio-group="selection" value="スピーカー"/><span>スピーカー</span></label><label><input type="radio" data-popup-radio-group="selection" value="両方"/><span>両方</span></label></fieldset>
  </ConsoleBayDialog>;
}
