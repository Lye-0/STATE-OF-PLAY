'use client';
import React from 'react';
import GallerySlipAccordion from './GallerySlipAccordion';
const items=[
{value:"section-1",title:"余白の研究",subtitle:"写真展",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="gallery"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>白い壁に落ちる影を、同じ場所から一年間撮影。</p></>},
{value:"section-2",title:"反射の記録",subtitle:"写真展",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="gallery"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>水たまりに映る空を集めたシリーズ。</p></>},
{value:"section-3",title:"小さな都市",subtitle:"写真展",badge:"",content:<><span aria-hidden="true" className="acc-study" data-art="gallery"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><p>模型と実景を同じ縮尺で見せる試み。</p></>}
];
export default function Example(){return <GallerySlipAccordion items={items} defaultExpanded={['section-1']}/>;}
