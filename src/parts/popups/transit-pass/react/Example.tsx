import React,{useState,useId} from 'react';
import TransitPass from './TransitPass';
/** Content example. Buttons close locally; attach your own application operation explicitly. */
export default function Example(){
  const [open,setOpen]=useState(false);const paletteName=useId();
  return <TransitPass title="東京発、札幌行き" description="10月18日　羽田 09:10 発　新千歳 10:45 着" kicker="BOARDING PASS / 11" triggerLabel="搭乗券を表示" open={open} onOpenChange={setOpen} confirmLabel="搭乗券を確認" cancelLabel="閉じる">
    <div className="pp-ticket"><div className="pp-route"><div><b>HND</b><small>DEPARTURE</small></div><i></i><div><b>CTS</b><small>DESTINATION</small></div></div><div className="pp-barcode" aria-hidden="true"></div></div><div className="pp-metrics"><div><small>GATE</small><b>A11</b></div><div><small>SEAT</small><b>01A</b></div><div><small>CLASS</small><b>Y</b></div></div>
  </TransitPass>;
}
