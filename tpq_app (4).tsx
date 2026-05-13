import { useState } from "react";

const KELAS_OPTIONS = ["Santri Baru","Pra TK","Jilid 1","Jilid 2","Jilid 3","Jilid 4","Jilid 5","Jilid 6","Al-Qur'an","Ghorib & Tajwid","Tahfidz","Turjuman"];
const initialForm = {
  namaSantri:"",tempatLahir:"",tanggalLahir:"",nikSantri:"",
  namaAyah:"",nikAyah:"",tidakAdaAyah:false,
  namaIbu:"",nikIbu:"",tidakAdaIbu:false,
  noTelp:"",alamat:"",
  waliType:"ortu",waliNama:"",waliNik:"",waliTelp:"",waliAlamat:"",
  hobi:"",citaCita:"",kelas:""
};
const varkQ=[
  {q:"Anak belajar hal baru paling mudah lewat cara apa?",opts:[{l:"Melihat gambar, diagram, atau video",v:"V"},{l:"Mendengarkan penjelasan atau cerita",v:"A"},{l:"Membaca tulisan atau catatan",v:"R"},{l:"Langsung mencoba dan praktik",v:"K"}]},
  {q:"Saat bingung, anak paling sering...",opts:[{l:"Minta diperlihatkan contohnya",v:"V"},{l:"Minta dijelaskan lisan",v:"A"},{l:"Membaca petunjuk atau buku",v:"R"},{l:"Langsung dicoba dulu",v:"K"}]},
  {q:"Anak lebih suka kegiatan seperti apa?",opts:[{l:"Menggambar, mewarnai, menonton",v:"V"},{l:"Bernyanyi, bercerita, mendengarkan",v:"A"},{l:"Membaca atau menulis",v:"R"},{l:"Bermain, olahraga, bergerak",v:"K"}]},
  {q:"Cara paling cocok untuk menghapal?",opts:[{l:"Membuat gambar atau peta pikiran",v:"V"},{l:"Diucapkan berulang atau dilagukan",v:"A"},{l:"Ditulis berulang kali",v:"R"},{l:"Dipraktikkan langsung",v:"K"}]},
];
const miQ=[
  {q:"Anak paling senang kegiatan apa?",opts:[{l:"Berhitung, puzzle, teka-teki logika",v:"LM"},{l:"Membaca, menulis, bercerita",v:"LI"},{l:"Menggambar, melukis, mewarnai",v:"SP"},{l:"Bernyanyi, memainkan alat musik",v:"MU"}]},
  {q:"Anak paling unggul di bidang mana?",opts:[{l:"Matematika atau sains",v:"LM"},{l:"Bahasa dan sastra",v:"LI"},{l:"Seni rupa atau desain",v:"SP"},{l:"Musik atau seni pertunjukan",v:"MU"}]},
  {q:"Cara anak berinteraksi sehari-hari?",opts:[{l:"Suka bermain dan bekerja sama",v:"IE"},{l:"Lebih nyaman sendiri, banyak ide",v:"IA"},{l:"Aktif bergerak dan suka olahraga",v:"BK"},{l:"Senang berkebun atau di alam",v:"NA"}]},
  {q:"Kalau ada masalah, anak biasanya...",opts:[{l:"Berpikir logis, cari solusi sendiri",v:"LM"},{l:"Cerita ke orang lain, minta pendapat",v:"IE"},{l:"Merenung, cari jawaban dari dalam",v:"IA"},{l:"Bergerak atau lakukan sesuatu",v:"BK"}]},
];
const bfQ=[
  {q:"Anak saya termasuk anak yang...",opts:[{l:"Suka bergaul dan banyak bicara",v:"E"},{l:"Lebih pendiam dan nyaman sendiri",v:"I"}],dim:"EI"},
  {q:"Dalam kegiatan sehari-hari, anak saya...",opts:[{l:"Suka hal baru dan sering penasaran",v:"O"},{l:"Lebih nyaman dengan rutinitas",v:"C"}],dim:"OC"},
  {q:"Saat menghadapi tugas, anak saya...",opts:[{l:"Teratur, rapi, suka tuntas",v:"CO"},{l:"Santai dan kadang perlu diingatkan",v:"CI"}],dim:"CON"},
  {q:"Kalau ada teman sedih, anak saya...",opts:[{l:"Langsung menghampiri dan membantu",v:"A"},{l:"Kurang peka atau cenderung diam",v:"AN"}],dim:"AGR"},
  {q:"Kalau ada hal tidak sesuai, anak...",opts:[{l:"Mudah marah, cemas, atau kecewa",v:"N"},{l:"Tetap tenang dan tidak terpengaruh",v:"S"}],dim:"NEU"},
];
const tcQ=[
  {q:"Anak saya paling senang kalau...",opts:[{l:"Memimpin dan mengambil keputusan",v:"OR"},{l:"Semua orang rukun dan bahagia",v:"GR"},{l:"Bereksperimen dan mencoba hal baru",v:"BL"},{l:"Bermain bebas dan penuh semangat",v:"GO"}]},
  {q:"Dalam kelompok, anak biasanya...",opts:[{l:"Pemimpin yang memberi arahan",v:"OR"},{l:"Pendamai yang jaga hubungan",v:"GR"},{l:"Pemikir yang punya banyak ide",v:"BL"},{l:"Penggerak yang buat suasana seru",v:"GO"}]},
  {q:"Anak paling sulit kalau harus...",opts:[{l:"Ikuti aturan ketat tanpa alasan",v:"OR"},{l:"Bersaing atau kompetisi keras",v:"GR"},{l:"Mengerjakan hal pasti tanpa kreasi",v:"BL"},{l:"Diam dalam waktu lama",v:"GO"}]},
  {q:"Cara anak mengekspresikan perasaan?",opts:[{l:"Tegas dan langsung",v:"OR"},{l:"Hangat dan penuh perhatian",v:"GR"},{l:"Diam-diam, perlu dipancing",v:"BL"},{l:"Ekspresif dan dramatis",v:"GO"}]},
];
const psyModules=[{id:"vark",label:"Gaya Belajar",icon:"📖",questions:varkQ},{id:"mi",label:"Kecerdasan Majemuk",icon:"🧠",questions:miQ},{id:"bf",label:"Karakter Kepribadian",icon:"💡",questions:bfQ},{id:"tc",label:"Warna Kepribadian",icon:"🎨",questions:tcQ}];

