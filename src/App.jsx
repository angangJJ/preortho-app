import { useState, useEffect, useRef } from "react";

const RARITY_CONFIG = {
  "◇":   { label:"コモン",           mark:"◇",   chance:0.38, border:"#94a3b8", glow:"#94a3b825", textShadow:"none",                         shine:false, holo:false, rainbow:false, bg:"linear-gradient(160deg,#1e293b,#334155)" },
  "◇◇":  { label:"アンコモン",       mark:"◇◇",  chance:0.26, border:"#4ade80", glow:"#4ade8035", textShadow:"0 0 8px #4ade80",              shine:false, holo:false, rainbow:false, bg:"linear-gradient(160deg,#052e16,#166534)" },
  "◆":   { label:"レア",             mark:"◆",   chance:0.18, border:"#fbbf24", glow:"#fbbf2450", textShadow:"0 0 10px #fbbf24",             shine:true,  holo:false, rainbow:false, bg:"linear-gradient(160deg,#451a03,#92400e)" },
  "◆◆":  { label:"ダブルレア (ex)",  mark:"◆◆",  chance:0.10, border:"#e879f9", glow:"#e879f960", textShadow:"0 0 14px #e879f9",             shine:true,  holo:true,  rainbow:false, bg:"linear-gradient(160deg,#2e1065,#6b21a8)" },
  "☆":   { label:"スーパーレア",     mark:"☆",   chance:0.04, border:"#67e8f9", glow:"#67e8f970", textShadow:"0 0 16px #67e8f9,0 0 30px #67e8f9", shine:true, holo:true, rainbow:false, bg:"linear-gradient(160deg,#0c4a6e,#0e7490)" },
  "☆☆":  { label:"スペシャルアート", mark:"☆☆",  chance:0.025,border:"#fde68a", glow:"#fde68a80", textShadow:"0 0 20px #fde68a,0 0 40px #f59e0b", shine:true, holo:true, rainbow:false, bg:"linear-gradient(160deg,#713f12,#d97706)" },
  "☆☆☆": { label:"イマーシブ",       mark:"☆☆☆", chance:0.005,border:"#fff",    glow:"#ffffff90", textShadow:"0 0 20px #fff,0 0 40px #c4b5fd",    shine:true, holo:true, rainbow:true,  bg:"linear-gradient(160deg,#1e1b4b,#4c1d95)" },
};

const TYPE_CFG = {
  "ほのお":  {color:"#f97316",bg:"linear-gradient(135deg,#7f1d1d,#b45309)",icon:"🔥"},
  "みず":    {color:"#38bdf8",bg:"linear-gradient(135deg,#0c4a6e,#0e7490)",icon:"💧"},
  "くさ":    {color:"#4ade80",bg:"linear-gradient(135deg,#052e16,#166534)",icon:"🌿"},
  "でんき":  {color:"#fbbf24",bg:"linear-gradient(135deg,#451a03,#854d0e)",icon:"⚡"},
  "こおり":  {color:"#a5f3fc",bg:"linear-gradient(135deg,#0c4a6e,#164e63)",icon:"❄️"},
  "エスパー":{color:"#e879f9",bg:"linear-gradient(135deg,#3b0764,#6b21a8)",icon:"🔮"},
  "あく":    {color:"#818cf8",bg:"linear-gradient(135deg,#1e1b4b,#3730a3)",icon:"🌑"},
  "ドラゴン":{color:"#f59e0b",bg:"linear-gradient(135deg,#451a03,#92400e)",icon:"🐉"},
  "かぜ":    {color:"#86efac",bg:"linear-gradient(135deg,#052e16,#065f46)",icon:"🌬️"},
  "いわ":    {color:"#a8a29e",bg:"linear-gradient(135deg,#1c1917,#44403c)",icon:"🪨"},
  "みつりん":{color:"#84cc16",bg:"linear-gradient(135deg,#1a2e05,#365314)",icon:"🌳"},
  "うみ":    {color:"#22d3ee",bg:"linear-gradient(135deg,#0c4a6e,#164e63)",icon:"🌊"},
  "ほし":    {color:"#c4b5fd",bg:"linear-gradient(135deg,#1e1b4b,#4c1d95)",icon:"⭐"},
  "ほのおみず":{color:"#fb923c",bg:"linear-gradient(135deg,#7f1d1d,#0c4a6e)",icon:"✨"},
  "でんきくさ":{color:"#a3e635",bg:"linear-gradient(135deg,#451a03,#1a2e05)",icon:"🌩️"},
  "ノーマル":{color:"#94a3b8",bg:"linear-gradient(135deg,#1e293b,#334155)",icon:"⚪"},
};

