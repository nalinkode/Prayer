import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { BookOpen, Heart, Moon, Search, Sun, Volume2, VolumeX, ChevronUp, Sparkles } from "lucide-react";
import "./styles.css";

const prayers = [
  {
    id: "ganpati",
    title: "गणपती स्तोत्र",
    subtitle: "संकष्टनाशनं गणेशस्तोत्रम्",
    deity: "श्री गणेश",
    emoji: "🪔",
    accent: "saffron",
    sections: [
      `॥ श्री गणेशाय नमः ॥\n\nनारद उवाच -`,
      `प्रणम्यं शिरसा देव गौरीपुत्रं विनायकम ।\nभक्तावासं स्मरैनित्यंमायु:कामार्थसिद्धये ॥ १॥`,
      `प्रथमं वक्रतुंडंच एकदंतं द्वितीयकम ।\nतृतीयं कृष्णं पिङा्क्षं गजवक्त्रं चतुर्थकम ॥ २॥`,
      `लम्बोदरं पंचमं च षष्ठं विकटमेव च ।\nसप्तमं विघ्नराजेन्द्रं धूम्रवर्ण तथाष्टकम् ॥ ३॥`,
      `नवमं भालचन्द्रं च दशमं तु विनायकम ।\nएकादशं गणपतिं द्वादशं तु गजाननम ॥ ४॥`,
      `द्वादशैतानि नामानि त्रिसंध्य य: पठेन्नर: ।\nन च विघ्नभयं तस्य सर्वासिद्धिकरं प्रभो ॥ ५॥`,
      `विद्यार्थी लभते विद्यां धनार्थी लभते धनम् ।\nपुत्रार्थी लभते पुत्रान् मोक्षार्थी लभते गतिम् ॥ ६॥`,
      `जपेद्वगणपतिस्तोत्रं षड्भिर्मासै: फलं लभेत् ।\nसंवत्सरेण सिद्धिं च लभते नात्र संशय: ॥ ७॥`,
      `अष्टभ्यो ब्राह्मणेभ्यश्च लिखित्वां य: समर्पयेत ।\nतस्य विद्या भवेत्सर्वा गणेशस्य प्रसादत: ॥ ८॥`,
      `॥ इति श्रीनारदपुराणे संकष्टनाशनं गणेशस्तोत्रं सम्पूर्णम् ॥`
    ]
  },
  {
    id: "hanuman",
    title: "हनुमान चालीसा",
    subtitle: "श्री हनुमान चालीसा",
    deity: "श्री हनुमान",
    emoji: "🚩",
    accent: "red",
    sections: [
      `ॐ\n\n॥ श्री हनुमान चालीसा ॥`,
      `॥ दोहा ॥\n\nश्री गुरु चरण सरोज रज, निज मनु मुकुरु सुधारि।\nवरनऊँ रघुवर विमल जसु, जो दायकु फल चारि॥\n\nबुद्धिहीन तनु जानिके, सुमिरो पवन कुमार।\nबल बुद्धि विद्या देहु मोहिं, हरहु कलेश विकार॥`,
      `॥ चौपाई ॥\n\nजय हनुमान ज्ञान गुन सागर। जय कपीस तिहुँ लोक उजागर॥\nराम दूत अतुलित बल धामा। अंजनिपुत्र पवन सुत नामा॥\n\nमहावीर बिक्रम बजरंगी। कुमति निवार सुमिति के संगी॥\nकंचन वरन विराज सुवेसा। कानन कुंडल कुंचित केसा॥ ४॥`,
      `हाथ बज्र औ ध्वजा विराजै। काँधे मूँज जनेऊ साजै॥\nशंकर सुवन केसरीनंदन। तेज प्रताप महा जग बंदन॥\n\nविद्यावान गुनी अति चातुर। राम काज करिबे को आतुर॥\nप्रभु चरित्र सुनिबे को रसिया। राम लखन सीता मन बसिया॥ ८॥`,
      `सूक्ष्म रूप धरि सियहि दिखावा। बिकट रूप धरि लंक जरावा॥\nभीम रूप धरि असुर सँहारे। रामचन्द्र के काज सँवारे॥\n\nलाय सजीवन लखन जियाये। श्री रघुबीर हरषि उर लाये॥\nरघुपति कीन्ही बहुत बड़ाई। तुम मम प्रिय भरत सम भाई॥ १२॥`,
      `सहस बदन तुम्हरो जस गावैं। अस कहि श्रीपति कंठ लगावैं॥\nसनकादिक ब्रह्मादि मुनीसा। नारद सारद सहित अहीसा॥\n\nजम कुबेर दिगपाल जहाँ ते। कबि कोबिद कहि सके कहाँ ते॥\nतुम उपकार सुग्रीवहिं कीन्हा। राम मिलाय राज पद दीन्हा॥ १६॥`,
      `तुम्हरो मंत्र विभीषण माना। लंकेश्वर भये सब जग जाना॥\nजुग सहस्त्र जोजन पर भानू। लील्यो ताहि मधुर फल जानू॥\n\nप्रभु मुद्रिका मेलि मुख माहीं। जलधि लाँघि गये अचरज नाहीं॥\nदुर्गम काज जगत के जेते। सुगम अनुग्रह तुम्हरे तेते॥ २०॥`,
      `राम दुआरे तुम रखवारे। होत न आज्ञा बिनु पैसारे॥\nसब सुख लहैं तुम्हारी सरना। तुम रच्छक काहू को डर ना॥\n\nआपन तेज सम्हारो आपै। तीनों लोक हाँक तें काँपै॥\nभूत पिसाच निकट नहिं आवै। महावीर जब नाम सुनावैं॥ २४॥`,
      `नासै रोग हरै सब पीरा। जपत निरंतर हनुमत बीरा॥\nसंकट तें हनुमान छुड़ावै। मन क्रम वचन ध्यान जो लावै॥\n\nसब पर राम तपस्वीं राजा। तिन के काज सकल तुम साजा॥\nऔर मनोरथ जो कोई लावै। सोइ अमित जीवन फल पावै॥ २८॥`,
      `चारों जुग परताप तुम्हारा। है परसिद्ध जगत उजियारा॥\nसाधु संत के तुम रखबारे। असुर निकंदन राम दुलारे॥\n\nअष्ट सिद्धि नौ निधि के दाता। अस बर दीन जानकी माता॥\nराम रसायन तुम्हरे पासा। सदा रहो रघुपति के दासा॥ ३२॥`,
      `तुम्हरे भजन राम को पावै। जनम जनम के दुख बिसरावै॥\nअंत काल रघुबर पुर जाई। जहाँ जन्म हरि भक्त कहाई॥\n\nऔर देवता चित्त न धरई। हनुमत सेइ सर्ब सुख करई॥\nसंकट कटै मिटै सब पीरा। जो सुमिरैं हनुमत बलबीरा॥ ३६॥`,
      `जै जै जै हनुमान गोसाईं। कृपा करहु गुरू देव की नाईं॥\nजो सत बार पाठ कर कोई। छूटहि बन्दि महासुख होई॥\n\nजो यह पढै हनुमान चलीसा। होय सिद्धि साखी गौरीसा॥\nतुलसीदास सदा हरि चेरा। कीजै नाथ हृदय महँ डेरा॥ ४०॥`,
      `॥ दोहा ॥\n\nपवनतनय संकट हरन, मंगल मूरति रुप।\nराम लखन सीता सहित, हृदय बसहु सुर भूप॥`,
      `सियावर रामचंद्र की जय। पवन सुत हनुमान की जय। उमापति महादेव की जय॥\n\nश्री राम जय राम जय जय राम। श्री राम जय राम जय जय राम॥`
    ]
  },
  {
    id: "maruti",
    title: "मारुती स्तोत्र",
    subtitle: "संकटनिरसनं मारुतिस्तोत्रम्",
    deity: "श्री मारुती",
    emoji: "🔱",
    accent: "crimson",
    sections: [
      `भीमरूपी महारुद्रा, वज्रहनुमान मारुती ।\nवनारी अंजनीसूता रामदूता प्रभंजना ॥ १॥`,
      `महाबळी प्राणदाता, सकळां उठवी बळें ।\nसौख्यकारी दुःखहारी, दुत वैष्णव गायका ॥ २॥`,
      `दीनानाथा हरीरूपा, सुंदरा जगदांतरा ।\nपाताळदेवताहंता, भव्यसिंदूरलेपना ॥ ३॥`,
      `लोकनाथा जगन्नाथा, प्राणनाथा पुरातना ।\nपुण्यवंता पुण्यशीला, पावना परितोषका ॥ ४॥`,
      `ध्वजांगे उचली बाहो, आवेशें लोटला पुढें ।\nकाळाग्नी काळरुद्राग्नी, देखतां कांपती भयें ॥ ५॥`,
      `ब्रह्मांडे माईलें नेणों, आवळे दंतपंगती ।\nनेत्राग्नीं चालिल्या ज्वाळा, भ्रुकुटी ताठिल्या बळें ॥ ६॥`,
      `पुच्छ ते मुरडिले माथा, किरीटी कुंडले बरीं ।\nसुवर्ण कटी कांसोटी, घंटा किंकिणी नागरा ॥ ७॥`,
      `ठकारे पर्वता ऐसा, नेटका सडपातळू ।\nचपळांग पाहतां मोठे, महाविद्युल्लतेपरी ॥ ८॥`,
      `कोटिच्या कोटि उड्डाणें, झेपावे उत्तरेकडे ।\nमंद्राद्रीसारिखा द्रोणू, क्रोधें उत्पाटिला बळें ॥ ९॥`,
      `आणिला मागुतीं नेला, आला गेला मनोगती ।\nमनासी टाकिलें मागें, गतीसी तुळणा नसे ॥ १०॥`,
      `अणुपासोनि ब्रह्मांडाएवढा होत जातसे ।\nतयासी तुळणा कोठे, मेरू मंदार धाकुटे ॥ ११॥`,
      `ब्रह्मांडाभोवतें वेढें, वज्रपुच्छें करू शकें ।\nतयासी तुळणा कैची, ब्रह्मांडी पाहता नसे ॥ १२॥`,
      `आरक्त देखिलें डोळा, ग्रासिलें सूर्यमंडळा ।\nवाढतां वाढतां वाढें, भेदिलें शून्यमंडळा ॥ १३॥`,
      `धनधान्य पशूवृद्धि, पुत्रपौत्र समग्रही ।\nपावती रूपविद्यादी, स्तोत्रपाठें करूनियां ॥ १४॥`,
      `भूतप्रेतसमंधादी, रोगव्याधी समस्तही ।\nनासती तूटती चिंता, आनंदे भीमदर्शनें ॥ १५॥`,
      `हे धरा पंधरा श्लोकी, लाभली शोभली बरी ।\nदृढदेहो निसंदेहो, संख्या चन्द्रकळागुणें ॥ १६॥`,
      `रामदासी अग्रगण्यू, कपिकुळासि मंडणू ।\nरामरूपी अंतरात्मा, दर्शनें दोष नासती ॥ १७॥`,
      `॥ इति श्रीरामदासकृतं संकटनिरसनं मारुतिस्तोत्रं संपूर्णम् ॥`
    ]
  }
];