function scoreVARK(ans){const c={V:0,A:0,R:0,K:0};ans.forEach(a=>{if(a)c[a]++;});const max=Math.max(...Object.values(c));const dom=Object.keys(c).filter(k=>c[k]===max);const labels={V:"Visual",A:"Auditory",R:"Read/Write",K:"Kinesthetic"};const desc={V:"Belajar paling efektif lewat gambar, diagram, warna, dan hal-hal yang bisa dilihat.",A:"Lebih mudah paham lewat penjelasan lisan, diskusi, dan mendengarkan.",R:"Cenderung belajar lewat tulisan, bacaan, dan catatan.",K:"Paling mudah menyerap ilmu lewat praktik langsung dan pengalaman nyata."};return dom.map(d=>({type:labels[d],desc:desc[d]}));}
function scoreMI(ans){const c={LM:0,LI:0,SP:0,MU:0,IE:0,IA:0,BK:0,NA:0};ans.forEach(a=>{if(a)c[a]++;});const max=Math.max(...Object.values(c));const dom=Object.keys(c).filter(k=>c[k]===max);const labels={LM:"Logika-Matematika",LI:"Bahasa",SP:"Visual-Spasial",MU:"Musikal",IE:"Interpersonal",IA:"Intrapersonal",BK:"Kinestetik",NA:"Naturalis"};const desc={LM:"Berbakat berpikir logis, berhitung, dan memecahkan masalah.",LI:"Pandai berbahasa, bercerita, membaca, dan menulis.",SP:"Peka terhadap bentuk, warna, ruang, dan gambar.",MU:"Memiliki kepekaan pada nada, ritme, dan musik.",IE:"Mudah bergaul, berempati, dan bekerja sama.",IA:"Memiliki kesadaran diri yang kuat dan kemampuan refleksi.",BK:"Berbakat dalam gerakan, olahraga, dan koordinasi tubuh.",NA:"Peka terhadap alam, hewan, dan lingkungan sekitarnya."};return dom.map(d=>({type:labels[d],desc:desc[d]}));}
function scoreBigFive(ans){const map=[{E:"Ekstrovert",I:"Introvert",eD:"Aktif, suka bergaul, dan penuh energi saat bersama orang lain.",iD:"Lebih nyaman dalam situasi tenang dan butuh waktu sendiri."},{O:"Terbuka pada hal baru",C:"Konsisten & rutinitas",eD:"Penuh rasa ingin tahu, kreatif, dan terbuka pada pengalaman baru.",iD:"Merasa aman dengan kebiasaan yang sudah ada."},{CO:"Teratur & disiplin",CI:"Fleksibel & santai",eD:"Teratur, bertanggung jawab, suka menyelesaikan tugas dengan tuntas.",iD:"Lebih santai dan perlu bimbingan ekstra dalam hal kedisiplinan."},{A:"Peduli & kooperatif",AN:"Mandiri & kurang ekspresif",eD:"Mudah berempati, suka membantu, dan bersikap baik pada orang lain.",iD:"Cenderung mandiri dan belum terbiasa mengekspresikan kepedulian."},{N:"Sensitif emosi",S:"Stabil & tenang",eD:"Mudah terpengaruh emosi; perlu dukungan ekstra saat tekanan.",iD:"Memiliki kestabilan emosi yang baik dan tidak mudah terganggu."}];return ans.map((a,i)=>{if(!a)return null;const m=map[i];const keys=Object.keys(m).filter(k=>k!=="eD"&&k!=="iD");const isFirst=a===keys[0];return{type:isFirst?m[keys[0]]:m[keys[1]],desc:isFirst?m.eD:m.iD};}).filter(Boolean);}
function scoreTC(ans){const c={OR:0,GR:0,BL:0,GO:0};ans.forEach(a=>{if(a)c[a]++;});const max=Math.max(...Object.values(c));const dom=Object.keys(c).filter(k=>c[k]===max);const labels={OR:"🟠 Oranye – Pemimpin",GR:"🟢 Hijau – Pengasuh",BL:"🔵 Biru – Pemikir",GO:"🟡 Kuning – Petualang"};const desc={OR:"Berjiwa pemimpin, tegas, suka tantangan, dan berorientasi pada hasil.",GR:"Hangat, penyayang, mengutamakan hubungan yang harmonis dan kebersamaan.",BL:"Analitis, kreatif dalam berpikir, penuh ide, dan suka merenung.",GO:"Bersemangat, ekspresif, spontan, dan senang bergerak serta berpetualang."};return dom.map(d=>({type:labels[d],desc:desc[d]}));}

const C = {
  primary: "#1D9E75",
  primaryDark: "#0F6E56",
  primaryLight: "#E1F5EE",
  amber: "#BA7517",
  amberLight: "#FAEEDA",
  purple: "#534AB7",
  purpleLight: "#EEEDFE",
  coral: "#D85A30",
  coralLight: "#FAECE7",
};

const IslamicPattern = () => (
  <svg width="100%" height="80" viewBox="0 0 380 80" preserveAspectRatio="xMidYMid slice" style={{position:"absolute",top:0,left:0,opacity:0.12}}>
    <defs>
      <pattern id="ip" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <polygon points="20,2 38,11 38,29 20,38 2,29 2,11" fill="none" stroke="white" strokeWidth="1"/>
        <polygon points="20,8 32,14 32,26 20,32 8,26 8,14" fill="none" stroke="white" strokeWidth="0.5"/>
        <circle cx="20" cy="20" r="3" fill="white"/>
      </pattern>
    </defs>
    <rect width="380" height="80" fill="url(#ip)"/>
  </svg>
);