const ALL_CARDS = [
  {id:"c01",rarity:"◇",  name:"ホノボー",           emoji:"🔥",type:"ほのお",   hp:40, power:"ちいさなほのお",       evo:"ホノライ",        desc:"手のひらにのる小さな炎の精。怒るとすこしあつい。",color:["#ef4444","#dc2626"]},
  {id:"c02",rarity:"◇",  name:"ミズポン",           emoji:"💧",type:"みず",     hp:40, power:"みずてっぽう",         evo:"ミズリュウ",      desc:"丸くてぷにぷに。水をためて飛ばすのが大好き。",color:["#38bdf8","#0ea5e9"]},
  {id:"c03",rarity:"◇",  name:"クサッパ",           emoji:"🌿",type:"くさ",     hp:40, power:"はっぱカッター",       evo:"モリドラ",        desc:"頭の葉っぱでひかりをあびてエネルギーをためる。",color:["#4ade80","#22c55e"]},
  {id:"c04",rarity:"◇",  name:"ピリリン",           emoji:"⚡",type:"でんき",   hp:35, power:"でんきショック",       evo:null,              desc:"ほっぺからつねに電気がでている。さわると少しピリッとする。",color:["#fbbf24","#f59e0b"]},
  {id:"c05",rarity:"◇",  name:"コリスノー",         emoji:"❄️",type:"こおり",   hp:45, power:"こごえるかぜ",         evo:null,              desc:"まるいからだが冷たくてひんやり。夏でも周りが少し涼しい。",color:["#bae6fd","#38bdf8"]},
  {id:"c06",rarity:"◇",  name:"フワリン",           emoji:"🌬️",type:"かぜ",     hp:30, power:"そよかぜ",             evo:"フワリーナ",      desc:"ふわふわ漂う風の妖精。追いかけると逃げてしまう。",color:["#86efac","#4ade80"]},
  {id:"c07",rarity:"◇",  name:"ゴロッコ",           emoji:"🪨",type:"いわ",     hp:60, power:"たいあたり",           evo:null,              desc:"体がまるごと岩でできている。転がるのが移動手段。",color:["#a8a29e","#78716c"]},
  {id:"c08",rarity:"◇",  name:"モリーラ",           emoji:"🍄",type:"みつりん", hp:50, power:"ほうし",               evo:null,              desc:"森の奥に住むきのこのようなモンスター。光ると光合成中。",color:["#84cc16","#65a30d"]},
  {id:"u01",rarity:"◇◇", name:"ホノライ",           emoji:"🦊",type:"ほのお",   hp:75, power:"かえんほうしゃ",       evo:"ホノキング",      desc:"ホノボーが成長した炎狐。しっぽの炎で仲間に合図を送る。",color:["#fb923c","#ea580c"]},
  {id:"u02",rarity:"◇◇", name:"ミズリュウ",         emoji:"🐉",type:"みず",     hp:80, power:"アクアジェット",       evo:"グレートミズリュウ",desc:"ミズポンが進化した水龍。潮を操って仲間を守る。",color:["#22d3ee","#0891b2"]},
  {id:"u03",rarity:"◇◇", name:"モリドラ",           emoji:"🌳",type:"みつりん", hp:85, power:"リーフストーム",       evo:null,              desc:"クサッパが森の力を受けて進化。枝角で嵐を呼ぶ。",color:["#4ade80","#15803d"]},
  {id:"u04",rarity:"◇◇", name:"フワリーナ",         emoji:"🌪️",type:"かぜ",     hp:70, power:"かまいたち",           evo:"フワリオン",      desc:"フワリンが成長した姿。つむじ風を自在に操る。",color:["#a7f3d0","#34d399"]},
  {id:"u05",rarity:"◇◇", name:"ナイトゥース",       emoji:"🐺",type:"あく",     hp:75, power:"かみくだく",           evo:null,              desc:"夜になると力が増す狼型モンスター。牙がとても鋭い。",color:["#818cf8","#6366f1"]},
  {id:"u06",rarity:"◇◇", name:"スターリー",         emoji:"⭐",type:"ほし",     hp:65, power:"スターダスト",         evo:"スターリオン",    desc:"夜空から降ってきた星のモンスター。体が少し光っている。",color:["#c4b5fd","#a78bfa"]},
  {id:"u07",rarity:"◇◇", name:"エレキキツネ",       emoji:"🦊",type:"でんき",   hp:70, power:"10まんボルト",         evo:null,              desc:"電気をためたしっぽが9本ある。とても賢い。",color:["#fde047","#eab308"]},
  {id:"u08",rarity:"◇◇", name:"ブリザーバード",     emoji:"🦅",type:"こおり",   hp:80, power:"ふぶき",               evo:null,              desc:"翼を広げると雪が降り出す氷の鷲。",color:["#e0f2fe","#7dd3fc"]},
  {id:"r01",rarity:"◆",  name:"ホノキング",         emoji:"🦁",type:"ほのお",   hp:120,power:"だいもんじ",           evo:null,              desc:"ホノライの最終進化。炎のたてがみが太陽のように輝く炎獅子王。",color:["#dc2626","#991b1b"]},
  {id:"r02",rarity:"◆",  name:"グレートミズリュウ", emoji:"🐋",type:"うみ",     hp:130,power:"ハイドロカノン",       evo:null,              desc:"ミズリュウの最終進化。大海原を統べる海の守護者。",color:["#164e63","#0e7490"]},
  {id:"r03",rarity:"◆",  name:"フワリオン",         emoji:"🌩️",type:"かぜ",     hp:110,power:"エアスラッシュ",       evo:null,              desc:"フワリーナの最終進化。嵐を呼ぶ風のドラゴン。",color:["#6ee7b7","#059669"]},
  {id:"r04",rarity:"◆",  name:"スターリオン",       emoji:"🌠",type:"ほし",     hp:120,power:"りゅうせいぐん",       evo:null,              desc:"スターリーの最終進化。流れ星を操る宇宙の支配者。",color:["#ddd6fe","#7c3aed"]},
  {id:"r05",rarity:"◆",  name:"サンダーウルフ",     emoji:"🐾",type:"でんきくさ",hp:115,power:"らいめいげり",       evo:null,              desc:"雷と草の力を持つ珍しい狼型ドラゴン。",color:["#a3e635","#4d7c0f"]},
  {id:"r06",rarity:"◆",  name:"ムーンシャドウ",     emoji:"🌑",type:"あく",     hp:105,power:"シャドーボール",       evo:null,              desc:"月の影からうまれた幻のモンスター。昼間は姿が見えない。",color:["#1e1b4b","#3730a3"]},
  {id:"r07",rarity:"◆",  name:"マグマドラゴン",     emoji:"🌋",type:"ほのお",   hp:130,power:"ボルケーノクラッシュ", evo:null,              desc:"火山に住む古代のドラゴン。怒ると溶岩を吹き出す。",color:["#dc2626","#7f1d1d"]},
  {id:"d01",rarity:"◆◆", name:"インフェルノex",     emoji:"🔴",type:"ほのおみず",hp:180,power:"インフェルノバースト",evo:null,              desc:"炎と水を同時に操る伝説のモンスター。存在するだけで周囲の空気が揺らめく。",color:["#ef4444","#0ea5e9"]},
  {id:"d02",rarity:"◆◆", name:"ギャラクシーバードex",emoji:"🦋",type:"ほし",   hp:190,power:"コスモブレイク",       evo:null,              desc:"銀河を渡る蝶型の伝説。羽ばたくたびに星が生まれる。",color:["#818cf8","#fbbf24"]},
  {id:"d03",rarity:"◆◆", name:"アーストータスex",   emoji:"🐢",type:"みつりん", hp:200,power:"グラスタンク",         evo:null,              desc:"大地を背負う神亀。1万年生きるといわれる大古のモンスター。",color:["#84cc16","#78716c"]},
  {id:"d04",rarity:"◆◆", name:"フリーズドレイクex", emoji:"🧊",type:"こおり",   hp:185,power:"ブリザードドライブ",   evo:null,              desc:"絶対零度の息を吐く氷龍。その姿を見た者は凍りついてしまう。",color:["#bae6fd","#0c4a6e"]},
  {id:"s01",rarity:"☆",  name:"クリスタルフェニックス",emoji:"🦚",type:"ほのお", hp:220,power:"フェニックスバースト",evo:null,              desc:"伝説の不死鳥。倒されても炎の中から何度でも蘇る。",color:["#fde68a","#f97316"]},
  {id:"s02",rarity:"☆",  name:"ディープシーレヴィア", emoji:"🌊",type:"うみ",   hp:230,power:"グランドタイダル",     evo:null,              desc:"大海原を統べる神の化身。嵐を呼び、波を操り、海底を揺らす。",color:["#06b6d4","#0c4a6e"]},
  {id:"sa1",rarity:"☆☆", name:"ネビュラドラゴン",   emoji:"🌌",type:"ドラゴン", hp:260,power:"ネビュラクラッシュ",   evo:null,              desc:"星雲から生まれた宇宙龍。その体には銀河が映り込む。時間と空間を超越した存在。",color:["#4f46e5","#7c3aed"]},
  {id:"sa2",rarity:"☆☆", name:"ゴールデンホーン",   emoji:"🦄",type:"ほし",     hp:250,power:"ゴールドビーム",       evo:null,              desc:"金色の角を持つ幻の一角獣。現れた場所に奇跡をもたらすという。",color:["#fde047","#f59e0b"]},
  {id:"im1",rarity:"☆☆☆",name:"オメガドラゴン",     emoji:"🐲",type:"ドラゴン", hp:320,power:"∞オメガバースト",      evo:null,              desc:"すべてのモンスターの頂点。歯列矯正をやりきった者だけが出会える伝説の龍。",color:["#fde68a","#f0abfc"]},
];

const todayStr = () => new Date().toISOString().slice(0,10);
const loadState = () => { try{const s=localStorage.getItem("preortho_v4");return s?JSON.parse(s):null;}catch{return null;} };
const defaultState = () => ({collection:[],packs:1,streak:0,lastDate:null,log:{},dayTimer:0,dayRunning:false});
function persist(s,setter){setter(s);try{localStorage.setItem("preortho_v4",JSON.stringify(s));}catch{}}

function drawCard(){
  const roll=Math.random();let cum=0;let rarity="◇";
  for(const[r,cfg]of Object.entries(RARITY_CONFIG)){cum+=cfg.chance;if(roll<cum){rarity=r;break;}}
  const pool=ALL_CARDS.filter(c=>c.rarity===rarity);
  return pool[Math.floor(Math.random()*pool.length)];
}
function fmt(s){const m=Math.floor(s/60),sec=s%60;return`${m}:${sec.toString().padStart(2,"0")}`;}

