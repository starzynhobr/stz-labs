"use client";

import Image from "next/image";
import recording from "./recording.json";
import { useState, useEffect, useMemo, useRef } from "react";
import { Pause, Play, Music2, RotateCcw } from "lucide-react";
import { Clock } from "./lib/clock";
import { fontsReady } from "./lib/measure";
import { MODE_ORDER, MODES } from "./lib/modes";
import { Scene } from "./scenes/Scene";
import { locales } from "./copy";

const walls = ["sunset", "aurora", "neon"];
const accents = ["#ff9855", "#67eaff", "#ff99d4"];
const image = i => "/lyrics/" + walls[i] + ".webp";
const stamp = n => "0:" + String(Math.floor(n)).padStart(2, "0");

// Keep the controls usable even if the browser cannot load the audio.
function silent(t) {
    const beat = 60 / 96;
    const lines = t.verses.map(([end, words]) => ({
        text: words.map(w => w[1]).join(" "), words: words.map(([at,word]) => [at*beat,word]),
        start: words[0][0]*beat, end:end*beat,
    }));
    return { lines, duration:20, artist:"STZ Labs", title:t.silent, source:"", message:"" };
}

function Overlay({song,clock,settings,accent}) {
    const ref = useRef(null);
    const [scale,setScale] = useState(0);
    const shape = MODES[settings.mode];
    useEffect(()=>{
        const observer=new ResizeObserver(([{contentRect:r}])=>{
            setScale(Math.min(r.width/shape.width, r.height/shape.height));
        });
        observer.observe(ref.current);
        return ()=>observer.disconnect();
    },[shape]);
    return <div ref={ref} className="relative grid h-[54vw] place-items-center overflow-hidden md:h-auto">
        <div className="absolute flex items-center justify-center [&>.scene]:shrink-0" style={{transform:'scale('+scale*settings.size/125+')'}}>
            <Scene song={song} settings={settings} accent={accent} shade={1.65} clock={clock}/>
        </div>
    </div>;
}

function Panel({t,mode,size,stage,night,change}) {
    const terminal=mode==="terminal";
    return <div className="order-2 mx-auto w-full max-w-[480px] self-center rounded-lg bg-[var(--tone)] p-3 font-sans text-black shadow-xl md:order-first md:p-[1.15cqw]">
        <div className="mb-2 flex items-center justify-between border-b border-black/50 px-1 pb-2 text-xs">
            <strong className="font-['Unbounded']">☰　STZLyrics</strong>{t.style}
        </div>
        {MODE_ORDER.map(key=><button key={key} onClick={()=>change({mode:key})} aria-pressed={key===mode}
          className="flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 px-2 text-left hover:bg-black/10 aria-pressed:bg-[#100e0e] aria-pressed:text-[var(--tone)] md:min-h-[3.5cqw]">
            <span className="font-['Anton'] text-[23px] font-normal md:text-[clamp(18px,2.2cqw,28px)]">{t.modes[key][0]}</span>
            <span className="text-right text-xs leading-tight md:text-[clamp(10px,1.07cqw,14px)]">{t.modes[key][1]}</span>
        </button>)}
        <label className="mt-3 block text-xs font-semibold"><span className="flex justify-between">{t.size}<output>{size}%</output></span>
            <input className="h-6 w-full cursor-pointer appearance-none bg-[linear-gradient(black,black)] bg-size-[100%_4px] bg-center bg-no-repeat accent-black [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-2 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-black" aria-label={t.size} type="range" min="40" max="125" step="5" value={size} onChange={e=>change({size:Number(e.target.value)})}/>
        </label>
        <div className="flex min-h-8 items-center justify-between text-xs font-semibold">
            {(terminal||mode==="kinetic")&&<>{terminal?t.theme:t.background}
            <div className="flex">{[false,true].map(on=><button key={String(on)} aria-pressed={on===(terminal?night:stage)} onClick={()=>change(terminal?{night:on}:{stage:on})} className="cursor-pointer px-2 py-2 aria-pressed:bg-black aria-pressed:text-[var(--tone)]">{terminal?(on?t.night:t.day):(on?t.dark:t.clear)}</button>)}</div></>}
        </div>
    </div>;
}