function App() {
  const [active, setActive] = useState("ganpati");
  const [dark, setDark] = useState(false);
  const [fontScale, setFontScale] = useState(1);
  const [search, setSearch] = useState("");
  const [fav, setFav] = useState(() => JSON.parse(localStorage.getItem("prayer-fav") || "[]"));
  const [chanting, setChanting] = useState(false);

  const prayer = prayers.find(p => p.id === active);
  const filteredSections = useMemo(() => {
    if (!search.trim()) return prayer.sections;
    return prayer.sections.filter(s => s.toLowerCase().includes(search.toLowerCase()));
  }, [prayer, search]);

  const toggleFav = () => {
    const next = fav.includes(active) ? fav.filter(x => x !== active) : [...fav, active];
    setFav(next);
    localStorage.setItem("prayer-fav", JSON.stringify(next));
  };

  const speak = () => {
    if (!("speechSynthesis" in window)) return;
    if (chanting) {
      speechSynthesis.cancel();
      setChanting(false);
      return;
    }
    const text = prayer.sections.join("\n");
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "hi-IN";
    utter.rate = 0.72;
    utter.pitch = 0.9;
    utter.onend = () => setChanting(false);
    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
    setChanting(true);
  };

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <div className="stars" />
      <div className="petals petals-a">✦</div>
      <div className="petals petals-b">✧</div>

      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">ॐ</div>
          <div>
            <div className="brand-title">प्रार्थना मंदिर</div>
            <div className="brand-sub">A peaceful space for daily prayers</div>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow" />
          <div className="diya">🪔</div>
          <div className="om">ॐ</div>
          <h1>मन शांत करा.<br/><span>ईश्वराचे स्मरण करा.</span></h1>
          <p>Pause. Breathe. Pray. Let every verse become a moment of peace.</p>
          <div className="hero-line"><span></span><Sparkles size={15}/><span></span></div>
        </section>

        <section className="prayer-picker">
          {prayers.map(p => (
            <button key={p.id} className={`prayer-tab ${active === p.id ? "active" : ""}`} onClick={() => {setActive(p.id); setSearch("");}}>
              <span className="tab-icon">{p.emoji}</span>
              <span><b>{p.title}</b><small>{p.deity}</small></span>
            </button>
          ))}
        </section>

        <section className="toolbar">
        
          <div className="controls">
            <button className="control-btn" onClick={() => setFontScale(Math.max(.88, fontScale-.06))}>A−</button>
            <span>{Math.round(fontScale*100)}%</span>
            <button className="control-btn" onClick={() => setFontScale(Math.min(1.25, fontScale+.06))}>A+</button>
            <button className={`control-btn chant ${chanting ? "on" : ""}`} onClick={speak}>
              {chanting ? <VolumeX size={17}/> : <Volume2 size={17}/>} {chanting ? "Stop" : "Listen"}
            </button>
          </div>
        </section>

        <article className={`prayer-card ${prayer.accent}`}>
          <div className="card-header">
            <div>
              <span className="eyebrow">{prayer.deity}</span>
              <h2>{prayer.title}</h2>
              <p>{prayer.subtitle}</p>
            </div>
            <div className="card-symbol">{prayer.emoji}</div>
          </div>

          <div className="divider"><span>✦</span></div>

          <div className="verses" style={{fontSize: `${fontScale}rem`}}>
            {filteredSections.map((section, i) => (
              <div className={`verse ${i === 0 || i === filteredSections.length - 1 ? "special" : ""}`} key={i}>
                {section.split("\n").map((line, j) => <div key={j} className={line.length < 35 && !line.includes("।") ? "heading-line" : ""}>{line}</div>)}
              </div>
            ))}
            {filteredSections.length === 0 && <div className="empty">या शोधासाठी काही सापडले नाही.</div>}
          </div>

          <div className="card-footer">
            <span>॥ श्री राम ॥</span>
            <span>श्रद्धा • शांती • समर्पण</span>
            <span>॥ ॐ ॥</span>
          </div>
        </article>
      </main>

     

      <button className="back-top" onClick={() => window.scrollTo({top:0, behavior:"smooth"})} aria-label="Back to top">
        <ChevronUp size={19}/>
      </button>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
