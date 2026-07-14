import { StyleOption, ColorOption, BackgroundOption } from "./types";

export const STYLES: StyleOption[] = [
  {
    id: "cute-mascot",
    name: "かわいいマスコット",
    description: "丸みのある、親しみやすくて愛らしいゆるキャラ風スタイル",
    icon: "Heart",
    emoji: "🧸",
  },
  {
    id: "animal-char",
    name: "どうぶつキャラクター",
    description: "耳やしっぽが特徴的な、キュートな動物風スタイル",
    icon: "Cat",
    emoji: "🐱",
  },
  {
    id: "fantasy-hero",
    name: "ファンタジーヒーロー",
    description: "マントや特別な衣装を身にまとったファンタジー冒険者スタイル",
    icon: "ShieldAlert",
    emoji: "⚔️",
  },
  {
    id: "cool-warrior",
    name: "カッコいいダークヒーロー",
    description: "サイバーパンクやダークファンタジーを想起させる、鋭くスタイリッシュなスタイル",
    icon: "ShieldAlert",
    emoji: "🕶️",
  },
  {
    id: "robot-char",
    name: "メカニック・ロボット",
    description: "緻密な金属パーツ、未来的なテクノロジー、あるいはレトロなギミック満載のロボットスタイル",
    icon: "Cpu",
    emoji: "🤖",
  },
  {
    id: "magical-creature",
    name: "まほうの生きもの",
    description: "翼が生えたり神秘的に輝いたりする、美しくふしぎな幻獣スタイル",
    icon: "Sparkles",
    emoji: "🦄",
  },
  {
    id: "pixel-art",
    name: "レトロゲーム・ドット絵",
    description: "ファミコン風の、ドットやグリッドが際立つクラシックなゲームキャラクター",
    icon: "Cpu",
    emoji: "👾",
  },
  {
    id: "comic-style",
    name: "ダイナミック・アメコミ風",
    description: "力強い太い輪郭線、アメコミ特有のドット網点やダイナミックな陰影が施されたスタイル",
    icon: "Layers",
    emoji: "💥",
  },
  {
    id: "fine-art",
    name: "重厚な厚塗り・リアル風",
    description: "キャンバスに何度も油絵の具を塗り重ねたような、重厚で立体感豊かな絵画風スタイル",
    icon: "FileText",
    emoji: "🎨",
  },
  {
    id: "sticker-style",
    name: "シール・ステッカー風",
    description: "周囲にクッキリとした白い縁取り（ダイカット）がついたステッカー風スタイル",
    icon: "Layers",
    emoji: "🏷️",
  },
  {
    id: "card-style",
    name: "カード風キャラクター",
    description: "コレクションカードのようなフレーム（外枠）に収まった高級感のあるスタイル",
    icon: "FileText",
    emoji: "🃏",
  },
];

export const COLORS: ColorOption[] = [
  {
    id: "pastel",
    name: "パステルカラー",
    description: "マカロンのように、淡くて優しいソフトでドリーミーな色調",
    bgColor: "bg-pink-100",
    borderColor: "border-pink-300",
  },
  {
    id: "bright",
    name: "明るくカラフル",
    description: "エネルギッシュで、はっきりとした鮮やかで賑やかな色調",
    bgColor: "bg-amber-100",
    borderColor: "border-amber-300",
  },
  {
    id: "watercolor",
    name: "やさしい水彩風",
    description: "絵の具を水で溶いたような、にじみと透明感のある柔らかな質感",
    bgColor: "bg-blue-100",
    borderColor: "border-blue-300",
  },
  {
    id: "flat",
    name: "シンプルなフラットカラー",
    description: "現代のグラフィックイラストやアニメのような、すっきりとした色調",
    bgColor: "bg-emerald-100",
    borderColor: "border-emerald-300",
  },
  {
    id: "cyber-neon",
    name: "サイバー・ネオンカラー",
    description: "深夜の近未来都市のような、強烈に自己発光するエレクトリック・ネオンカラー",
    bgColor: "bg-fuchsia-100",
    borderColor: "border-fuchsia-300",
  },
  {
    id: "monochrome",
    name: "スタイリッシュ・モノトーン",
    description: "黒、白、グレーの光と影だけで構成された、クールで重厚感あふれる色調",
    bgColor: "bg-slate-200",
    borderColor: "border-slate-400",
  },
  {
    id: "metallic",
    name: "メタリック・クローム",
    description: "磨かれたスチール、銀、チタンのような金属質の光沢と渋い反射光",
    bgColor: "bg-indigo-100",
    borderColor: "border-indigo-300",
  },
];

export const BACKGROUNDS: BackgroundOption[] = [
  {
    id: "simple",
    name: "シンプルなプレーン背景",
    description: "キャラクターを引き立てる、淡い単色または繊細なグラデーション背景",
    bgColor: "from-amber-50 to-orange-50",
  },
  {
    id: "white",
    name: "完全な白背景",
    description: "キャラクターデザイン自体の輪郭が最も際立つクリーンな純白背景",
    bgColor: "from-white to-gray-50",
  },
  {
    id: "magical",
    name: "ファンタジー・エフェクト背景",
    description: "きらめく星々や魔法の輝き、不思議な光のオーラがただよう背景",
    bgColor: "from-purple-100 to-indigo-100",
  },
  {
    id: "neon-city",
    name: "ネオン瞬くサイバーシティ背景",
    description: "雨に濡れたアスファルトに反射するネオンサインと近未来の都市空間背景",
    bgColor: "from-slate-900 to-purple-950",
  },
  {
    id: "dramatic-dark",
    name: "ドラマチック・ダーク背景",
    description: "立ち上る霧、落雷の閃光、あるいは逆光がキャラクターを英雄的・ミステリアスに飾るダーク背景",
    bgColor: "from-zinc-900 to-slate-950",
  },
  {
    id: "abstract",
    name: "抽象的なポップ背景",
    description: "幾何学的な図形や流れる抽象ライン、グラフィティ要素がちりばめられた現代的な背景",
    bgColor: "from-emerald-50 to-teal-50",
  },
  {
    id: "card-bg",
    name: "装飾フレーム背景",
    description: "アンティーク、あるいはフューチャリスティックな模様と外枠で飾られたカード背景",
    bgColor: "from-rose-50 to-teal-50",
  },
];

export const SAFE_RULES = [
  "子ども向け",
  "かわいくて親しみやすい",
  "こわい表現なし",
  "暴力表現なし",
  "大人向け表現なし",
  "武器なし",
  "差別的・攻撃的な内容なし",
  "ロゴなし",
  "文字、数字、透かしなし",
  "既存のアニメ、ゲーム、映画、漫画キャラクターをまねしない",
  "オリジナルキャラクターのみ作成する",
];