export default function Desktop({locale,sample = recording}) {
    const t=locales[locale]||locales.en;
    const [clock]=useState(()=>new Clock());
    const [ready,setReady]=useState(false);
    const [track,setTrack]=useState(sample);
    const song=useMemo(()=>track||silent(t),[track,t]);
    const [options,setOptions]=useState({});
    const [playing,setPlaying]=useState(false);
    const [pos,setPos]=useState(0);
    const audio=useRef(null);
    const shell=useRef(null);
    const progress=pos/song.duration;
    const wall=options.wall??song.wall??(progress<.34?0:progress<.84?1:2);
    const accent=accents[wall];
    const settings={mode:"kinetic",size:110,stage:false,night:true,language:locale==="pt"?"pt-BR":locale,shadow:true,text:"#ffffff",wordOffset:-.04,phraseOffset:0,...options};
    function change(values){setOptions(prev=>({...prev,...values}));}
    function report(time,on){
        clock.report({position:time,duration:song.duration,playing:on,at:Date.now()/1000});
        setPos(time);
        setPlaying(on);
    }
    function pause(){audio.current?.pause();report(audio.current?.currentTime??clock.now(),false);}
    function start(reset=false){
        if(reset)setOptions({}); if(reset||pos===(track?.posterTime??2.3))seek(0);
        if(audio.current)audio.current.play().catch(()=>setPlaying(false));
        else report(reset?0:clock.now(),true);
    }
    function seek(time){if(audio.current)audio.current.currentTime=time;report(time,clock.playing);}
    useEffect(()=>{
        let live=true;

        fontsReady().catch(()=>{}).then(()=>{
            const data=sample;
            if(!live)return;
            const selected=data?.lines?.length&&data.audio?data:null;
            const initial=selected?.posterTime??2.3;
            clock.report({position:initial,duration:selected?.duration??20,playing:false,at:Date.now()/1000});
            setTrack(selected);setPos(initial);setReady(true);
        });
        return ()=>{live=false;};
    },[clock,sample]);
    useEffect(()=>{
        if(!playing)return;
        function stop(){
            audio.current?.pause();
            clock.report({position:clock.now(),duration:song.duration,playing:false,at:Date.now()/1000});
            setPlaying(false);
        }
        const watcher=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stop();});
        watcher.observe(shell.current);
        const hidden=()=>{if(document.hidden)stop();};
        document.addEventListener("visibilitychange",hidden);
        const id=setInterval(()=>{
            const time=audio.current?.currentTime??clock.now();
            if(!audio.current&&time>=song.duration)clock.report({position:0,playing:true,duration:song.duration,at:Date.now()/1000});
            setPos(clock.now());
        },80);
        return ()=>{watcher.disconnect();clearInterval(id);document.removeEventListener("visibilitychange",hidden);};
    },[playing,clock,song]);
    return <>
    <div ref={shell} style={{"--tone":accent}} className="relative isolate overflow-hidden rounded-lg bg-black text-white [container-type:inline-size]">
        <Image src={image(wall)} alt="" fill unoptimized loading="eager" className="pointer-events-none -z-20 object-cover"/>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/95 via-black/35 to-black/10"/>
        {track&&<audio ref={audio} loop src={track.audio} onPlay={e=>report(e.currentTarget.currentTime,true)} onTimeUpdate={e=>report(e.currentTarget.currentTime,!e.currentTarget.paused)} onError={()=>{setTrack(null);report(0,false);}}/>}
        <div className="grid gap-2 p-3 md:min-h-[46cqw] md:grid-cols-[32%_1fr] md:gap-[3cqw] md:px-[4cqw] md:pt-[3cqw]">
            <Panel {...settings} t={t} change={change}/>
            {ready&&<Overlay clock={clock} song={song} settings={settings} accent={accent}/>}
        </div>
        <div className="flex items-center justify-between gap-2 px-[4%] py-3">
            <div className="flex items-center gap-3"><Music2 className="hidden rounded bg-[var(--tone)] p-2 text-black sm:block" size={38}/><div className="text-sm font-semibold">{song.title}<div className="text-xs font-normal text-white/75">{song.credit && !song.artistUrl ? <a href={song.credit} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{song.artist} ↗</a> : song.artist}</div></div></div>
            <div className="flex gap-2">{[t.sun,t.sky,t.neon].map((label,i)=><button key={label} aria-label={label} title={label} aria-pressed={wall===i} className="relative h-8 w-11 cursor-pointer overflow-hidden rounded aria-pressed:outline-2 aria-pressed:outline-offset-2 aria-pressed:outline-[var(--tone)] md:w-16" onClick={()=>change({wall:i})}><Image fill alt="" src={image(i)} unoptimized className="object-cover"/></button>)}</div>
        </div>
        <div className="flex items-center gap-3 px-[4%] pb-5 pt-1 text-xs md:gap-5">
            <button disabled={!ready} aria-label={playing?t.pause:t.play} onClick={()=>playing?pause():start()} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-black hover:bg-[var(--tone)]">{playing?<Pause fill="currentColor" size={18}/>:<Play fill="currentColor" size={18}/>}</button>
            <input type="range" min="0" max={song.duration} step=".01" aria-label={t.position} value={pos} onChange={e=>seek(+e.target.value)} className="h-5 min-w-0 flex-1 cursor-pointer accent-white"/>
            <span className="font-mono">{stamp(pos)} / {stamp(song.duration)}</span>
            <button onClick={()=>start(true)} aria-label={t.restart} title={t.restart} className="flex cursor-pointer items-center gap-2 rounded-full border border-white/40 p-2 hover:bg-black/50 md:px-4"><RotateCcw size={16}/><span className="hidden md:inline">{t.restart}</span></button>
        </div>
    </div>
    {song.artistUrl && <div className="mt-4 text-center text-sm text-stone-300">
        <a className="text-[#89f4ff] underline-offset-4 hover:underline" href={song.credit} target="_blank" rel="noopener noreferrer">{song.title} ↗</a>
        {"　/　"}<a className="underline underline-offset-4" href={song.artistUrl} target="_blank" rel="noopener noreferrer">{song.artist} ↗</a>
    </div>}
    </>;
}
