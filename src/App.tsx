import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Cat,
  Shield,
  Cpu,
  Layers,
  FileText,
  Heart,
  Upload,
  Trash2,
  Copy,
  Check,
  RotateCcw,
  Volume2,
  VolumeX,
  ShieldCheck,
  Info,
  ChevronRight,
  User,
  Star,
  Paintbrush
} from "lucide-react";
import { STYLES, COLORS, BACKGROUNDS } from "./constants";
import { AppState } from "./types";
import {
  playClickSound,
  playSuccessSound,
  playSparkleSound,
  playResetSound
} from "./utils/audio";

export default function App() {
  // App state
  const [state, setState] = useState<AppState>({
    selectedStyle: STYLES[0].id,
    selectedColor: COLORS[0].id,
    selectedBackground: BACKGROUNDS[0].id,
    customDetails: "",
    generatedPrompt: null,
  });

  // Sound settings
  const [soundEnabled, setSoundEnabled] = useState(true);

  // UI state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStepText, setGenerationStepText] = useState("");
  const [copied, setCopied] = useState(false);

  // Trigger helper for sounds
  const triggerSound = (soundType: "click" | "success" | "sparkle" | "reset") => {
    if (!soundEnabled) return;
    if (soundType === "click") playClickSound();
    if (soundType === "success") playSuccessSound();
    if (soundType === "sparkle") playSparkleSound();
    if (soundType === "reset") playResetSound();
  };

  // Generate the beautifully formatted Japanese prompt
  const generatePrompt = () => {
    triggerSound("click");
    setIsGenerating(true);
    
    // Playful loading texts to build excitement for everyone
    const steps = [
      "🎨 カラーパレットをブレンドしています...",
      "✨ スタイルエフェクトを生成しています...",
      "📐 デザイン構成を調整しています...",
      "🚀 プロンプト完成まであと少し！",
    ];

    let currentStepIndex = 0;
    setGenerationStepText(steps[0]);

    const interval = setInterval(() => {
      currentStepIndex++;
      if (currentStepIndex < steps.length) {
        setGenerationStepText(steps[currentStepIndex]);
      }
    }, 400);

    setTimeout(() => {
      clearInterval(interval);
      
      const styleObj = STYLES.find((s) => s.id === state.selectedStyle) || STYLES[0];
      const colorObj = COLORS.find((c) => c.id === state.selectedColor) || COLORS[0];
      const bgObj = BACKGROUNDS.find((b) => b.id === state.selectedBackground) || BACKGROUNDS[0];

      const extraDetailsText = state.customDetails.trim() 
        ? `\n追加のアイデア・特徴：\n- ${state.customDetails.trim()}`
        : "";

      const promptText = `添付した手描きイラストがある場合は、その全体的なシルエット、特徴的なパーツ、ポーズ、そして描かれているユニークな表情や雰囲気をそのまま最大限に尊重してデザインに反映させてください（添付がない場合は、以下の設定に基づいて新規にオリジナルキャラクターを作成してください）。

選択したスタイル：
${styleObj.name} (${styleObj.description})

色の雰囲気：
${colorObj.name} (${colorObj.description})

背景：
${bgObj.name} (${bgObj.description})${extraDetailsText}

ルール：
- イラストが添付されている場合は、そこに描かれている形、アイデア、表情、ポーズ、および元絵が持つ独自の雰囲気を最大限に尊重し、その魅力を引き出してください（可愛い絵ならとことん可愛く、クールでカッコいい絵ならシャープでスタイリッシュに表現してください）。
- 選択されたスタイル、カラー雰囲気、背景設定に完璧にマッチした、完成度の高い洗練された2Dイラストとして仕上げてください。
- キャラクターを中央にバランスよく大きく表示してください。
- 文字、数字、余分なロゴ、透かし（ウォーターマーク）は絶対に入れないでください。
- 既存の特定のブランド、アニメ、ゲーム、映画のキャラクターをそのまま模倣せず、完全にオリジナルなキャラクターとして作成してください。

出力：
添付された手描きイラストまたは指示に込められた個性やテイスト（可愛い、カッコいい、レトロ、SF、ダーク、コミカルなど）をそのまま最高クオリティに引き上げた、美しく完成された2Dキャラクター画像を1枚作成してください。`;

      setState((prev) => ({ ...prev, generatedPrompt: promptText }));
      setIsGenerating(false);
      triggerSound("success");
      
      // Auto scroll to results
      setTimeout(() => {
        const element = document.getElementById("result-section");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }, 1600);
  };

  // Copy to clipboard
  const handleCopy = () => {
    if (!state.generatedPrompt) return;
    navigator.clipboard.writeText(state.generatedPrompt);
    setCopied(true);
    triggerSound("sparkle");
    setTimeout(() => setCopied(false), 2000);
  };

  // Start over / Reset
  const handleReset = () => {
    setState({
      selectedStyle: STYLES[0].id,
      selectedColor: COLORS[0].id,
      selectedBackground: BACKGROUNDS[0].id,
      customDetails: "",
      generatedPrompt: null,
    });
    triggerSound("reset");
  };

  // Icon mapping helper
  const renderStyleIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-pink-500" };
    if (iconName === "Heart") return <Heart {...props} />;
    if (iconName === "Cat") return <Cat {...props} />;
    if (iconName === "ShieldAlert") return <Shield {...props} />;
    if (iconName === "Cpu") return <Cpu {...props} />;
    if (iconName === "Sparkles") return <Sparkles {...props} />;
    if (iconName === "Layers") return <Layers {...props} />;
    if (iconName === "FileText") return <FileText {...props} />;
    return <Sparkles {...props} />;
  };

  return (
    <div className="min-h-screen bg-amber-50/40 text-slate-800 font-sans pb-20 selection:bg-pink-200 selection:text-pink-900">
      {/* Sparkly Top Bar */}
      <div className="bg-gradient-to-r from-pink-400 via-amber-300 to-sky-400 h-3 w-full" />

      {/* Decorative Floating Bubbles for kid aesthetic */}
      <div className="absolute top-12 left-10 w-12 h-12 bg-pink-100 rounded-full blur-xl opacity-60 pointer-events-none animate-float" />
      <div className="absolute top-40 right-16 w-16 h-16 bg-sky-100 rounded-full blur-xl opacity-60 pointer-events-none animate-pulse" />

      {/* Header Container */}
      <header className="max-w-5xl mx-auto px-4 pt-8 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-sm border border-amber-100">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center text-3xl shadow-inner border border-amber-200 animate-float">
              🎨
            </div>
            <div>
              <h1 id="app-title" className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
                おえかきキャラクター
                <span className="bg-gradient-to-r from-pink-500 to-amber-500 bg-clip-text text-transparent font-extrabold">
                  プロンプトメーカー
                </span>
              </h1>
              <p className="text-xs md:text-sm text-slate-500 font-medium mt-1">
                手描きのイラストを、AI用の魅力的な2D画像生成プロンプトに変換するツール
              </p>
            </div>
          </div>

          {/* Sound Controls and Badge */}
          <div className="flex items-center gap-3">
            <button
              id="sound-toggle-btn"
              onClick={() => {
                setSoundEnabled(!soundEnabled);
                if (!soundEnabled) {
                  // Play a small sound to show it's enabled
                  setTimeout(() => playClickSound(), 50);
                }
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-all shadow-sm cursor-pointer active:scale-95 ${
                soundEnabled
                  ? "bg-amber-100 text-amber-700 hover:bg-amber-200 border border-amber-300"
                  : "bg-slate-100 text-slate-400 hover:bg-slate-200 border border-slate-200"
              }`}
              title={soundEnabled ? "音をオフにする" : "音をオンにする"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 animate-bounce" /> : <VolumeX className="w-4 h-4" />}
              <span>{soundEnabled ? "サウンド：ON" : "サウンド：OFF"}</span>
            </button>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200">
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
              iPad・スマホ・PC 対応
            </span>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="max-w-5xl mx-auto px-4 mt-4 space-y-6">
        
        {/* Intro Banner and Security/Safety Board */}
        <section id="intro-card" className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-amber-100 relative overflow-hidden">
          {/* Subtle background graphics */}
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none select-none">
            <Paintbrush className="w-64 h-64 text-pink-500 transform translate-x-12 translate-y-12 rotate-12" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-4">
              <div className="inline-block bg-pink-50 text-pink-600 text-xs font-bold px-3 py-1 rounded-full border border-pink-100">
                おえかきを新しい表現に！
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-snug">
                手描きのイラストを、AIで素敵に描き直すためのプロンプトを作ろう！
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                お好みのスタイル、カラー、背景を選ぶだけで、最適な日本語の指示文（プロンプト）が自動作成されます。作成されたプロンプトをコピーして、
                <strong className="text-sky-600">Gemini</strong> や <strong className="text-indigo-600">Nano Banana</strong> に元の手描きイラストと一緒に貼り付けることで、素晴らしいクオリティの2Dキャラクター画像を作成できます。
              </p>
            </div>
          </div>
        </section>

        {/* WORKBENCH: Full width style selector form */}
        <div className="max-w-4xl mx-auto mt-8">
          <section id="customization-workbench" className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-amber-100 space-y-8">
            
            {/* STEP 1: Style Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-7 h-7 rounded-full bg-pink-500 text-white font-bold text-sm flex items-center justify-center font-mono">1</span>
                <h3 className="text-lg font-bold text-slate-800">スタイル（デザイン系統）をえらぶ</h3>
              </div>

              {/* Grid of Styles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {STYLES.map((style) => {
                  const isSelected = state.selectedStyle === style.id;
                  return (
                    <button
                      id={`style-btn-${style.id}`}
                      key={style.id}
                      type="button"
                      onClick={() => {
                        setState((prev) => ({ ...prev, selectedStyle: style.id }));
                        triggerSound("click");
                      }}
                      className={`text-left p-4 min-h-[72px] rounded-2xl border-2 transition-all flex items-center gap-3 relative cursor-pointer group select-none active:scale-97 ${
                        isSelected
                          ? "border-pink-400 bg-pink-50/40 ring-2 ring-pink-400/20 shadow-xs font-bold"
                          : "border-slate-100 hover:border-amber-200 hover:bg-amber-50/20"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
                        {style.emoji}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                          {style.name}
                          {isSelected && (
                            <span className="text-pink-500 animate-pulse">⭐</span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 leading-normal line-clamp-1">
                          {style.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: Colors and Backgrounds */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-7 h-7 rounded-full bg-pink-500 text-white font-bold text-sm flex items-center justify-center font-mono">2</span>
                <h3 className="text-lg font-bold text-slate-800">カラー（色の雰囲気）と 背景（はいけい）</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Color Select */}
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-700 flex items-center gap-1.5">
                    🎨 色の雰囲気
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {COLORS.map((color) => {
                      const isSelected = state.selectedColor === color.id;
                      return (
                        <button
                          id={`color-btn-${color.id}`}
                          key={color.id}
                          type="button"
                          onClick={() => {
                            setState((prev) => ({ ...prev, selectedColor: color.id }));
                            triggerSound("click");
                          }}
                          className={`text-left p-3 rounded-xl border-2 text-xs transition-all flex items-center gap-2.5 cursor-pointer select-none active:scale-97 ${
                            isSelected
                              ? "border-amber-400 bg-amber-50"
                              : "border-slate-100 hover:border-amber-200 hover:bg-slate-50"
                          }`}
                        >
                          <span className={`w-4 h-4 rounded-full border border-slate-400/20 shrink-0 ${color.bgColor}`} />
                          <span className="font-bold text-slate-800">{color.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Background Select */}
                <div className="space-y-3">
                  <label className="block text-sm font-bold text-slate-700 flex items-center gap-1.5">
                    🖼️ キャラクターの背景
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {BACKGROUNDS.map((bg) => {
                      const isSelected = state.selectedBackground === bg.id;
                      return (
                        <button
                          id={`bg-btn-${bg.id}`}
                          key={bg.id}
                          type="button"
                          onClick={() => {
                            setState((prev) => ({ ...prev, selectedBackground: bg.id }));
                            triggerSound("click");
                          }}
                          className={`text-left p-3 rounded-xl border-2 text-xs transition-all flex items-center gap-2.5 cursor-pointer select-none active:scale-97 ${
                            isSelected
                              ? "border-sky-400 bg-sky-50"
                              : "border-slate-100 hover:border-sky-200 hover:bg-slate-50"
                          }`}
                        >
                          <span className={`w-4 h-4 rounded-xs border border-slate-400/20 shrink-0 bg-gradient-to-r ${bg.bgColor}`} />
                          <span className="font-bold text-slate-800">{bg.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>

            {/* STEP 3: Custom Details */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-7 h-7 rounded-full bg-pink-500 text-white font-bold text-sm flex items-center justify-center font-mono">3</span>
                <h3 className="text-lg font-bold text-slate-800">追加したいアイデア・特徴（自由入力）</h3>
              </div>
              <input
                id="custom-details-input"
                type="text"
                value={state.customDetails}
                onChange={(e) => setState((prev) => ({ ...prev, customDetails: e.target.value }))}
                placeholder="例：赤い帽子をかぶっている、笑顔、剣を持っている、など（空欄でもOK！）"
                className="w-full px-5 py-4 rounded-2xl border-2 border-slate-100 hover:border-amber-200 focus:border-amber-400 focus:outline-hidden text-sm transition-all bg-slate-50/50"
              />
            </div>
          </section>
        </div>

        {/* GENERATOR MACHINE TRIGGER */}
        <section id="prompt-creator-section" className="text-center py-4">
          <AnimatePresence mode="wait">
            {!isGenerating ? (
              <motion.button
                id="generate-prompt-btn"
                key="btn-ready"
                type="button"
                onClick={generatePrompt}
                className="px-10 py-5 rounded-3xl font-extrabold text-lg transition-all shadow-lg select-none relative cursor-pointer overflow-hidden bg-gradient-to-r from-amber-400 via-orange-400 to-pink-500 hover:from-amber-500 hover:via-orange-500 hover:to-pink-600 text-slate-950 hover:shadow-orange-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-98"
                disabled={isGenerating}
              >
                {/* Visual sparkles */}
                <span className="absolute top-2 left-3 text-sm animate-ping">✨</span>
                <span className="absolute bottom-2 right-3 text-sm animate-bounce">🦄</span>
                
                <span className="flex items-center justify-center gap-2.5">
                  <Sparkles className="w-6 h-6 animate-spin-slow" />
                  <span>プロンプトを作る</span>
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="btn-loading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="inline-flex flex-col items-center gap-3 bg-white px-8 py-5 rounded-3xl border-2 border-amber-300 shadow-md"
              >
                {/* Playful spinner */}
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <div className="absolute w-12 h-12 border-4 border-amber-200 rounded-full" />
                  <div className="absolute w-12 h-12 border-4 border-t-amber-500 border-r-pink-500 rounded-full animate-spin" />
                  <span className="text-xl">🪄</span>
                </div>
                <p className="font-bold text-slate-700 animate-pulse text-sm">
                  {generationStepText}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Optional image helper message */}
          {!state.image && !isGenerating && (
            <p className="text-xs text-slate-500 font-medium mt-3">
              💡 イラストをアップロードすると、完成イメージをポラロイド風に飾ってプレビューできます（アップロードしなくてもプロンプト作成は可能です）。
            </p>
          )}
        </section>

        {/* RESULTS PROMPT SECTION */}
        <AnimatePresence>
          {state.generatedPrompt && (
            <motion.section
              id="result-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-md border-3 border-amber-300 relative overflow-hidden"
            >
              {/* Top rainbow accent bar */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-400 via-pink-400 to-sky-400" />
              
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-100 pb-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl">
                    🪄
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">完成したプロンプト</h3>
                    <p className="text-xs text-slate-400">これをコピーしてAIツールに貼り付けてください</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Reset button: 最初からやり直す */}
                  <button
                    id="reset-form-btn"
                    type="button"
                    onClick={handleReset}
                    className="bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold px-4 py-2.5 rounded-full text-xs transition-all border border-slate-200 flex items-center gap-1.5 active:scale-95 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    最初からやり直す
                  </button>
                </div>
              </div>

              {/* Display prompt area (Comic bubble styled) */}
              <div className="relative bg-slate-50/80 rounded-2xl p-4 md:p-6 border border-slate-200/60 font-mono text-xs md:text-sm text-slate-700 leading-relaxed whitespace-pre-wrap max-h-[350px] overflow-y-auto shadow-inner">
                {state.generatedPrompt}
              </div>

              {/* Action Buttons: プロンプトをコピー */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  id="copy-prompt-btn"
                  type="button"
                  onClick={handleCopy}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white font-extrabold text-base rounded-2xl transition-all shadow-md hover:shadow-emerald-100 hover:-translate-y-0.5 active:translate-y-0 active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copied ? <Check className="w-5 h-5 animate-bounce" /> : <Copy className="w-5 h-5" />}
                  <span>{copied ? "コピーできました！" : "プロンプトをコピー"}</span>
                </button>
              </div>

              {/* Floating Copy Confirmation Sparkles */}
              <AnimatePresence>
                {copied && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: -10 }}
                    className="absolute inset-0 bg-emerald-500/95 backdrop-blur-xs flex flex-col items-center justify-center text-white z-20 p-6 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center text-4xl mb-3 animate-bounce">
                      ✨📋✨
                    </div>
                    <h4 className="text-xl font-extrabold mb-1">プロンプトをコピーしました！</h4>
                    <p className="text-sm text-emerald-100 max-w-md">
                      つぎはGeminiやNano Bananaを開いて、
                      同じイラストをアップロードしてから、このコピーした文字を貼り付けて送信してください！
                    </p>
                    <button
                      id="close-success-overlay-btn"
                      type="button"
                      onClick={() => setCopied(false)}
                      className="mt-4 px-6 py-2 bg-white text-emerald-600 font-extrabold rounded-full text-xs hover:bg-slate-50 transition-colors shadow-sm"
                    >
                      閉じる
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>
          )}
        </AnimatePresence>

        {/* HOW TO USE GUIDE SECTION */}
        <section id="usage-guide" className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-amber-100">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-10 h-10 rounded-full bg-sky-50 text-sky-500 flex items-center justify-center text-lg font-bold">
              📚
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">使い方の手順（イラストを2Dキャラクターにする方法）</h3>
              <p className="text-xs text-slate-400">プロンプトを作成したら、以下のステップを実行してください</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Step 1 card */}
            <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 space-y-2 relative">
              <span className="absolute top-3 right-3 text-3xl opacity-20 pointer-events-none select-none font-extrabold font-mono text-slate-300">01</span>
              <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center font-bold text-sm">
                1
              </div>
              <h4 className="font-bold text-sm text-slate-800">イラストを準備する</h4>
              <p className="text-xs text-slate-500 leading-normal">
                手描きした紙のイラストを、スマートフォンのカメラで撮影するか、パソコンで読み込んでアップロードします。
              </p>
            </div>

            {/* Step 2 card */}
            <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 space-y-2 relative">
              <span className="absolute top-3 right-3 text-3xl opacity-20 pointer-events-none select-none font-extrabold font-mono text-slate-300">02</span>
              <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm">
                2
              </div>
              <h4 className="font-bold text-sm text-slate-800">スタイルを選択する</h4>
              <p className="text-xs text-slate-500 leading-normal">
                お好みのキャラクターデザイン（スタイル、配色、背景）を選び、「プロンプトを作る」ボタンを押します。
              </p>
            </div>

            {/* Step 3 card */}
            <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 space-y-2 relative">
              <span className="absolute top-3 right-3 text-3xl opacity-20 pointer-events-none select-none font-extrabold font-mono text-slate-300">03</span>
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                3
              </div>
              <h4 className="font-bold text-sm text-slate-800">プロンプトをコピー</h4>
              <p className="text-xs text-slate-500 leading-normal">
                「プロンプトをコピー」ボタンを押して、生成された指示テキストをクリップボードに記憶させます。
              </p>
            </div>

            {/* Step 4 card */}
            <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-100 space-y-2 relative">
              <span className="absolute top-3 right-3 text-3xl opacity-20 pointer-events-none select-none font-extrabold font-mono text-slate-300">04</span>
              <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-sm">
                4
              </div>
              <h4 className="font-bold text-sm text-slate-800">AIサービスで生成</h4>
              <p className="text-xs text-slate-500 leading-normal">
                Gemini や Nano Banana を開き、同じイラスト画像を添付して、コピーしたプロンプトを貼り付けて送信します。
              </p>
            </div>

          </div>

          {/* Quick tips */}
          <div className="mt-6 bg-sky-50 rounded-2xl p-4 border border-sky-100 text-xs text-sky-800 flex items-start gap-2.5">
            <span className="text-base shrink-0">💡</span>
            <div>
              <p className="font-bold">魅力的なキャラクター画像を作成するためのコツ：</p>
              <ul className="list-disc pl-4 mt-1 space-y-1 text-sky-700">
                <li>手描きの絵をスマートフォンで撮影する際は、影が入らないように明るい場所で、できるだけ正面から水平に撮るのがおすすめです。</li>
                <li>「追加アイデア」にキャラクターの名前や、持たせたいアイテム（例：ペンやリンゴなど）を追記すると、さらにオリジナリティが出ます。</li>
              </ul>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-16 text-center text-xs text-slate-400">
        <p>© 2026 おえかきキャラクター プロンプトメーカー</p>
        <p className="mt-1">ブラウザ上で安全に動作する、すべてのクリエイターのための無料Webアプリケーションです</p>
      </footer>
    </div>
  );
}