const StarDivider = ({label}) => (
  <div style={{display:"flex",alignItems:"center",gap:10,margin:"20px 0 14px"}}>
    <div style={{flex:1,height:"0.5px",background:"var(--color-border-tertiary)"}}/>
    <span style={{fontSize:11,fontWeight:500,color:C.primary,letterSpacing:"0.8px",textTransform:"uppercase",display:"flex",alignItems:"center",gap:6}}>
      <svg width="10" height="10" viewBox="0 0 10 10"><polygon points="5,0 6.2,3.8 10,3.8 7,6.2 8.1,10 5,7.6 1.9,10 3,6.2 0,3.8 3.8,3.8" fill={C.amber}/></svg>
      {label}
      <svg width="10" height="10" viewBox="0 0 10 10"><polygon points="5,0 6.2,3.8 10,3.8 7,6.2 8.1,10 5,7.6 1.9,10 3,6.2 0,3.8 3.8,3.8" fill={C.amber}/></svg>
    </span>
    <div style={{flex:1,height:"0.5px",background:"var(--color-border-tertiary)"}}/>
  </div>
);

const Badge = ({text,color,bg}) => (
  <span style={{display:"inline-block",padding:"3px 10px",borderRadius:20,fontSize:12,fontWeight:500,background:bg,color:color}}>{text}</span>
);