// ===================== CARD =====================
function Card({card,mini=false,onClick,isNew=false,faceDown=false}){
  const rc=RARITY_CONFIG[card.rarity];
  const tc=TYPE_CFG[card.type]||TYPE_CFG["ノーマル"];
  const [c1,c2]=card.color;
  if(faceDown) return(
    <div className="card card-facedown" onClick={onClick}>
      <div className="facedown-inner">
        <div className="facedown-pattern"/>
        <div className="facedown-logo">🎴</div>
      </div>
    </div>
  );
  return(
    <div className={`card ${mini?"card-mini":"card-full"} ${isNew?"card-new":""} ${rc.rainbow?"card-rainbow":rc.holo?"card-holo":""}`}
      style={{"--c1":c1,"--c2":c2,"--border":rc.border,"--glow":rc.glow,"--tc":tc.color}} onClick={onClick}>
      {rc.rainbow&&<div className="fx-rainbow"/>}
      {rc.holo&&<div className="fx-holo"/>}
      {rc.shine&&<div className="fx-shine"/>}

      {/* Card frame */}
      <div className="card-frame" style={{background:rc.bg}}>
        {/* Top bar */}
        <div className="card-topbar">
          <div className="card-namebox">
            <span className="card-typename-icon">{tc.icon}</span>
            <span className="card-name-text">{card.name}</span>
          </div>
          <div className="card-hpbox">
            <span className="card-hp-label">HP</span>
            <span className="card-hp-val" style={{color:rc.border,textShadow:rc.textShadow}}>{card.hp}</span>
          </div>
        </div>

        {/* Art area */}
        <div className="card-art-area" style={{background:`linear-gradient(160deg,${c1}aa,${c2}cc)`}}>
          <div className="card-art-inner">
            <div className="card-emoji-bg" style={{textShadow:`0 0 30px ${c1},0 0 60px ${c1}`}}>{card.emoji}</div>
          </div>
          {!mini&&<div className="card-type-strip" style={{background:tc.bg}}>
            <span style={{color:tc.color,fontWeight:900,fontSize:"0.6rem",letterSpacing:"0.1em"}}>{card.type.toUpperCase()}</span>
          </div>}
        </div>

        {/* Bottom info */}
        {!mini&&<div className="card-bottom">
          <div className="card-power-row">
            <span className="card-power-cost" style={{background:tc.color}}>⚡</span>
            <span className="card-power-name">{card.power}</span>
            <span className="card-power-dmg" style={{color:rc.border}}>{card.hp/2}</span>
          </div>
          <div className="card-desc-text">{card.desc}</div>
          {card.evo&&<div className="card-evo-row">→ {card.evo} へ進化</div>}
        </div>}

        {/* Rarity footer */}
        <div className="card-footer">
          {mini&&<span className="card-mini-type" style={{color:tc.color}}>{tc.icon}</span>}
          <span className="card-rarity-dots" style={{color:rc.border,textShadow:rc.textShadow}}>{rc.mark}</span>
          {!mini&&<span className="card-rarity-label" style={{color:rc.border}}>{rc.label}</span>}
        </div>
      </div>
    </div>
  );
}

// ===================== PACK OPEN =====================
function PackOpenScene({onDone}){
  const[phase,setPhase]=useState("idle"); // idle shake burst reveal
  const[cards,setCards]=useState([]);
  const[revealed,setRevealed]=useState([]);
  const[tapped,setTapped]=useState(false);

  useEffect(()=>{setCards([drawCard(),drawCard(),drawCard()]);},[]);

  const handleTap=()=>{
    if(tapped)return;
    setTapped(true);
    setPhase("shake");
    setTimeout(()=>setPhase("burst"),900);
    setTimeout(()=>{setPhase("reveal");revealSequence()},1400);
  };

  const revealSequence=()=>{
    [0,1,2].forEach(i=>setTimeout(()=>setRevealed(p=>[...p,i]),i*600+200));
  };

  if(phase==="idle"||phase==="shake"||phase==="burst") return(
    <div className="pack-stage">
      <div className="pack-bg-glow"/>
      <div className="pack-title-text">パックを開けよう！</div>
      <div className={`pack-wrapper ${phase==="shake"?"pack-shaking":""} ${phase==="burst"?"pack-burst":""}`} onClick={handleTap}>
        <div className="pack-card-visual">
          <div className="pack-shine-fx"/>
          <div className="pack-card-face">
            <div className="pack-card-logo">🎴</div>
            <div className="pack-card-label">プレオルソTCG</div>
            <div className="pack-card-sub">タップして開ける</div>
          </div>
          <div className="pack-particles">
            {[...Array(8)].map((_,i)=><div key={i} className="particle" style={{animationDelay:`${i*0.15}s`,transform:`rotate(${i*45}deg)`}}/>)}
          </div>
        </div>
      </div>
      {phase==="idle"&&<div className="pack-tap-hint">✨ タップ ✨</div>}
    </div>
  );

  return(
    <div className="pack-stage reveal-stage">
      <div className="pack-bg-glow reveal-glow"/>
      <div className="reveal-header">✨ カードゲット！</div>
      <div className="reveal-row">
        {cards.map((c,i)=>(
          <div key={c.id+i} className={`reveal-slot ${revealed.includes(i)?"slot-revealed":"slot-hidden"}`}>
            {revealed.includes(i)
              ?<Card card={c} isNew/>
              :<Card card={c} faceDown/>}
          </div>
        ))}
      </div>
      {revealed.length===3&&(
        <button className="btn-collect" onClick={()=>onDone(cards)}>
          <span>コレクションに追加</span><span className="btn-arrow">→</span>
        </button>
      )}
    </div>
  );
}

// ===================== COLLECTION =====================
function CollectionScreen({collection,onBack}){
  const[selected,setSelected]=useState(null);
  const[filter,setFilter]=useState("all");
  const ownedSet=new Set(collection);
  const filters=["all",...Object.keys(RARITY_CONFIG)];
  const shown=ALL_CARDS.filter(c=>filter==="all"||c.rarity===filter);

  return(
    <div className="screen">
      {/* Header */}
      <div className="col-header">
        <button className="back-btn" onClick={onBack}>‹</button>
        <div className="col-title">図鑑</div>
        <div className="col-count"><span style={{color:"#fde68a",fontWeight:900}}>{ownedSet.size}</span><span style={{color:"#64748b"}}>/{ALL_CARDS.length}</span></div>
      </div>

      {/* Progress bar */}
      <div className="col-progress-wrap">
        <div className="col-progress-bar">
          <div className="col-progress-fill" style={{width:`${(ownedSet.size/ALL_CARDS.length*100).toFixed(1)}%`}}/>
        </div>
        <span className="col-progress-pct">{(ownedSet.size/ALL_CARDS.length*100).toFixed(0)}%</span>
      </div>

      {/* Rarity filter chips */}
      <div className="filter-row">
        {filters.map(r=>{
          const rc=RARITY_CONFIG[r];
          const active=filter===r;
          return(
            <button key={r} onClick={()=>setFilter(r)}
              className={`filter-chip ${active?"chip-active":""}`}
              style={active&&rc?{background:rc.border+"22",borderColor:rc.border,color:rc.border}:{}}>
              {r==="all"?"ALL":rc.mark}
            </button>
          );
        })}
      </div>

      {/* Detail modal */}
      {selected&&(
        <div className="detail-overlay" onClick={()=>setSelected(null)}>
          <div className="detail-modal" onClick={e=>e.stopPropagation()}>
            <Card card={selected}/>
            <button className="btn-close" onClick={()=>setSelected(null)}>✕ 閉じる</button>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="col-grid">
        {shown.map(c=>{
          const have=ownedSet.has(c.id);
          const rc=RARITY_CONFIG[c.rarity];
          return(
            <div key={c.id} className={`col-slot ${have?"slot-owned":"slot-missing"}`}
              onClick={()=>have&&setSelected(c)}
              style={have?{"--glow":rc.glow,"--border":rc.border}:{}}>
              {have
                ?<Card card={c} mini/>
                :<div className="slot-mystery">
                  <div className="mystery-mark">{RARITY_CONFIG[c.rarity].mark}</div>
                  <div className="mystery-q">?</div>
                </div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ===================== NIGHT MODAL =====================
function NightModal({onSelect,onClose}){
  return(
    <div className="modal-overlay" onClick={onClose}>
      <div className="night-modal" onClick={e=>e.stopPropagation()}>
        <div className="night-modal-moon">🌙</div>
        <div className="night-modal-title">就寝装着のきろく</div>
        <div className="night-modal-sub">今朝、どうでしたか？</div>
        <button className="night-btn full" onClick={()=>onSelect("full")}>
          <div className="night-btn-icon">😴✅</div>
          <div><div className="night-btn-label">朝まで装着できた！</div><div className="night-btn-sub">起きるまでずっとつけていた</div></div>
        </button>
        <button className="night-btn partial" onClick={()=>onSelect("partial")}>
          <div className="night-btn-icon">😴❌</div>
          <div><div className="night-btn-label">途中で外れていた…</div><div className="night-btn-sub">起きたら外れていた／外してしまった</div></div>
        </button>
        <button className="btn-cancel" onClick={onClose}>キャンセル</button>
      </div>
    </div>
  );
}

// ===================== LOG SCREEN =====================
function LogScreen({log,onBack}){
  const entries=Object.entries(log).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,30);
  const nl=v=>v==="full"?"😴✅朝まで":v==="partial"?"😴❌途中外れ":"🌙未記録";
  const nc=v=>v==="full"?"badge-ok":v==="partial"?"badge-partial":"badge-ng";
  return(
    <div className="screen">
      <div className="col-header">
        <button className="back-btn" onClick={onBack}>‹</button>
        <div className="col-title">きろく</div>
        <div/>
      </div>
      <div style={{padding:"0.8rem"}}>
        {entries.length===0&&<div className="empty-log">まだ記録がないよ！<br/>クエストをクリアしよう🎯</div>}
        {entries.map(([date,l])=>(
          <div key={date} className="log-card">
            <div className="log-date-col">
              <div className="log-date-mm">{date.slice(5,7)}/{date.slice(8)}</div>
              <div className="log-weekday">{["日","月","火","水","木","金","土"][new Date(date).getDay()]}曜</div>
            </div>
            <div className="log-badges-col">
              <span className={`log-badge ${l.day?"badge-ok":"badge-ng"}`}>☀️ {l.day?"クリア":"未達成"}</span>
              <span className={`log-badge ${nc(l.night)}`}>{nl(l.night)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ===================== MAIN =====================
export default function App(){
  const[state,setState]=useState(()=>loadState()||defaultState());
  const[screen,setScreen]=useState("main");
  const[openingPack,setOpeningPack]=useState(false);
  const[showNight,setShowNight]=useState(false);
  const[flash,setFlash]=useState(null);
  const timerRef=useRef(null);
  const set=s=>persist(s,setState);

  useEffect(()=>{
    if(state.dayRunning){
      timerRef.current=setInterval(()=>{
        setState(prev=>{const n={...prev,dayTimer:prev.dayTimer+1};try{localStorage.setItem("preortho_v4",JSON.stringify(n));}catch{}return n;});
      },1000);
    }else clearInterval(timerRef.current);
    return()=>clearInterval(timerRef.current);
  },[state.dayRunning]);

  const flash2=(msg,type="win")=>{setFlash({msg,type});setTimeout(()=>setFlash(null),3000);};

  const todayLog=()=>state.log[todayStr()]||{day:false,night:null};

  const getStreak=st=>{
    const t=todayStr(),y=new Date(Date.now()-86400000).toISOString().slice(0,10);
    if(st.lastDate===y)return{newStreak:st.streak+1,newLastDate:t};
    if(st.lastDate===t)return{newStreak:st.streak,newLastDate:t};
    return{newStreak:1,newLastDate:t};
  };

  const completeDay=()=>{
    const t=todayStr();if(state.log[t]?.day)return;
    const log={...(state.log[t]||{}),day:true};
    const{newStreak,newLastDate}=getStreak(state);
    const earn=log.day&&log.night&&!(state.log[t]?.day&&state.log[t]?.night);
    set({...state,streak:newStreak,lastDate:newLastDate,log:{...state.log,[t]:log},dayRunning:false,packs:state.packs+(earn?1:0)});
    flash2(earn?"🎴 パックゲット！今日のクエスト完了！":"☀️ 日中クリア！",earn?"pack":"win");
  };

  const completeNight=result=>{
    const t=todayStr();if(state.log[t]?.night)return;
    const log={...(state.log[t]||{}),night:result};
    const{newStreak,newLastDate}=getStreak(state);
    const earn=log.day&&log.night&&!(state.log[t]?.day&&state.log[t]?.night);
    set({...state,streak:newStreak,lastDate:newLastDate,log:{...state.log,[t]:log},packs:state.packs+(earn?1:0)});
    setShowNight(false);
    const nm=result==="full"?"🌙 朝まで完璧！":"🌙 記録したよ！";
    flash2(earn?`${nm} パックゲット！`:nm,earn?"pack":result==="full"?"win":"info");
  };

  const handlePackDone=cards=>{
    set({...state,packs:state.packs-1,collection:[...new Set([...state.collection,...cards.map(c=>c.id)])]});
    setOpeningPack(false);
  };

  const log=todayLog();
  const dayDone=log.day||state.dayTimer>=3600;
  const nightDone=!!log.night;
  const allDone=dayDone&&nightDone;
  const pct=Math.min(state.dayTimer/3600*100,100);
  const owned=new Set(state.collection).size;

  if(screen==="collection")return<CollectionScreen collection={[...new Set(state.collection)]} onBack={()=>setScreen("main")}/>;
  if(screen==="log")return<LogScreen log={state.log} onBack={()=>setScreen("main")}/>;
  if(openingPack)return<div className="app"><PackOpenScene onDone={handlePackDone}/></div>;

  return(
    <div className="app">
      {flash&&<div className={`toast toast-${flash.type}`}>{flash.msg}</div>}
      {showNight&&<NightModal onSelect={completeNight} onClose={()=>setShowNight(false)}/>}

      {/* Header */}
      <header className="main-header">
        <div className="header-brand">
          <span className="brand-icon">🎴</span>
          <span className="brand-name">プレオルソTCG</span>
        </div>
        <div className="header-right">
          <div className={`pack-pill ${state.packs>0?"pack-pill-active":""}`} onClick={()=>state.packs>0&&setOpeningPack(true)}>
            <span className="pack-pill-icon">🎴</span>
            <span className="pack-pill-num">{state.packs}</span>
            {state.packs>0&&<span className="pack-pill-dot"/>}
          </div>
          <div className="streak-pill">🔥{state.streak}</div>
        </div>
      </header>

      {/* Pack banner */}
      {state.packs>0&&(
        <div className="pack-banner" onClick={()=>setOpeningPack(true)}>
          <div className="pack-banner-shimmer"/>
          <span className="pack-banner-text">🎴 パックが {state.packs}個 あるよ！</span>
          <span className="pack-banner-cta">開ける →</span>
        </div>
      )}

      {/* Quest cards */}
      <div className="quest-section">
        <div className="section-eyebrow">DAILY QUEST</div>
        <div className="section-heading">今日のクエスト</div>
        {!allDone&&<div className="quest-sub">両方クリアで 🎴 パック1個ゲット！</div>}

        {/* Day quest */}
        <div className={`quest-tile ${dayDone?"tile-done":""}`}>
          <div className="tile-left">
            <div className={`tile-icon-wrap ${dayDone?"icon-done":""}`}>☀️</div>
            <div className="tile-info">
              <div className="tile-title">日中装着</div>
              <div className="tile-sub">1時間つける</div>
            </div>
          </div>
          {dayDone
            ?<div className="tile-clear-badge">✓ CLEAR</div>
            :<div className="tile-right-timer">
              <div className="tile-timer-num">{fmt(state.dayTimer)}</div>
              <div className="tile-mini-bar"><div className="tile-mini-fill" style={{width:`${pct}%`}}/></div>
            </div>}
        </div>
        {!dayDone&&(
          <div className="timer-controls">
            <div className="big-timer">{fmt(state.dayTimer)}<span className="big-timer-goal"> / 60:00</span></div>
            <div className="progress-pill-wrap">
              <div className="progress-pill-bg">
                <div className="progress-pill-fill" style={{width:`${pct}%`}}/>
                <div className="progress-tooth" style={{left:`${Math.max(pct,2)}%`}}>🦷</div>
              </div>
            </div>
            <div className="ctrl-row">
              <button className={`btn-ctrl ${state.dayRunning?"btn-stop":"btn-go"}`}
                onClick={()=>set({...state,dayRunning:!state.dayRunning})}>
                {state.dayRunning?"⏸ ストップ":"▶ スタート"}
              </button>
              {state.dayTimer>=3600&&<button className="btn-ctrl btn-clear" onClick={completeDay}>🎯 クリア！</button>}
            </div>
          </div>
        )}

        {/* Night quest */}
        <div className={`quest-tile ${nightDone?"tile-done":""}`} style={{marginTop:"0.6rem"}}>
          <div className="tile-left">
            <div className={`tile-icon-wrap ${nightDone?"icon-done":""}`}>🌙</div>
            <div className="tile-info">
              <div className="tile-title">就寝装着</div>
              <div className="tile-sub">寝るときにつける</div>
            </div>
          </div>
          {nightDone
            ?<div className={`tile-clear-badge ${log.night==="partial"?"badge-partial-c":""}`}>
              {log.night==="full"?"✓ 完璧":"△ 途中外れ"}
            </div>
            :<button className="btn-night-tile" onClick={()=>setShowNight(true)}>今朝の記録 →</button>}
        </div>
        {nightDone&&<div className={`night-result-strip ${log.night==="full"?"strip-full":"strip-partial"}`}>
          {log.night==="full"?"😴✅ 朝まで装着できた！ナイス！":"😴❌ 途中外れ。明日またがんばろう！"}
        </div>}

        {/* All clear */}
        {allDone&&(
          <div className="all-clear-tile">
            <div className="all-clear-glow"/>
            <div className="all-clear-content">
              <div className="all-clear-trophy">🏆</div>
              <div className="all-clear-label">今日のクエスト全クリ！</div>
              <div className="all-clear-sub">パックをゲットしたよ 🎴</div>
            </div>
          </div>
        )}
      </div>

      {/* Collection preview */}
      <div className="preview-section">
        <div className="preview-header">
          <div><div className="section-eyebrow">COLLECTION</div><div className="section-heading">コレクション</div></div>
          <button className="preview-all-btn" onClick={()=>setScreen("collection")}>図鑑を見る →</button>
        </div>
        <div className="preview-track">
          {ALL_CARDS.filter(c=>state.collection.includes(c.id)).slice(-8).map((c,i)=>(
            <div key={c.id+i} className="preview-item" onClick={()=>setScreen("collection")}>
              <Card card={c} mini/>
            </div>
          ))}
          {owned===0&&<div className="preview-empty">クエストをクリアしてパックを開けよう！</div>}
        </div>
        <div className="progress-label">{owned} / {ALL_CARDS.length} 枚コレクト</div>
        <div className="overall-bar"><div className="overall-fill" style={{width:`${owned/ALL_CARDS.length*100}%`}}/></div>
      </div>

      {/* Bottom nav */}
      <nav className="bottom-nav">
        <button className="nav-item" onClick={()=>setScreen("collection")}>
          <span className="nav-icon">📚</span><span className="nav-label">図鑑</span>
        </button>
        <button className="nav-item" onClick={()=>setScreen("log")}>
          <span className="nav-icon">📅</span><span className="nav-label">きろく</span>
        </button>
        <button className="nav-item nav-item-sm" onClick={()=>{if(window.confirm("リセットしますか？"))set(defaultState());}}>
          <span className="nav-icon">⚙️</span>
        </button>
      </nav>

      <style>{CSS}</style>
    </div>
  );
}

const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@700;900&family=M+PLUS+Rounded+1c:wght@400;700;900&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;}
body{background:#080c18;overscroll-behavior:none;}
.app{min-height:100vh;background:radial-gradient(ellipse 120% 60% at 50% 0%,#1e1b4b 0%,#080c18 60%);color:#e2e8f0;font-family:'M PLUS Rounded 1c',sans-serif;padding-bottom:5.5rem;position:relative;overflow-x:hidden;}

/* HEADER */
.main-header{display:flex;justify-content:space-between;align-items:center;padding:0.9rem 1rem;position:sticky;top:0;z-index:20;background:rgba(8,12,24,0.85);backdrop-filter:blur(16px);border-bottom:1px solid rgba(99,102,241,0.2);}
.header-brand{display:flex;align-items:center;gap:0.5rem;}
.brand-icon{font-size:1.4rem;}
.brand-name{font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:1rem;background:linear-gradient(90deg,#fde68a,#f59e0b);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.header-right{display:flex;align-items:center;gap:0.5rem;}
.pack-pill{display:flex;align-items:center;gap:4px;padding:5px 12px;border-radius:99px;background:#1e293b;border:1.5px solid #334155;cursor:pointer;position:relative;transition:all 0.2s;}
.pack-pill-active{background:linear-gradient(135deg,#4c1d95,#6d28d9);border-color:#7c3aed;box-shadow:0 0 16px #7c3aed66;animation:packPulse 2s ease-in-out infinite;}
@keyframes packPulse{0%,100%{box-shadow:0 0 12px #7c3aed55;}50%{box-shadow:0 0 24px #7c3aed99;}}
.pack-pill-icon{font-size:1rem;}
.pack-pill-num{font-weight:900;font-size:0.95rem;color:white;}
.pack-pill-dot{position:absolute;top:-3px;right:-3px;width:9px;height:9px;background:#f59e0b;border-radius:50%;border:2px solid #080c18;animation:dotBlink 1s ease-in-out infinite;}
@keyframes dotBlink{0%,100%{opacity:1;}50%{opacity:0.3;}}
.streak-pill{padding:5px 10px;border-radius:99px;background:#431407;border:1.5px solid #f97316;font-size:0.85rem;font-weight:900;color:#fed7aa;}

/* PACK BANNER */
.pack-banner{position:relative;margin:0.8rem 1rem 0;padding:0.8rem 1.2rem;background:linear-gradient(135deg,#2e1065,#4c1d95);border:1.5px solid #7c3aed;border-radius:14px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;overflow:hidden;}
.pack-banner-shimmer{position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent);animation:shimmerSlide 2s ease-in-out infinite;}
@keyframes shimmerSlide{0%{transform:translateX(-100%);}100%{transform:translateX(100%);}}
.pack-banner-text{font-weight:700;font-size:0.9rem;color:#ddd6fe;position:relative;}
.pack-banner-cta{font-weight:900;font-size:0.85rem;color:#fde68a;position:relative;background:rgba(245,158,11,0.15);padding:3px 10px;border-radius:99px;border:1px solid #f59e0b44;}

/* QUEST SECTION */
.quest-section{padding:1.2rem 1rem 0;}
.section-eyebrow{font-size:0.65rem;font-weight:900;letter-spacing:0.15em;color:#6366f1;margin-bottom:2px;}
.section-heading{font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:1.1rem;color:#f1f5f9;margin-bottom:0.2rem;}
.quest-sub{font-size:0.75rem;color:#f59e0b;font-weight:700;margin-bottom:0.8rem;}

/* QUEST TILE */
.quest-tile{display:flex;justify-content:space-between;align-items:center;padding:0.9rem 1rem;background:linear-gradient(135deg,rgba(30,41,59,0.8),rgba(30,27,75,0.6));border:1.5px solid #334155;border-radius:16px;backdrop-filter:blur(8px);}
.quest-tile.tile-done{border-color:#22c55e55;background:linear-gradient(135deg,rgba(5,46,22,0.5),rgba(20,83,45,0.3));}
.tile-left{display:flex;align-items:center;gap:0.7rem;}
.tile-icon-wrap{width:44px;height:44px;border-radius:12px;background:rgba(99,102,241,0.15);border:1.5px solid #4338ca;display:flex;align-items:center;justify-content:center;font-size:1.5rem;transition:all 0.3s;}
.tile-icon-wrap.icon-done{background:rgba(22,163,74,0.15);border-color:#16a34a;}
.tile-title{font-weight:900;font-size:0.95rem;}
.tile-sub{font-size:0.72rem;color:#94a3b8;margin-top:1px;}
.tile-clear-badge{font-family:'Zen Maru Gothic',sans-serif;font-size:0.75rem;font-weight:900;color:#22c55e;border:2px solid #22c55e;border-radius:8px;padding:4px 10px;background:rgba(22,163,74,0.1);}
.tile-clear-badge.badge-partial-c{color:#fb923c;border-color:#fb923c;background:rgba(251,146,60,0.1);}
.tile-right-timer{text-align:right;}
.tile-timer-num{font-family:'Zen Maru Gothic',sans-serif;font-size:1.1rem;font-weight:900;color:#fde68a;}
.tile-mini-bar{width:70px;height:4px;background:#1e293b;border-radius:99px;margin-top:4px;overflow:hidden;}
.tile-mini-fill{height:100%;background:linear-gradient(90deg,#f59e0b,#fde047);border-radius:99px;transition:width 1s linear;}
.btn-night-tile{padding:6px 14px;background:linear-gradient(135deg,#1d4ed8,#6d28d9);color:white;border:none;border-radius:10px;font-weight:700;font-size:0.8rem;cursor:pointer;font-family:inherit;}

/* TIMER CONTROLS */
.timer-controls{padding:0.9rem;margin-top:0.6rem;background:rgba(15,23,42,0.7);border:1.5px solid #1e293b;border-radius:16px;}
.big-timer{font-family:'Zen Maru Gothic',sans-serif;font-size:2.8rem;font-weight:900;color:#fde68a;text-align:center;text-shadow:0 0 30px #f59e0b88;line-height:1;}
.big-timer-goal{font-size:1.2rem;color:#475569;}
.progress-pill-wrap{margin:0.7rem 0;}
.progress-pill-bg{position:relative;height:16px;background:#0f172a;border-radius:99px;border:1px solid #1e293b;overflow:visible;}
.progress-pill-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#f59e0b,#fde047);transition:width 1s linear;box-shadow:0 0 14px #f59e0b77;}
.progress-tooth{position:absolute;top:50%;transform:translate(-50%,-50%);font-size:1.2rem;transition:left 1s linear;filter:drop-shadow(0 0 5px #f59e0b);}
.ctrl-row{display:flex;gap:0.6rem;}
.btn-ctrl{flex:1;padding:0.7rem;border:none;border-radius:12px;font-weight:900;font-size:0.95rem;cursor:pointer;font-family:inherit;transition:all 0.15s;}
.btn-ctrl:active{transform:scale(0.95);}
.btn-go{background:linear-gradient(135deg,#7c3aed,#6d28d9);color:white;box-shadow:0 4px 14px #7c3aed55;}
.btn-stop{background:linear-gradient(135deg,#dc2626,#b91c1c);color:white;box-shadow:0 4px 14px #dc262655;}
.btn-clear{background:linear-gradient(135deg,#16a34a,#15803d);color:white;box-shadow:0 4px 14px #16a34a55;}

/* NIGHT RESULT */
.night-result-strip{padding:0.55rem 1rem;border-radius:0 0 14px 14px;font-size:0.82rem;font-weight:700;text-align:center;margin-top:-4px;}
.strip-full{background:rgba(5,46,22,0.6);color:#4ade80;border:1px solid #22c55e33;border-top:none;}
.strip-partial{background:rgba(67,20,7,0.6);color:#fb923c;border:1px solid #f9731633;border-top:none;}

/* ALL CLEAR */
.all-clear-tile{position:relative;margin-top:0.8rem;border-radius:20px;overflow:hidden;border:2px solid #f59e0b;}
.all-clear-glow{position:absolute;inset:0;background:linear-gradient(135deg,#451a0355,#713f1255);animation:acGlow 2s ease-in-out infinite;}
@keyframes acGlow{0%,100%{opacity:0.7;}50%{opacity:1;}}
.all-clear-content{position:relative;padding:1.2rem;text-align:center;}
.all-clear-trophy{font-size:2.8rem;filter:drop-shadow(0 0 15px #fbbf24);}
.all-clear-label{font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:1.05rem;color:#fde68a;margin-top:0.3rem;}
.all-clear-sub{font-size:0.8rem;color:#f59e0b;margin-top:0.2rem;}

/* PREVIEW SECTION */
.preview-section{padding:1.2rem 1rem 0;}
.preview-header{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:0.8rem;}
.preview-all-btn{font-size:0.8rem;color:#818cf8;font-weight:700;background:none;border:none;cursor:pointer;font-family:inherit;}
.preview-track{display:flex;gap:0.5rem;overflow-x:auto;padding-bottom:0.5rem;}
.preview-track::-webkit-scrollbar{display:none;}
.preview-item{flex-shrink:0;cursor:pointer;}
.preview-item:active{transform:scale(0.96);}
.preview-empty{color:#334155;font-size:0.85rem;padding:1.5rem 0;}
.progress-label{font-size:0.72rem;color:#475569;text-align:right;margin-top:0.6rem;margin-bottom:0.3rem;}
.overall-bar{height:4px;background:#1e293b;border-radius:99px;overflow:hidden;}
.overall-fill{height:100%;background:linear-gradient(90deg,#7c3aed,#f59e0b);border-radius:99px;transition:width 0.5s;}

/* BOTTOM NAV */
.bottom-nav{position:fixed;bottom:0;left:0;right:0;display:flex;justify-content:center;gap:0.5rem;padding:0.7rem 1rem calc(0.7rem + env(safe-area-inset-bottom));background:rgba(8,12,24,0.92);backdrop-filter:blur(16px);border-top:1px solid rgba(99,102,241,0.15);}
.nav-item{display:flex;flex-direction:column;align-items:center;gap:2px;padding:0.4rem 1.4rem;border:none;background:transparent;color:#64748b;cursor:pointer;font-family:inherit;border-radius:12px;transition:all 0.15s;}
.nav-item:active,.nav-item:hover{background:rgba(99,102,241,0.1);color:#a5b4fc;}
.nav-item-sm{padding:0.4rem 0.8rem;}
.nav-icon{font-size:1.2rem;}
.nav-label{font-size:0.6rem;font-weight:700;}

/* TOAST */
.toast{position:fixed;top:1rem;left:50%;transform:translateX(-50%);padding:0.6rem 1.4rem;border-radius:99px;font-weight:900;font-size:0.9rem;z-index:300;white-space:nowrap;pointer-events:none;animation:toastIn 0.3s ease,toastOut 0.4s 2.6s forwards;}
.toast-win{background:linear-gradient(135deg,#15803d,#16a34a);color:white;box-shadow:0 4px 20px #16a34a55;}
.toast-pack{background:linear-gradient(135deg,#6d28d9,#7c3aed);color:white;box-shadow:0 4px 20px #7c3aed55;}
.toast-info{background:linear-gradient(135deg,#0369a1,#0891b2);color:white;box-shadow:0 4px 20px #0891b255;}
@keyframes toastIn{from{opacity:0;transform:translateX(-50%) translateY(-12px);}to{opacity:1;transform:translateX(-50%) translateY(0);}}
@keyframes toastOut{to{opacity:0;transform:translateX(-50%) translateY(-8px);}}

/* ========== CARD ========== */
.card{border-radius:14px;overflow:hidden;border:2px solid var(--border);box-shadow:0 0 20px var(--glow),0 8px 24px rgba(0,0,0,0.5);cursor:pointer;transition:transform 0.2s,box-shadow 0.2s;position:relative;user-select:none;}
.card-full{width:160px;aspect-ratio:2.5/3.5;}
.card-mini{width:88px;aspect-ratio:2.5/3.5;flex-shrink:0;}
.card:active{transform:scale(0.97);}
.card-full:hover{transform:translateY(-4px) scale(1.02);box-shadow:0 0 32px var(--glow),0 16px 32px rgba(0,0,0,0.6);}

/* Rarity FX */
.fx-holo{position:absolute;inset:0;pointer-events:none;z-index:2;border-radius:12px;
  background:repeating-linear-gradient(110deg,transparent 0%,rgba(255,255,255,0.04) 8%,transparent 16%,rgba(180,100,255,0.06) 24%,transparent 32%,rgba(100,200,255,0.06) 40%,transparent 48%);
  animation:holoShift 5s linear infinite;}
@keyframes holoShift{0%{background-position:0% 0%;}100%{background-position:300% 300%;}}
.fx-rainbow{position:absolute;inset:0;pointer-events:none;z-index:3;border-radius:12px;
  background:linear-gradient(135deg,#ff008066,#ff8c0055,#40e0d055,#b44fff55,#ff008066);
  background-size:400% 400%;animation:rainbowAnim 3s ease infinite;mix-blend-mode:screen;}
@keyframes rainbowAnim{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}
.fx-shine{position:absolute;inset:0;pointer-events:none;z-index:4;border-radius:12px;
  background:linear-gradient(135deg,transparent 20%,rgba(255,255,255,0.18) 50%,transparent 80%);
  background-size:200% 200%;animation:shineMove 3s ease-in-out infinite;}
@keyframes shineMove{0%{background-position:200% 200%;}100%{background-position:-200% -200%;}}

/* Card frame structure */
.card-frame{position:absolute;inset:0;display:flex;flex-direction:column;padding:5px;}
.card-topbar{display:flex;justify-content:space-between;align-items:center;padding:2px 3px 3px;flex-shrink:0;}
.card-namebox{display:flex;align-items:center;gap:3px;min-width:0;}
.card-typename-icon{font-size:0.7rem;flex-shrink:0;}
.card-name-text{font-weight:900;font-size:0.68rem;color:white;text-shadow:0 1px 4px rgba(0,0,0,0.8);line-height:1.1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}
.card-mini .card-name-text{font-size:0.58rem;}
.card-hpbox{display:flex;align-items:baseline;gap:1px;flex-shrink:0;}
.card-hp-label{font-size:0.45rem;color:rgba(255,255,255,0.7);font-weight:700;}
.card-hp-val{font-size:0.75rem;font-weight:900;}
.card-mini .card-hp-val{font-size:0.65rem;}

.card-art-area{flex:1;border-radius:8px;overflow:hidden;position:relative;display:flex;align-items:center;justify-content:center;min-height:0;}
.card-art-inner{display:flex;align-items:center;justify-content:center;width:100%;height:100%;}
.card-emoji-bg{font-size:3.2rem;filter:drop-shadow(0 0 20px var(--c1));animation:floatAnim 3s ease-in-out infinite;}
.card-mini .card-emoji-bg{font-size:2rem;}
@keyframes floatAnim{0%,100%{transform:translateY(0);}50%{transform:translateY(-4px);}}
.card-type-strip{position:absolute;bottom:0;left:0;right:0;padding:2px 6px;text-align:center;}

.card-bottom{padding:3px 3px 1px;flex-shrink:0;}
.card-power-row{display:flex;align-items:center;gap:3px;margin-bottom:2px;}
.card-power-cost{width:14px;height:14px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.45rem;flex-shrink:0;}
.card-power-name{font-size:0.58rem;font-weight:900;color:white;flex:1;text-shadow:0 1px 3px rgba(0,0,0,0.7);}
.card-power-dmg{font-size:0.7rem;font-weight:900;}
.card-desc-text{font-size:0.48rem;color:rgba(255,255,255,0.75);line-height:1.3;}
.card-evo-row{font-size:0.45rem;color:#fde68a;font-weight:700;margin-top:1px;}
.card-footer{display:flex;justify-content:space-between;align-items:center;padding:1px 3px 0;flex-shrink:0;}
.card-mini-type{font-size:0.7rem;}
.card-rarity-dots{font-size:0.62rem;font-weight:900;letter-spacing:-1.5px;}
.card-rarity-label{font-size:0.45rem;font-weight:700;}

/* Face down */
.card-facedown{width:160px;aspect-ratio:2.5/3.5;}
.facedown-inner{position:absolute;inset:0;background:linear-gradient(135deg,#1e1b4b,#312e81);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.5rem;border-radius:12px;}
.facedown-pattern{position:absolute;inset:0;background:repeating-linear-gradient(45deg,rgba(99,102,241,0.08) 0px,rgba(99,102,241,0.08) 2px,transparent 2px,transparent 12px);border-radius:12px;}
.facedown-logo{font-size:3rem;position:relative;z-index:1;}
.card-mini .facedown-logo{font-size:2rem;}
.card-mini.card-facedown{width:88px;}

/* New animation */
.card-new{animation:cardPop 0.5s cubic-bezier(0.175,0.885,0.32,1.275);}
@keyframes cardPop{0%{transform:scale(0.5) rotate(-10deg);opacity:0;}100%{transform:scale(1) rotate(0);opacity:1;}}

/* ========== PACK SCENE ========== */
.pack-stage{min-height:100vh;background:radial-gradient(ellipse at center,#1e1b4b 0%,#080c18 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.5rem;padding:2rem;position:relative;overflow:hidden;}
.pack-bg-glow{position:absolute;inset:0;background:radial-gradient(ellipse 60% 40% at 50% 50%,#4c1d9544,transparent);pointer-events:none;}
.pack-title-text{font-family:'Zen Maru Gothic',sans-serif;font-size:1.3rem;font-weight:900;color:#fde68a;text-shadow:0 0 20px #f59e0b;}
.pack-wrapper{cursor:pointer;position:relative;}
.pack-card-visual{width:200px;aspect-ratio:2.5/3.5;border-radius:18px;background:linear-gradient(145deg,#2e1065,#4c1d95);border:3px solid #7c3aed;box-shadow:0 0 40px #7c3aed66,0 20px 40px rgba(0,0,0,0.6);position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.5rem;transition:transform 0.15s;}
.pack-card-visual:active{transform:scale(0.96);}
.pack-shine-fx{position:absolute;inset:0;background:linear-gradient(135deg,transparent 25%,rgba(255,255,255,0.15) 50%,transparent 75%);background-size:200% 200%;animation:shineMove 2s ease-in-out infinite;}
.pack-card-logo{font-size:4rem;filter:drop-shadow(0 0 20px #a78bfa);animation:packFloat 2s ease-in-out infinite;position:relative;z-index:1;}
@keyframes packFloat{0%,100%{transform:translateY(0) scale(1);}50%{transform:translateY(-8px) scale(1.05);}}
.pack-card-label{font-family:'Zen Maru Gothic',sans-serif;font-size:0.85rem;font-weight:900;color:#c4b5fd;position:relative;z-index:1;}
.pack-card-sub{font-size:0.7rem;color:#818cf8;position:relative;z-index:1;}
.pack-shaking{animation:packShake 0.08s ease-in-out infinite;}
@keyframes packShake{0%{transform:rotate(-5deg) scale(1.02);}50%{transform:rotate(5deg) scale(1.04);}100%{transform:rotate(-5deg) scale(1.02);}}
.pack-burst{animation:packBurst 0.5s ease forwards;}
@keyframes packBurst{0%{transform:scale(1);}50%{transform:scale(1.15);}100%{transform:scale(0) rotate(20deg);opacity:0;}}
.pack-particles{position:absolute;inset:0;pointer-events:none;}
.particle{position:absolute;top:50%;left:50%;width:6px;height:6px;border-radius:50%;background:#f59e0b;transform-origin:0 0;}
.pack-tap-hint{font-size:1rem;color:#818cf8;font-weight:700;animation:hintPulse 1.5s ease-in-out infinite;}
@keyframes hintPulse{0%,100%{opacity:0.5;transform:scale(0.95);}50%{opacity:1;transform:scale(1.05);}}

/* Reveal stage */
.reveal-stage{justify-content:flex-start;padding-top:3rem;}
.reveal-glow{background:radial-gradient(ellipse 80% 30% at 50% 20%,#7c3aed33,transparent);}
.reveal-header{font-family:'Zen Maru Gothic',sans-serif;font-size:1.4rem;font-weight:900;color:#fde68a;text-shadow:0 0 20px #f59e0b;margin-bottom:1rem;}
.reveal-row{display:flex;gap:0.8rem;justify-content:center;align-items:center;flex-wrap:wrap;}
.slot-hidden{opacity:1;}
.slot-revealed{animation:slotReveal 0.5s cubic-bezier(0.175,0.885,0.32,1.275);}
@keyframes slotReveal{from{transform:rotateY(90deg) scale(0.8);opacity:0;}to{transform:rotateY(0) scale(1);opacity:1;}}
.btn-collect{margin-top:1.5rem;padding:0.9rem 2.5rem;background:linear-gradient(135deg,#6d28d9,#7c3aed);color:white;border:none;border-radius:99px;font-weight:900;font-size:1rem;cursor:pointer;font-family:inherit;box-shadow:0 4px 24px #7c3aed66;display:flex;align-items:center;gap:0.5rem;transition:transform 0.15s;}
.btn-collect:active{transform:scale(0.96);}
.btn-arrow{font-size:1.2rem;}

/* ========== COLLECTION SCREEN ========== */
.screen{min-height:100vh;background:radial-gradient(ellipse 100% 40% at 50% 0%,#1e1b4b,#080c18 50%);padding-bottom:2rem;}
.col-header{display:flex;align-items:center;gap:0.8rem;padding:1rem;position:sticky;top:0;z-index:10;background:rgba(8,12,24,0.92);backdrop-filter:blur(16px);border-bottom:1px solid rgba(99,102,241,0.15);}
.back-btn{width:36px;height:36px;border-radius:10px;background:#1e293b;border:1.5px solid #334155;color:#94a3b8;font-size:1.3rem;cursor:pointer;font-family:inherit;display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.col-title{flex:1;font-family:'Zen Maru Gothic',sans-serif;font-weight:900;font-size:1.1rem;color:#f1f5f9;}
.col-count{font-size:0.9rem;font-weight:700;}
.col-progress-wrap{display:flex;align-items:center;gap:0.6rem;padding:0.4rem 1rem;}
.col-progress-bar{flex:1;height:6px;background:#1e293b;border-radius:99px;overflow:hidden;}
.col-progress-fill{height:100%;background:linear-gradient(90deg,#7c3aed,#f59e0b);border-radius:99px;transition:width 0.5s;}
.col-progress-pct{font-size:0.75rem;font-weight:900;color:#7c3aed;min-width:36px;text-align:right;}
.filter-row{display:flex;gap:0.4rem;padding:0.4rem 1rem 0.8rem;overflow-x:auto;}
.filter-row::-webkit-scrollbar{display:none;}
.filter-chip{padding:5px 12px;background:#1e293b;border:1.5px solid #334155;border-radius:99px;color:#64748b;font-size:0.8rem;font-weight:700;cursor:pointer;font-family:inherit;white-space:nowrap;flex-shrink:0;transition:all 0.15s;}
.chip-active{background:#1e1b4b;}
.detail-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:50;display:flex;align-items:center;justify-content:center;padding:2rem;backdrop-filter:blur(8px);}
.detail-modal{display:flex;flex-direction:column;align-items:center;gap:1rem;}
.btn-close{padding:0.6rem 2rem;background:#1e293b;border:1.5px solid #334155;border-radius:99px;color:#94a3b8;cursor:pointer;font-family:inherit;font-size:0.9rem;font-weight:700;}
.col-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:0.6rem;padding:0.2rem 0.8rem 1rem;}
.col-slot{display:flex;justify-content:center;border-radius:14px;transition:all 0.15s;}
.slot-owned{cursor:pointer;}
.slot-owned:active{transform:scale(0.95);}
.slot-missing{opacity:0.3;}
.slot-mystery{width:88px;aspect-ratio:2.5/3.5;border-radius:12px;background:#0f172a;border:2px dashed #1e293b;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.2rem;}
.mystery-mark{font-size:0.6rem;color:#334155;font-weight:900;letter-spacing:-1px;}
.mystery-q{font-size:1.6rem;color:#1e293b;font-weight:900;}

/* ========== NIGHT MODAL ========== */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.8);z-index:200;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(8px);}
.night-modal{background:linear-gradient(160deg,#0f172a,#1e1b4b);border:1.5px solid #4338ca;border-radius:24px 24px 0 0;padding:1.5rem 1.5rem calc(1.5rem + env(safe-area-inset-bottom));width:100%;max-width:480px;}
.night-modal-moon{font-size:2.5rem;text-align:center;margin-bottom:0.5rem;}
.night-modal-title{font-family:'Zen Maru Gothic',sans-serif;font-size:1.1rem;font-weight:900;color:#fde68a;text-align:center;margin-bottom:0.2rem;}
.night-modal-sub{font-size:0.8rem;color:#64748b;text-align:center;margin-bottom:1.2rem;}
.night-btn{display:flex;align-items:center;gap:0.9rem;width:100%;padding:1rem 1.2rem;border:2px solid;border-radius:16px;cursor:pointer;font-family:inherit;margin-bottom:0.7rem;text-align:left;transition:transform 0.15s;}
.night-btn:active{transform:scale(0.97);}
.night-btn.full{background:linear-gradient(135deg,rgba(5,46,22,0.6),rgba(20,83,45,0.4));border-color:#22c55e;color:#4ade80;}
.night-btn.partial{background:linear-gradient(135deg,rgba(67,20,7,0.7),rgba(124,45,18,0.5));border-color:#f97316;color:#fdba74;}
.night-btn-icon{font-size:2.2rem;flex-shrink:0;}
.night-btn-label{font-weight:900;font-size:0.95rem;}
.night-btn-sub{font-size:0.72rem;opacity:0.8;margin-top:2px;}
.btn-cancel{width:100%;padding:0.7rem;background:transparent;border:1.5px solid #1e293b;border-radius:12px;color:#475569;cursor:pointer;font-family:inherit;font-size:0.85rem;font-weight:700;}

/* ========== LOG SCREEN ========== */
.log-card{display:flex;align-items:center;gap:0.8rem;padding:0.8rem 0.9rem;background:rgba(30,41,59,0.5);border:1px solid #1e293b;border-radius:14px;margin-bottom:0.5rem;}
.log-date-col{flex-shrink:0;text-align:center;min-width:40px;}
.log-date-mm{font-weight:900;font-size:0.9rem;color:#f1f5f9;}
.log-weekday{font-size:0.65rem;color:#475569;}
.log-badges-col{display:flex;flex-direction:column;gap:0.3rem;}
.log-badge{font-size:0.72rem;padding:3px 8px;border-radius:8px;font-weight:700;display:inline-block;}
.badge-ok{background:rgba(5,46,22,0.7);color:#4ade80;border:1px solid #22c55e44;}
.badge-ng{background:rgba(28,25,23,0.7);color:#57534e;border:1px solid #44403c44;}
.badge-partial{background:rgba(67,20,7,0.7);color:#fb923c;border:1px solid #f9731644;}
.empty-log{text-align:center;color:#334155;font-size:0.9rem;padding:3rem 1rem;line-height:2;}
`;