export default function App() {
  const [page,setPage]=useState("home");
  const [form,setForm]=useState(initialForm);
  const [errors,setErrors]=useState({});
  const [psyStep,setPsyStep]=useState(0);
  const [psyAnswers,setPsyAnswers]=useState({vark:[null,null,null,null],mi:[null,null,null,null],bf:[null,null,null,null],tc:[null,null,null,null]});
  const [psyResult,setPsyResult]=useState(null);
  const [db,setDb]=useState([]);
  const [selectedId,setSelectedId]=useState(null);
  const [dbSearch,setDbSearch]=useState("");
  const [aiLoading,setAiLoading]=useState(false);
  const [aiNarrative,setAiNarrative]=useState("");
  const [resetConfirm,setResetConfirm]=useState(false);
  const [formSection,setFormSection]=useState(0);

  const curModule=psyModules[psyStep];

  function upd(k,v){setForm(f=>({...f,[k]:v}));setErrors(e=>({...e,[k]:undefined}));}

  function validate(){
    const e={};
    if(!form.namaSantri.trim())e.namaSantri="Wajib diisi";
    if(!form.tempatLahir.trim())e.tempatLahir="Wajib diisi";
    if(!form.tanggalLahir)e.tanggalLahir="Wajib diisi";
    if(!form.nikSantri.trim())e.nikSantri="Wajib diisi";
    if(!form.tidakAdaAyah&&!form.namaAyah.trim())e.namaAyah="Wajib diisi";
    if(!form.tidakAdaAyah&&!form.nikAyah.trim())e.nikAyah="Wajib diisi";
    if(!form.tidakAdaIbu&&!form.namaIbu.trim())e.namaIbu="Wajib diisi";
    if(!form.tidakAdaIbu&&!form.nikIbu.trim())e.nikIbu="Wajib diisi";
    if(!form.noTelp.trim())e.noTelp="Wajib diisi";
    if(!form.alamat.trim())e.alamat="Wajib diisi";
    if(form.waliType==="baru"){
      if(!form.waliNama.trim())e.waliNama="Wajib diisi";
      if(!form.waliNik.trim())e.waliNik="Wajib diisi";
      if(!form.waliTelp.trim())e.waliTelp="Wajib diisi";
      if(!form.waliAlamat.trim())e.waliAlamat="Wajib diisi";
    }
    if(!form.kelas)e.kelas="Pilih kelas";
    setErrors(e);return Object.keys(e).length===0;
  }

  function finishPsy(){
    const r={vark:scoreVARK(psyAnswers.vark),mi:scoreMI(psyAnswers.mi),bf:scoreBigFive(psyAnswers.bf),tc:scoreTC(psyAnswers.tc)};
    setPsyResult(r);
    setDb(prev=>[...prev,{id:Date.now(),form:{...form},result:r,tanggalDaftar:new Date().toLocaleDateString("id-ID")}]);
    generateNarrative(form,r);
    setPage("result");
  }

  async function generateNarrative(f,r){
    setAiLoading(true);setAiNarrative("");
    try{
      const prompt=`Kamu adalah konselor anak yang ramah dan hangat. Buatkan narasi singkat (3 paragraf) tentang profil anak bernama "${f.namaSantri}" berdasarkan hasil psikotes:
Gaya Belajar: ${r.vark.map(x=>x.type).join(", ")}
Kecerdasan: ${r.mi.map(x=>x.type).join(", ")}
Kepribadian: ${r.bf.map(x=>x.type).join(", ")}
Warna Kepribadian: ${r.tc.map(x=>x.type).join(", ")}
Hobi: ${f.hobi||"-"}, Cita-cita: ${f.citaCita||"-"}, Kelas: ${f.kelas}
Gunakan bahasa hangat dan mudah dipahami orang tua. Berikan saran praktis belajar di TPQ. Jangan gunakan istilah teknis psikologi.`;
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})});
      const data=await res.json();
      setAiNarrative(data.content?.map(i=>i.text||"").join("\n")||"Gagal memuat analisis.");
    }catch{setAiNarrative("Gagal memuat analisis.");}
    setAiLoading(false);
  }

  function resetAll(){setForm(initialForm);setErrors({});setPsyStep(0);setPsyAnswers({vark:[null,null,null,null],mi:[null,null,null,null],bf:[null,null,null,null],tc:[null,null,null,null]});setPsyResult(null);setAiNarrative("");setFormSection(0);setPage("home");}

  const inp=(label,key,type="text",ph="",req=true)=>(
    <div style={{marginBottom:14}}>
      <label style={{display:"block",fontSize:12,color:"var(--color-text-secondary)",marginBottom:4,fontWeight:500}}>{label}{req&&<span style={{color:C.coral}}> *</span>}</label>
      <input type={type} value={form[key]} onChange={e=>upd(key,e.target.value)} placeholder={ph}
        style={{width:"100%",boxSizing:"border-box",border:`1px solid ${errors[key]?C.coral:"var(--color-border-secondary)"}`,borderRadius:10,padding:"10px 12px",fontSize:14,background:"var(--color-background-primary)",color:"var(--color-text-primary)",outline:"none"}}/>
      {errors[key]&&<p style={{fontSize:11,color:C.coral,margin:"4px 0 0"}}>{errors[key]}</p>}
    </div>
  );

  const sel=(label,key,opts,req=true)=>(
    <div style={{marginBottom:14}}>
      <label style={{display:"block",fontSize:12,color:"var(--color-text-secondary)",marginBottom:4,fontWeight:500}}>{label}{req&&<span style={{color:C.coral}}> *</span>}</label>
      <select value={form[key]} onChange={e=>upd(key,e.target.value)}
        style={{width:"100%",border:`1px solid ${errors[key]?C.coral:"var(--color-border-secondary)"}`,borderRadius:10,padding:"10px 12px",fontSize:14,background:"var(--color-background-primary)",color:form[key]?"var(--color-text-primary)":"var(--color-text-secondary)"}}>
        <option value="">-- Pilih Kelas --</option>
        {opts.map(o=><option key={o} value={o}>{o}</option>)}
      </select>
      {errors[key]&&<p style={{fontSize:11,color:C.coral,margin:"4px 0 0"}}>{errors[key]}</p>}
    </div>
  );

  const psyAllDone=psyModules[psyStep]&&psyAnswers[curModule.id].every(x=>x!==null);

  // ===== HOME =====
  if(page==="home") return (
    <div style={{minHeight:600,background:"var(--color-background-tertiary)"}}>
      <div style={{position:"relative",background:`linear-gradient(135deg, ${C.primaryDark} 0%, ${C.primary} 100%)`,padding:"40px 24px 60px",overflow:"hidden",textAlign:"center"}}>
        <IslamicPattern/>
        <div style={{position:"relative",zIndex:1}}>
          <div style={{fontSize:48,marginBottom:8}}>🕌</div>
          <h1 style={{color:"white",fontSize:22,fontWeight:500,margin:"0 0 6px",letterSpacing:"-0.3px"}}>Pendaftaran Santri TPQ</h1>
          <p style={{color:"rgba(255,255,255,0.8)",fontSize:14,margin:0,lineHeight:1.6}}>Formulir pendaftaran & psikotes profil anak</p>
          <div style={{marginTop:12,display:"inline-block",background:"rgba(255,255,255,0.15)",borderRadius:20,padding:"4px 14px",fontSize:12,color:"rgba(255,255,255,0.9)"}}>
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </div>
        </div>
      </div>

      <div style={{padding:"0 16px",marginTop:-24,position:"relative",zIndex:2}}>
        <div style={{background:"var(--color-background-primary)",borderRadius:16,padding:"20px",border:"0.5px solid var(--color-border-tertiary)",boxShadow:"0 4px 20px rgba(0,0,0,0.06)",marginBottom:12}}>
          <button onClick={()=>setPage("form")}
            style={{width:"100%",padding:"14px",fontSize:15,borderRadius:12,background:`linear-gradient(135deg, ${C.primary}, ${C.primaryDark})`,color:"white",border:"none",cursor:"pointer",fontWeight:500,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            <span style={{fontSize:18}}>✏️</span> Daftar Santri Baru / Daftar Ulang
          </button>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
            {[
              {icon:"📖",label:"Psikotes\nGaya Belajar",color:C.purpleLight,tc:C.purple},
              {icon:"🧠",label:"Kecerdasan\nMajemuk",color:C.primaryLight,tc:C.primaryDark},
              {icon:"💡",label:"Karakter\nKepribadian",color:C.coralLight,tc:C.coral},
              {icon:"🎨",label:"Warna\nKepribadian",color:C.amberLight,tc:C.amber},
            ].map((f,i)=>(
              <div key={i} style={{background:f.color,borderRadius:10,padding:"12px",textAlign:"center"}}>
                <div style={{fontSize:20,marginBottom:4}}>{f.icon}</div>
                <p style={{fontSize:11,fontWeight:500,color:f.tc,margin:0,lineHeight:1.4,whiteSpace:"pre-line"}}>{f.label}</p>
              </div>
            ))}
          </div>
        </div>

        <button onClick={()=>setPage("dashboard")}
          style={{width:"100%",padding:"14px",fontSize:14,borderRadius:12,background:"var(--color-background-primary)",color:"var(--color-text-primary)",border:`1px solid var(--color-border-secondary)`,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:16}}>
          <span style={{fontSize:16}}>📊</span> Dashboard Data Santri
          <span style={{marginLeft:"auto",background:C.primaryLight,color:C.primaryDark,borderRadius:20,padding:"2px 10px",fontSize:12,fontWeight:500}}>{db.length} santri</span>
        </button>
      </div>
    </div>
  );

  // ===== FORM =====
  const formSections=[
    {title:"Data Pribadi Santri",icon:"🧒"},
    {title:"Data Orang Tua & Wali",icon:"👨‍👩‍👦"},
    {title:"Kontak & Alamat",icon:"📍"},
    {title:"Tentang Santri",icon:"🌟"},
  ];

  if(page==="form") return (
    <div style={{background:"var(--color-background-tertiary)",minHeight:600}}>
      <div style={{position:"relative",background:`linear-gradient(135deg, ${C.primaryDark}, ${C.primary})`,padding:"20px 16px 30px",overflow:"hidden"}}>
        <IslamicPattern/>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:12}}>
          <button onClick={()=>setPage("home")} style={{background:"rgba(255,255,255,0.2)",border:"none",cursor:"pointer",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:16}}>←</button>
          <div>
            <h2 style={{color:"white",fontSize:17,fontWeight:500,margin:0}}>Data Pendaftaran</h2>
            <p style={{color:"rgba(255,255,255,0.75)",fontSize:12,margin:0}}>Lengkapi semua data dengan benar</p>
          </div>
        </div>
      </div>

      <div style={{padding:"12px 16px 0",display:"flex",gap:6,overflowX:"auto",scrollbarWidth:"none"}}>
        {formSections.map((s,i)=>(
          <button key={i} onClick={()=>setFormSection(i)}
            style={{padding:"6px 12px",borderRadius:20,fontSize:12,fontWeight:500,border:"none",cursor:"pointer",whiteSpace:"nowrap",background:formSection===i?C.primary:"var(--color-background-primary)",color:formSection===i?"white":"var(--color-text-secondary)"}}>
            {s.icon} {s.title}
          </button>
        ))}
      </div>

      <div style={{padding:"16px"}}>
        <div style={{background:"var(--color-background-primary)",borderRadius:16,padding:"20px",border:"0.5px solid var(--color-border-tertiary)"}}>

          {formSection===0&&<>
            {inp("Nama Santri","namaSantri","text","Nama lengkap santri")}
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {inp("Tempat Lahir","tempatLahir","text","Kota")}
              {inp("Tanggal Lahir","tanggalLahir","date")}
            </div>
            {inp("NIK Santri","nikSantri","text","16 digit NIK")}
            {sel("Kelas TPQ","kelas",KELAS_OPTIONS)}
          </>}

          {formSection===1&&<>
            <StarDivider label="Data Ayah"/>
            <label style={{display:"flex",alignItems:"center",gap:8,fontSize:13,marginBottom:12,cursor:"pointer",color:"var(--color-text-secondary)"}}>
              <input type="checkbox" checked={form.tidakAdaAyah} onChange={e=>{upd("tidakAdaAyah",e.target.checked);if(e.target.checked){upd("namaAyah","");upd("nikAyah","");}}} style={{accentColor:C.primary}}/>
              Tidak ada ayah / data tidak tersedia
            </label>
            {!form.tidakAdaAyah&&<>{inp("Nama Ayah","namaAyah")}{inp("NIK Ayah","nikAyah","text","16 digit NIK")}</>}

            <StarDivider label="Data Ibu"/>
            <label style={{display:"flex",alignItems:"center",gap:8,fontSize:13,marginBottom:12,cursor:"pointer",color:"var(--color-text-secondary)"}}>
              <input type="checkbox" checked={form.tidakAdaIbu} onChange={e=>{upd("tidakAdaIbu",e.target.checked);if(e.target.checked){upd("namaIbu","");upd("nikIbu","");}}} style={{accentColor:C.primary}}/>
              Tidak ada ibu / data tidak tersedia
            </label>
            {!form.tidakAdaIbu&&<>{inp("Nama Ibu","namaIbu")}{inp("NIK Ibu","nikIbu","text","16 digit NIK")}</>}

            <StarDivider label="Wali Santri"/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
              {[{v:"ortu",l:"Orang Tua"},{v:"baru",l:"Wali Lain"}].map(opt=>(
                <label key={opt.v} style={{display:"flex",alignItems:"center",justifyContent:"center",gap:6,fontSize:13,cursor:"pointer",padding:"10px",borderRadius:10,border:`1.5px solid ${form.waliType===opt.v?C.primary:"var(--color-border-tertiary)"}`,background:form.waliType===opt.v?C.primaryLight:"var(--color-background-primary)",color:form.waliType===opt.v?C.primaryDark:"var(--color-text-secondary)",fontWeight:form.waliType===opt.v?500:400}}>
                  <input type="radio" name="waliType" value={opt.v} checked={form.waliType===opt.v} onChange={e=>upd("waliType",e.target.value)} style={{display:"none"}}/>
                  {opt.l}
                </label>
              ))}
            </div>
            {form.waliType==="baru"&&<>
              {inp("Nama Wali","waliNama")}{inp("NIK Wali","waliNik","text","16 digit NIK")}
              {inp("No. Telepon Wali","waliTelp","tel")}
              <div style={{marginBottom:14}}>
                <label style={{display:"block",fontSize:12,color:"var(--color-text-secondary)",marginBottom:4,fontWeight:500}}>Alamat Wali <span style={{color:C.coral}}>*</span></label>
                <textarea value={form.waliAlamat} onChange={e=>upd("waliAlamat",e.target.value)} rows={2}
                  style={{width:"100%",boxSizing:"border-box",border:`1px solid ${errors.waliAlamat?C.coral:"var(--color-border-secondary)"}`,borderRadius:10,padding:"10px 12px",fontSize:14,background:"var(--color-background-primary)",color:"var(--color-text-primary)",resize:"vertical"}}/>
              </div>
            </>}
          </>}

          {formSection===2&&<>
            {inp("Nomor Telepon","noTelp","tel","081234567890")}
            <div style={{marginBottom:14}}>
              <label style={{display:"block",fontSize:12,color:"var(--color-text-secondary)",marginBottom:4,fontWeight:500}}>Alamat Tinggal <span style={{color:C.coral}}>*</span></label>
              <textarea value={form.alamat} onChange={e=>upd("alamat",e.target.value)} rows={3} placeholder="Alamat lengkap"
                style={{width:"100%",boxSizing:"border-box",border:`1px solid ${errors.alamat?C.coral:"var(--color-border-secondary)"}`,borderRadius:10,padding:"10px 12px",fontSize:14,background:"var(--color-background-primary)",color:"var(--color-text-primary)",resize:"vertical"}}/>
              {errors.alamat&&<p style={{fontSize:11,color:C.coral,margin:"4px 0 0"}}>{errors.alamat}</p>}
            </div>
          </>}

          {formSection===3&&<>
            {inp("Hobi Santri","hobi","text","Contoh: membaca, menggambar...",false)}
            {inp("Cita-cita Santri","citaCita","text","Contoh: dokter, ustadz...",false)}
            <div style={{background:C.primaryLight,borderRadius:10,padding:"12px 14px",marginTop:8}}>
              <p style={{fontSize:12,color:C.primaryDark,margin:0,lineHeight:1.6}}>💡 Setelah data lengkap, Anda akan mengisi psikotes singkat untuk mengenali potensi dan gaya belajar anak.</p>
            </div>
          </>}
        </div>

        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:12}}>
          {formSection>0&&<button onClick={()=>setFormSection(s=>s-1)}
            style={{padding:"13px",fontSize:14,borderRadius:12,background:"var(--color-background-primary)",color:"var(--color-text-primary)",border:"1px solid var(--color-border-secondary)",cursor:"pointer"}}>
            ← Sebelumnya
          </button>}
          {formSection<3
            ?<button onClick={()=>setFormSection(s=>s+1)} style={{padding:"13px",fontSize:14,borderRadius:12,background:C.primary,color:"white",border:"none",cursor:"pointer",fontWeight:500,gridColumn:formSection===0?"1/-1":"auto"}}>
              Selanjutnya →
            </button>
            :<button onClick={()=>{if(validate()){setPsyStep(0);setPage("psy");}}}
              style={{padding:"13px",fontSize:14,borderRadius:12,background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,color:"white",border:"none",cursor:"pointer",fontWeight:500}}>
              Lanjut Psikotes →
            </button>
          }
        </div>
      </div>
    </div>
  );

  // ===== PSY =====
  if(page==="psy"){
    const allDone=psyAnswers[curModule.id].every(x=>x!==null);
    const modColors=[{bg:C.purpleLight,tc:C.purple,border:"#AFA9EC"},{bg:C.primaryLight,tc:C.primaryDark,border:"#5DCAA5"},{bg:C.coralLight,tc:C.coral,border:"#F0997B"},{bg:C.amberLight,tc:C.amber,border:"#EF9F27"}];
    const mc=modColors[psyStep];
    return (
      <div style={{background:"var(--color-background-tertiary)",minHeight:600}}>
        <div style={{background:`linear-gradient(135deg, ${C.primaryDark}, ${C.primary})`,padding:"20px 16px 24px",position:"relative",overflow:"hidden"}}>
          <IslamicPattern/>
          <div style={{position:"relative",zIndex:1}}>
            <div style={{display:"flex",gap:6,marginBottom:12}}>
              {psyModules.map((_,i)=>(
                <div key={i} style={{flex:1,height:4,borderRadius:4,background:i<psyStep?"rgba(255,255,255,0.9)":i===psyStep?"rgba(255,255,255,0.6)":"rgba(255,255,255,0.2)"}}/>
              ))}
            </div>
            <p style={{color:"rgba(255,255,255,0.7)",fontSize:12,margin:"0 0 2px"}}>Bagian {psyStep+1} dari {psyModules.length}</p>
            <h2 style={{color:"white",fontSize:18,fontWeight:500,margin:0,display:"flex",alignItems:"center",gap:8}}>
              <span>{curModule.icon}</span>{curModule.label}
            </h2>
          </div>
        </div>

        <div style={{padding:"16px"}}>
          {curModule.questions.map((q,qi)=>{
            const ans=psyAnswers[curModule.id][qi];
            const prevAnswered=qi===0||psyAnswers[curModule.id][qi-1]!==null;
            return (
              <div key={qi} style={{marginBottom:16,opacity:!prevAnswered?0.35:1,pointerEvents:!prevAnswered?"none":"auto",transition:"opacity 0.3s"}}>
                <div style={{background:mc.bg,borderRadius:12,padding:"12px 14px",marginBottom:10,border:`0.5px solid ${mc.border}`}}>
                  <p style={{fontWeight:500,fontSize:13,margin:0,color:mc.tc,lineHeight:1.5}}>
                    <span style={{opacity:0.6,marginRight:4}}>{qi+1}.</span>{q.q}
                  </p>
                </div>
                <div style={{display:"grid",gap:8}}>
                  {q.opts.map(opt=>(
                    <label key={opt.v} style={{display:"flex",alignItems:"flex-start",gap:10,padding:"11px 14px",borderRadius:10,border:`1.5px solid ${ans===opt.v?mc.border:"var(--color-border-tertiary)"}`,background:ans===opt.v?mc.bg:"var(--color-background-primary)",cursor:"pointer",fontSize:13,transition:"all 0.2s"}}>
                      <input type="radio" name={`${curModule.id}_${qi}`} checked={ans===opt.v}
                        onChange={()=>{const arr=[...psyAnswers[curModule.id]];arr[qi]=opt.v;setPsyAnswers(p=>({...p,[curModule.id]:arr}));}}
                        style={{marginTop:2,accentColor:mc.tc}}/>
                      <span style={{color:ans===opt.v?mc.tc:"var(--color-text-primary)",fontWeight:ans===opt.v?500:400,lineHeight:1.4}}>{opt.l}</span>
                    </label>
                  ))}
                </div>
              </div>
            );
          })}

          {allDone&&(
            <button onClick={()=>{if(psyStep<psyModules.length-1)setPsyStep(s=>s+1);else finishPsy();}}
              style={{width:"100%",padding:"14px",fontSize:15,borderRadius:12,background:`linear-gradient(135deg,${C.primary},${C.primaryDark})`,color:"white",border:"none",cursor:"pointer",fontWeight:500,marginTop:8}}>
              {psyStep<psyModules.length-1?`Lanjut: ${psyModules[psyStep+1].label} →`:"Selesai & Lihat Hasil ✓"}
            </button>
          )}
        </div>
      </div>
    );
  }

  // ===== RESULT =====
  if(page==="result"){
    const modules=[{id:"vark",label:"Gaya Belajar",icon:"📖",results:psyResult?.vark||[]},{id:"mi",label:"Kecerdasan Dominan",icon:"🧠",results:psyResult?.mi||[]},{id:"bf",label:"Karakter Kepribadian",icon:"💡",results:psyResult?.bf||[]},{id:"tc",label:"Warna Kepribadian",icon:"🎨",results:psyResult?.tc||[]}];
    const modBg={vark:C.purpleLight,mi:C.primaryLight,bf:C.coralLight,tc:C.amberLight};
    const modTc={vark:C.purple,mi:C.primaryDark,bf:C.coral,tc:C.amber};
    return (
      <div style={{background:"var(--color-background-tertiary)",minHeight:600}}>
        <div style={{background:`linear-gradient(135deg,${C.primaryDark},${C.primary})`,padding:"30px 16px 40px",position:"relative",overflow:"hidden",textAlign:"center"}}>
          <IslamicPattern/>
          <div style={{position:"relative",zIndex:1}}>
            <div style={{width:60,height:60,borderRadius:"50%",background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",fontSize:28}}>✅</div>
            <h2 style={{color:"white",fontSize:20,fontWeight:500,margin:"0 0 4px"}}>Pendaftaran Berhasil!</h2>
            <p style={{color:"rgba(255,255,255,0.8)",fontSize:14,margin:0}}>Profil psikologis {form.namaSantri}</p>
          </div>
        </div>

        <div style={{padding:"0 16px",marginTop:-20,position:"relative",zIndex:2}}>
          {modules.map(m=>(
            <div key={m.id} style={{background:"var(--color-background-primary)",borderRadius:14,padding:"16px",marginBottom:10,border:"0.5px solid var(--color-border-tertiary)"}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                <span style={{fontSize:16}}>{m.icon}</span>
                <p style={{fontSize:12,color:"var(--color-text-secondary)",margin:0,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.5px"}}>{m.label}</p>
              </div>
              {m.results.map((r,i)=>(
                <div key={i} style={{marginBottom:i<m.results.length-1?10:0}}>
                  <span style={{display:"inline-block",padding:"3px 12px",borderRadius:20,fontSize:12,fontWeight:500,marginBottom:5,background:modBg[m.id],color:modTc[m.id]}}>{r.type}</span>
                  <p style={{fontSize:13,color:"var(--color-text-secondary)",margin:0,lineHeight:1.6}}>{r.desc}</p>
                </div>
              ))}
            </div>
          ))}

          <div style={{background:C.amberLight,borderRadius:14,padding:"16px",marginBottom:10,border:`0.5px solid #EF9F27`}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <span style={{fontSize:16}}>🤖</span>
              <p style={{fontSize:12,color:C.amber,margin:0,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.5px"}}>Analisis & Saran untuk Orang Tua</p>
            </div>
            {aiLoading?(
              <div style={{display:"flex",alignItems:"center",gap:8,color:C.amber,fontSize:13}}>
                <span style={{display:"inline-block",width:14,height:14,border:`2px solid ${C.amberLight}`,borderTopColor:C.amber,borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>
                Sedang menyusun analisis...
              </div>
            ):(
              <p style={{fontSize:13,color:"var(--color-text-primary)",margin:0,lineHeight:1.7,whiteSpace:"pre-wrap"}}>{aiNarrative}</p>
            )}
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
            <button onClick={resetAll} style={{padding:"12px",fontSize:13,borderRadius:12,background:"var(--color-background-primary)",color:"var(--color-text-primary)",border:"1px solid var(--color-border-secondary)",cursor:"pointer"}}>
              Daftar Santri Baru
            </button>
            <button onClick={()=>setPage("dashboard")} style={{padding:"12px",fontSize:13,borderRadius:12,background:C.primary,color:"white",border:"none",cursor:"pointer",fontWeight:500}}>
              Lihat Dashboard
            </button>
          </div>
        </div>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  // ===== DASHBOARD =====
  if(page==="dashboard"){
    const kelasCounts={};
    db.forEach(s=>{kelasCounts[s.form.kelas]=(kelasCounts[s.form.kelas]||0)+1;});
    const filtered=db.filter(s=>s.form.namaSantri.toLowerCase().includes(dbSearch.toLowerCase())||s.form.kelas.toLowerCase().includes(dbSearch.toLowerCase()));
    const modBg={vark:C.purpleLight,mi:C.primaryLight,bf:C.coralLight,tc:C.amberLight};
    const modTc={vark:C.purple,mi:C.primaryDark,bf:C.coral,tc:C.amber};

    return (
      <div style={{background:"var(--color-background-tertiary)",minHeight:600}}>
        {resetConfirm&&(
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:"16px"}}>
            <div style={{background:"var(--color-background-primary)",borderRadius:16,padding:"24px",maxWidth:320,width:"100%"}}>
              <div style={{textAlign:"center",marginBottom:16}}>
                <div style={{fontSize:36,marginBottom:8}}>⚠️</div>
                <h3 style={{fontSize:16,fontWeight:500,margin:"0 0 8px"}}>Hapus Semua Data?</h3>
                <p style={{fontSize:13,color:"var(--color-text-secondary)",margin:0,lineHeight:1.6}}>
                  Ini akan menghapus data <strong>{db.length} santri</strong> dari dashboard. Tindakan tidak dapat dibatalkan.
                </p>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                <button onClick={()=>setResetConfirm(false)} style={{padding:"11px",fontSize:14,borderRadius:10,background:"var(--color-background-secondary)",border:"0.5px solid var(--color-border-secondary)",cursor:"pointer"}}>Batal</button>
                <button onClick={()=>{setDb([]);setSelectedId(null);setDbSearch("");setResetConfirm(false);}} style={{padding:"11px",fontSize:14,borderRadius:10,background:C.coral,color:"white",border:"none",cursor:"pointer",fontWeight:500}}>Hapus</button>
              </div>
            </div>
          </div>
        )}

        <div style={{background:`linear-gradient(135deg,${C.primaryDark},${C.primary})`,padding:"20px 16px 24px",position:"relative",overflow:"hidden"}}>
          <IslamicPattern/>
          <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div>
              <h2 style={{color:"white",fontSize:17,fontWeight:500,margin:"0 0 2px"}}>Dashboard Santri</h2>
              <p style={{color:"rgba(255,255,255,0.75)",fontSize:12,margin:0}}>{db.length} santri terdaftar</p>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>setResetConfirm(true)} disabled={db.length===0}
                style={{background:"rgba(255,255,255,0.15)",border:"0.5px solid rgba(255,255,255,0.3)",borderRadius:8,cursor:db.length===0?"not-allowed":"pointer",color:"white",fontSize:12,padding:"6px 10px",opacity:db.length===0?0.4:1}}>
                🗑 Reset
              </button>
              <button onClick={()=>setPage("home")}
                style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:8,cursor:"pointer",color:"white",fontSize:12,padding:"6px 10px",fontWeight:500}}>
                + Daftar
              </button>
            </div>
          </div>
        </div>

        <div style={{padding:"12px 16px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10,marginBottom:14}}>
            {[
              {l:"Total Santri",v:db.length,bg:C.primaryLight,tc:C.primaryDark,icon:"👥"},
              {l:"Kelas Terbanyak",v:Object.entries(kelasCounts).sort((a,b)=>b[1]-a[1])[0]?.[0]||"-",bg:C.amberLight,tc:C.amber,icon:"🏫"},
            ].map((c,i)=>(
              <div key={i} style={{padding:"14px",borderRadius:12,background:c.bg}}>
                <p style={{fontSize:11,color:c.tc,margin:"0 0 4px",opacity:0.75}}>{c.icon} {c.l}</p>
                <p style={{fontSize:22,fontWeight:500,color:c.tc,margin:0}}>{c.v}</p>
              </div>
            ))}
          </div>

          <input value={dbSearch} onChange={e=>setDbSearch(e.target.value)} placeholder="🔍 Cari nama santri atau kelas..."
            style={{width:"100%",boxSizing:"border-box",marginBottom:12,border:"1px solid var(--color-border-secondary)",borderRadius:10,padding:"10px 14px",fontSize:14,background:"var(--color-background-primary)",color:"var(--color-text-primary)"}}/>

          {filtered.length===0?(
            <div style={{textAlign:"center",padding:"40px 16px",color:"var(--color-text-secondary)",fontSize:14}}>
              {db.length===0?"Belum ada data santri terdaftar.":"Tidak ditemukan hasil pencarian."}
            </div>
          ):(
            <div style={{display:"grid",gap:10}}>
              {filtered.map(s=>{
                const isOpen=selectedId===s.id;
                return (
                  <div key={s.id} onClick={()=>setSelectedId(isOpen?null:s.id)}
                    style={{background:"var(--color-background-primary)",borderRadius:14,border:`1.5px solid ${isOpen?C.primary:"var(--color-border-tertiary)"}`,overflow:"hidden",cursor:"pointer",transition:"border-color 0.2s"}}>
                    <div style={{padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
                      <div style={{width:40,height:40,borderRadius:"50%",background:C.primaryLight,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,fontWeight:500,color:C.primaryDark,flexShrink:0}}>
                        {s.form.namaSantri.charAt(0).toUpperCase()}
                      </div>
                      <div style={{flex:1,minWidth:0}}>
                        <p style={{margin:0,fontWeight:500,fontSize:14,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.form.namaSantri}</p>
                        <p style={{margin:0,fontSize:12,color:"var(--color-text-secondary)"}}>{s.form.kelas} · {s.tanggalDaftar}</p>
                      </div>
                      <span style={{color:"var(--color-text-secondary)",fontSize:12}}>{isOpen?"▲":"▼"}</span>
                    </div>

                    {isOpen&&(
                      <div style={{padding:"0 16px 16px",borderTop:"0.5px solid var(--color-border-tertiary)"}}>
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:12,marginBottom:12}}>
                          {[
                            {l:"Tempat, Tgl Lahir",v:`${s.form.tempatLahir}, ${s.form.tanggalLahir}`},
                            {l:"NIK",v:s.form.nikSantri},
                            {l:"Ayah",v:s.form.tidakAdaAyah?"(tidak ada)":s.form.namaAyah},
                            {l:"Ibu",v:s.form.tidakAdaIbu?"(tidak ada)":s.form.namaIbu},
                            {l:"No. Telp",v:s.form.noTelp},
                            {l:"Hobi",v:s.form.hobi||"-"},
                          ].map((f,i)=>(
                            <div key={i}>
                              <p style={{fontSize:11,color:"var(--color-text-secondary)",margin:"0 0 2px"}}>{f.l}</p>
                              <p style={{fontSize:12,margin:0,fontWeight:500,wordBreak:"break-all"}}>{f.v}</p>
                            </div>
                          ))}
                        </div>
                        <p style={{fontSize:11,color:"var(--color-text-secondary)",margin:"0 0 8px",fontWeight:500}}>HASIL PSIKOTES</p>
                        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                          {[
                            ...(s.result.vark||[]).map(r=>({...r,mid:"vark"})),
                            ...(s.result.mi||[]).map(r=>({...r,mid:"mi"})),
                            ...(s.result.tc||[]).map(r=>({...r,mid:"tc"})),
                          ].map((r,i)=>(
                            <span key={i} style={{padding:"3px 10px",borderRadius:20,fontSize:11,background:modBg[r.mid],color:modTc[r.mid],fontWeight:500}}>{r.type}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }
  return null;
}
