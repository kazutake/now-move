import React, { useState } from 'react';
import { Activity, Utensils, Trophy, Plane, Hotel, UtensilsCrossed, Flame, TrendingDown, Star, Gift, ChevronRight, Check, Zap, Target, Calendar, MapPin, Clock, Users, Map, List, Heart, Sparkles } from 'lucide-react';

const rewardsData = [
  { id: 1, icon: Plane, title: "東京⇔沖縄往復航空券", sponsor: "スカイエアライン", remaining: 5, unlockAt: 65, gradient: "from-blue-500 to-cyan-400", category: "travel", location: { name: "沖縄県那覇市" }, description: "美しい海と自然が待つ沖縄へ。往復航空券で最高のリフレッシュを。", validUntil: "2025年3月31日", conditions: ["目標体重65kg達成", "30日以上のアプリ利用"], image: "🏝️", region: "okinawa" },
  { id: 2, icon: Hotel, title: "箱根温泉1泊2日", sponsor: "リゾートホテルズ", remaining: 10, unlockAt: 70, gradient: "from-purple-500 to-pink-400", category: "stay", location: { name: "神奈川県箱根町" }, description: "癒しの温泉で心も体もリラックス。豪華な懐石料理付き。", validUntil: "2025年6月30日", conditions: ["目標体重70kg達成", "14日以上のアプリ利用"], image: "♨️", region: "kanto" },
  { id: 3, icon: UtensilsCrossed, title: "フレンチコース招待", sponsor: "レストラン ラ・メール", remaining: 20, unlockAt: 75, gradient: "from-amber-500 to-orange-400", category: "food", location: { name: "東京都港区" }, description: "ミシュラン星付きシェフによる特別コース。", validUntil: "2025年12月31日", conditions: ["目標体重75kg達成", "7日以上のアプリ利用"], image: "🍽️", region: "kanto" },
  { id: 4, icon: Plane, title: "札幌グルメ旅行", sponsor: "北海道ツーリスト", remaining: 8, unlockAt: 63, gradient: "from-indigo-500 to-blue-400", category: "travel", location: { name: "北海道札幌市" }, description: "新鮮な海鮮と絶品ラーメン。北の大地で食の旅を。", validUntil: "2025年5月31日", conditions: ["目標体重63kg達成", "45日以上のアプリ利用"], image: "🦀", region: "hokkaido" },
  { id: 5, icon: Hotel, title: "京都町家ステイ", sponsor: "古都の宿", remaining: 6, unlockAt: 68, gradient: "from-rose-500 to-red-400", category: "stay", location: { name: "京都府京都市" }, description: "風情ある町家で過ごす特別な一夜。朝食付き。", validUntil: "2025年4月30日", conditions: ["目標体重68kg達成", "21日以上のアプリ利用"], image: "🏯", region: "kansai" },
  { id: 6, icon: UtensilsCrossed, title: "神戸牛ディナー", sponsor: "ステーキハウス 匠", remaining: 15, unlockAt: 72, gradient: "from-red-500 to-rose-400", category: "food", location: { name: "兵庫県神戸市" }, description: "A5ランク神戸牛の極上ステーキコース。", validUntil: "2025年8月31日", conditions: ["目標体重72kg達成", "10日以上のアプリ利用"], image: "🥩", region: "kansai" },
  { id: 7, icon: Activity, title: "スパ&フィットネス1ヶ月", sponsor: "ウェルネスクラブ", remaining: 30, unlockAt: 78, gradient: "from-teal-500 to-emerald-400", category: "wellness", location: { name: "東京都渋谷区" }, description: "高級スパとジムの1ヶ月無料利用券。", validUntil: "2025年12月31日", conditions: ["目標体重78kg達成", "5日以上のアプリ利用"], image: "🧖", region: "kanto" },
  { id: 8, icon: Gift, title: "高級フルーツ詰め合わせ", sponsor: "果物専門店 旬果", remaining: 50, unlockAt: 80, gradient: "from-green-500 to-lime-400", category: "food", location: { name: "東京都中央区" }, description: "季節の高級フルーツを厳選してお届け。", validUntil: "2025年12月31日", conditions: ["目標体重80kg達成", "3日以上のアプリ利用"], image: "🍇", region: "kanto" },
];

const Character = ({ weight, name, size = "normal" }) => {
  const faceSize = (40 + (weight - 50) * 0.6) * (size === "small" ? 1 : 2);
  const bodyWidth = (30 + (weight - 50) * 0.75) * (size === "small" ? 1 : 2);
  const bodyHeight = (35 + (weight - 50) * 0.6) * (size === "small" ? 1 : 2);
  const svgW = size === "small" ? 100 : 200;
  const svgH = size === "small" ? 125 : 250;
  const cx = svgW / 2;
  const mouthCurve = weight > 80 ? 0 : weight > 60 ? 10 : 20;
  const eyeSparkle = weight < 70;
  const s = size === "small" ? 0.5 : 1;

  return (
    <div className="flex flex-col items-center">
      {name && <div className="mb-1 px-3 py-0.5 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full text-white text-xs font-bold shadow-lg">{name}</div>}
      <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} className="transition-all duration-700">
        {weight < 70 && <circle cx={cx} cy={svgH * 0.48} r={(80 - (70 - weight)) * s} fill="url(#aura)" opacity="0.3"><animate attributeName="r" values={`${(75 - (70 - weight)) * s};${(85 - (70 - weight)) * s};${(75 - (70 - weight)) * s}`} dur="2s" repeatCount="indefinite" /></circle>}
        <defs>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#FFB347" /><stop offset="100%" stopColor="#FF8C42" /></linearGradient>
          <linearGradient id="faceGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#FFECD2" /><stop offset="100%" stopColor="#FCB69F" /></linearGradient>
          <radialGradient id="aura" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FFD700" /><stop offset="100%" stopColor="#FFD700" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx={cx} cy={svgH * 0.68} rx={bodyWidth} ry={bodyHeight} fill="url(#bodyGrad)" />
        <ellipse cx={cx - bodyWidth - 10 * s} cy={svgH * 0.66} rx={15 * s} ry={25 * s} fill="url(#bodyGrad)" />
        <ellipse cx={cx + bodyWidth + 10 * s} cy={svgH * 0.66} rx={15 * s} ry={25 * s} fill="url(#bodyGrad)" />
        <ellipse cx={cx - 25 * s} cy={svgH * 0.94} rx={18 * s} ry={12 * s} fill="#FF7043" />
        <ellipse cx={cx + 25 * s} cy={svgH * 0.94} rx={18 * s} ry={12 * s} fill="#FF7043" />
        <circle cx={cx} cy={svgH * 0.32} r={faceSize / 2} fill="url(#faceGrad)" />
        <circle cx={cx - 35 * s} cy={svgH * 0.36} r={12 * s} fill="#FFAB91" opacity="0.6" />
        <circle cx={cx + 35 * s} cy={svgH * 0.36} r={12 * s} fill="#FFAB91" opacity="0.6" />
        <ellipse cx={cx - 20 * s} cy={svgH * 0.3} rx={8 * s} ry={10 * s} fill="#4A4A4A" />
        <ellipse cx={cx + 20 * s} cy={svgH * 0.3} rx={8 * s} ry={10 * s} fill="#4A4A4A" />
        <circle cx={cx - 17 * s} cy={svgH * 0.288} r={3 * s} fill="white" />
        <circle cx={cx + 23 * s} cy={svgH * 0.288} r={3 * s} fill="white" />
        {eyeSparkle && <><circle cx={cx - 14 * s} cy={svgH * 0.27} r={2 * s} fill="#FFD700"><animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" /></circle><circle cx={cx + 26 * s} cy={svgH * 0.27} r={2 * s} fill="#FFD700"><animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" /></circle></>}
        <path d={`M ${cx - 15 * s} ${svgH * 0.4 - mouthCurve * 0.05 * s} Q ${cx} ${svgH * 0.4 + mouthCurve * 0.1 * s} ${cx + 15 * s} ${svgH * 0.4 - mouthCurve * 0.05 * s}`} fill="none" stroke="#4A4A4A" strokeWidth={3 * s} strokeLinecap="round" />
        {weight > 80 && <path d={`M ${cx + 45 * s} ${svgH * 0.24} Q ${cx + 50 * s} ${svgH * 0.28} ${cx + 45 * s} ${svgH * 0.32}`} fill="none" stroke="#87CEEB" strokeWidth={3 * s} strokeLinecap="round"><animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite" /></path>}
      </svg>
    </div>
  );
};

// 修正した日本地図コンポーネント - SVG内で完結
const JapanMap = ({ rewards, currentWeight, onSelectReward }) => {
  const regions = [
    { id: 'hokkaido', name: '北海道', cx: 75, cy: 18 },
    { id: 'kanto', name: '関東', cx: 70, cy: 50 },
    { id: 'kansai', name: '関西', cx: 50, cy: 55 },
    { id: 'okinawa', name: '沖縄', cx: 22, cy: 90 },
  ];

  return (
    <div className="w-full bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 rounded-2xl overflow-hidden p-3">
      <svg viewBox="0 0 100 100" className="w-full h-auto" style={{ maxHeight: '320px' }}>
        <defs>
          <linearGradient id="landGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D1FAE5" />
            <stop offset="100%" stopColor="#A7F3D0" />
          </linearGradient>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* 北海道 */}
        <path 
          d="M65 8 L72 6 L80 8 L85 12 L87 18 L85 25 L80 28 L72 30 L66 27 L62 22 L62 14 Z" 
          fill="url(#landGradient)" 
          stroke="#10B981" 
          strokeWidth="0.8"
        />

        {/* 本州 */}
        <path 
          d="M55 32 L65 34 L73 38 L78 44 L80 52 L77 60 L72 66 L65 70 L58 68 L52 64 L46 58 L42 50 L44 42 L50 36 Z" 
          fill="url(#landGradient)" 
          stroke="#10B981" 
          strokeWidth="0.8"
        />

        {/* 四国 */}
        <path 
          d="M42 62 L52 60 L56 66 L52 72 L44 74 L38 70 Z" 
          fill="url(#landGradient)" 
          stroke="#10B981" 
          strokeWidth="0.8"
        />

        {/* 九州 */}
        <path 
          d="M30 56 L40 54 L44 60 L42 70 L38 78 L32 80 L26 76 L24 66 L26 58 Z" 
          fill="url(#landGradient)" 
          stroke="#10B981" 
          strokeWidth="0.8"
        />

        {/* 沖縄 */}
        <path 
          d="M14 84 L26 82 L30 88 L26 94 L18 96 L12 92 Z" 
          fill="url(#landGradient)" 
          stroke="#10B981" 
          strokeWidth="0.8"
        />

        {/* 地域マーカー */}
        {regions.map((region) => {
          const regionRewards = rewards.filter(r => r.region === region.id);
          const hasUnlocked = regionRewards.some(r => currentWeight <= r.unlockAt);
          const rewardCount = regionRewards.length;

          if (rewardCount === 0) return null;

          return (
            <g 
              key={region.id} 
              onClick={() => onSelectReward(regionRewards[0])}
              style={{ cursor: 'pointer' }}
            >
              {/* パルスアニメーション（獲得可能時） */}
              {hasUnlocked && (
                <circle cx={region.cx} cy={region.cy} r="6" fill="#FCD34D" opacity="0.5">
                  <animate attributeName="r" values="4;8;4" dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.5;0.2;0.5" dur="1.5s" repeatCount="indefinite" />
                </circle>
              )}
              
              {/* マーカー背景 */}
              <circle 
                cx={region.cx} 
                cy={region.cy} 
                r="4.5" 
                fill={hasUnlocked ? "url(#goldGradient)" : "white"}
                stroke={hasUnlocked ? "#F59E0B" : "#9CA3AF"}
                strokeWidth="0.8"
              />

              {/* マーカーアイコン */}
              <text 
                x={region.cx} 
                y={region.cy + 1.5} 
                fontSize="4" 
                textAnchor="middle"
              >
                {hasUnlocked ? "🎁" : "📍"}
              </text>

              {/* 報酬数バッジ */}
              {rewardCount > 1 && (
                <>
                  <circle cx={region.cx + 4} cy={region.cy - 3} r="2.5" fill="#EF4444" />
                  <text 
                    x={region.cx + 4} 
                    y={region.cy - 1.8} 
                    fontSize="3" 
                    fill="white" 
                    fontWeight="bold" 
                    textAnchor="middle"
                  >
                    {rewardCount}
                  </text>
                </>
              )}

              {/* 地域名ラベル */}
              <rect 
                x={region.cx - 8} 
                y={region.cy + 6} 
                width="16" 
                height="5" 
                rx="1" 
                fill={hasUnlocked ? "#FEF3C7" : "#F3F4F6"}
              />
              <text 
                x={region.cx} 
                y={region.cy + 9.5} 
                fontSize="3" 
                fill={hasUnlocked ? "#B45309" : "#6B7280"} 
                fontWeight="600" 
                textAnchor="middle"
              >
                {region.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* 凡例 */}
      <div className="flex justify-center gap-4 mt-2 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-300 to-amber-500 flex items-center justify-center shadow-sm">
            <span style={{ fontSize: '10px' }}>🎁</span>
          </div>
          <span className="text-gray-600">獲得可能</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-white border-2 border-gray-300 flex items-center justify-center shadow-sm">
            <span style={{ fontSize: '10px' }}>📍</span>
          </div>
          <span className="text-gray-600">未達成</span>
        </div>
      </div>
    </div>
  );
};

const RewardDetailModal = ({ reward, currentWeight, onClose }) => {
  if (!reward) return null;
  const isUnlocked = currentWeight <= reward.unlockAt;
  const progress = Math.max(0, Math.min(100, ((100 - currentWeight) / (100 - reward.unlockAt)) * 100));
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50" onClick={onClose}>
      <div className="w-full max-w-md bg-white rounded-t-3xl p-5 max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />
        <div className="flex items-start gap-3 mb-3">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl bg-gradient-to-br ${reward.gradient}`}>{reward.image}</div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-800">{reward.title}</h3>
            <p className="text-sm text-gray-500">提供: {reward.sponsor}</p>
            <div className="flex items-center gap-1 mt-1"><MapPin className="w-3 h-3 text-gray-400" /><span className="text-xs text-gray-400">{reward.location.name}</span></div>
          </div>
        </div>
        <p className="text-gray-600 text-sm mb-3">{reward.description}</p>
        <div className="bg-gray-50 rounded-xl p-3 mb-3">
          <div className="flex justify-between mb-1"><span className="text-sm text-gray-700">達成進捗</span><span className={`text-sm font-bold ${isUnlocked ? 'text-green-500' : 'text-orange-500'}`}>{isUnlocked ? '達成済み！' : `目標: ${reward.unlockAt}kg`}</span></div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden"><div className={`h-full rounded-full ${isUnlocked ? 'bg-green-400' : 'bg-orange-400'}`} style={{ width: `${Math.min(100, progress)}%` }} /></div>
          <div className="flex justify-between mt-1 text-xs text-gray-500"><span>現在: {currentWeight.toFixed(1)}kg</span><span>あと{Math.max(0, currentWeight - reward.unlockAt).toFixed(1)}kg</span></div>
        </div>
        <div className="mb-3">
          <h4 className="text-sm font-medium text-gray-700 mb-1">獲得条件</h4>
          {reward.conditions.map((cond, i) => <div key={i} className="flex items-center gap-2 text-sm text-gray-600"><div className={`w-4 h-4 rounded-full flex items-center justify-center ${i === 0 && isUnlocked ? 'bg-green-100' : 'bg-gray-100'}`}>{i === 0 && isUnlocked ? <Check className="w-2.5 h-2.5 text-green-500" /> : <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />}</div>{cond}</div>)}
        </div>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3"><div className="flex items-center gap-1"><Clock className="w-3 h-3" />{reward.validUntil}</div><div className="flex items-center gap-1"><Users className="w-3 h-3" />残り{reward.remaining}名</div></div>
        <div className="flex gap-2">
          <button className="flex-1 py-2.5 bg-gray-100 rounded-xl text-gray-600 font-medium flex items-center justify-center gap-1"><Heart className="w-4 h-4" />保存</button>
          <button className={`flex-1 py-2.5 rounded-xl text-white font-bold flex items-center justify-center gap-1 ${isUnlocked ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gradient-to-r from-orange-400 to-red-400'}`}>{isUnlocked ? <><Gift className="w-4 h-4" />受け取る</> : <><Zap className="w-4 h-4" />運動する</>}</button>
        </div>
      </div>
    </div>
  );
};

const RewardListCard = ({ reward, currentWeight, onClick }) => {
  const isUnlocked = currentWeight <= reward.unlockAt;
  const progress = Math.max(0, Math.min(100, ((100 - currentWeight) / (100 - reward.unlockAt)) * 100));
  return (
    <button onClick={onClick} className={`w-full text-left p-3 rounded-xl transition-all ${isUnlocked ? `bg-gradient-to-br ${reward.gradient} text-white shadow-lg` : 'bg-white border border-gray-100 hover:shadow-md'}`}>
      <div className="flex items-start gap-3">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${isUnlocked ? 'bg-white/20' : `bg-gradient-to-br ${reward.gradient}`}`}>{reward.image}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className={`font-bold text-sm truncate ${isUnlocked ? 'text-white' : 'text-gray-800'}`}>{reward.title}</h4>
            <span className={`shrink-0 px-1.5 py-0.5 rounded-full text-xs font-bold ${isUnlocked ? 'bg-white/30 text-white' : 'bg-orange-100 text-orange-600'}`}>残{reward.remaining}</span>
          </div>
          <p className={`text-xs ${isUnlocked ? 'text-white/80' : 'text-gray-500'}`}>{reward.sponsor}</p>
          <div className="flex items-center gap-1 mt-1"><MapPin className={`w-3 h-3 ${isUnlocked ? 'text-white/60' : 'text-gray-400'}`} /><span className={`text-xs ${isUnlocked ? 'text-white/60' : 'text-gray-400'}`}>{reward.location.name}</span></div>
          <div className="mt-1.5">
            <div className="flex justify-between text-xs mb-0.5"><span className={isUnlocked ? 'text-white/80' : 'text-gray-500'}>{isUnlocked ? '🎉 獲得可能！' : `目標: ${reward.unlockAt}kg`}</span><span className={isUnlocked ? 'text-white font-bold' : 'text-orange-500 font-bold'}>{progress.toFixed(0)}%</span></div>
            <div className={`h-1 rounded-full overflow-hidden ${isUnlocked ? 'bg-white/30' : 'bg-gray-100'}`}><div className={`h-full rounded-full ${isUnlocked ? 'bg-white' : 'bg-orange-400'}`} style={{ width: `${Math.min(100, progress)}%` }} /></div>
          </div>
        </div>
        <ChevronRight className={`w-4 h-4 shrink-0 mt-1 ${isUnlocked ? 'text-white/60' : 'text-gray-300'}`} />
      </div>
    </button>
  );
};

const ActivityButton = ({ icon, label, calories, onClick, color }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 p-3 rounded-xl bg-gradient-to-br ${color} text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all`}>
    <div className="p-2 bg-white/20 rounded-lg">{icon}</div>
    <span className="font-bold text-xs">{label}</span>
    <span className="text-xs opacity-80">-{calories}</span>
  </button>
);

export default function NowMoveApp() {
  const [weight, setWeight] = useState(85);
  const [totalCalories, setTotalCalories] = useState(0);
  const [streak] = useState(7);
  const [showCelebration, setShowCelebration] = useState(false);
  const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedReward, setSelectedReward] = useState(null);
  const [rewardViewMode, setRewardViewMode] = useState('list');
  const [filterCategory, setFilterCategory] = useState('all');

  const burnCalories = (amount, activityName) => {
    setTotalCalories(prev => prev + amount);
    const weightLoss = amount / 500;
    const newWeight = Math.max(50, weight - weightLoss);
    if (newWeight <= 70 && weight > 70) { setShowCelebration(true); setTimeout(() => setShowCelebration(false), 3000); }
    setWeight(newWeight);
    setActivities(prev => [{ name: activityName, calories: amount, time: new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' }) }, ...prev.slice(0, 4)]);
  };

  const filteredRewards = rewardsData.filter(r => filterCategory === 'all' || r.category === filterCategory);
  const categories = [{ id: 'all', label: 'すべて' }, { id: 'travel', label: '旅行' }, { id: 'stay', label: '宿泊' }, { id: 'food', label: 'グルメ' }, { id: 'wellness', label: 'ウェルネス' }];

  const renderHome = () => (
    <>
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-white/80 rounded-xl p-2 text-center shadow-sm"><TrendingDown className="w-4 h-4 mx-auto text-green-500 mb-0.5" /><div className="text-base font-bold text-gray-800">-{(85 - weight).toFixed(1)}</div><div className="text-xs text-gray-500">kg減</div></div>
        <div className="bg-white/80 rounded-xl p-2 text-center shadow-sm"><Flame className="w-4 h-4 mx-auto text-orange-500 mb-0.5" /><div className="text-base font-bold text-gray-800">{totalCalories.toLocaleString()}</div><div className="text-xs text-gray-500">kcal</div></div>
        <div className="bg-white/80 rounded-xl p-2 text-center shadow-sm"><Star className="w-4 h-4 mx-auto text-amber-500 mb-0.5" /><div className="text-base font-bold text-gray-800">{rewardsData.filter(r => weight <= r.unlockAt).length}</div><div className="text-xs text-gray-500">報酬</div></div>
      </div>
      <div className="bg-gradient-to-br from-white/90 to-white/50 rounded-2xl p-4 mb-4 shadow-lg border border-white/50">
        <div className="flex justify-between items-start mb-2"><span className="text-gray-500 text-sm">現在</span><div className="px-2 py-0.5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full text-white text-xs font-bold flex items-center gap-1"><Target className="w-3 h-3" />目標: 65kg</div></div>
        <div className="flex justify-center"><Character weight={weight} name="モーブくん" /></div>
        <div className="mt-3"><div className="flex justify-between text-xs mb-1"><span className="text-gray-500">開始: 85kg</span><span className="text-green-500 font-bold">目標: 65kg</span></div><div className="h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-orange-400 to-rose-400 rounded-full transition-all" style={{ width: `${Math.min(100, ((85 - weight) / 20) * 100)}%` }} /></div></div>
      </div>
      <div className="mb-4">
        <h3 className="text-base font-bold text-gray-800 mb-2 flex items-center gap-1"><Zap className="w-4 h-4 text-amber-500" />運動を記録</h3>
        <div className="grid grid-cols-4 gap-2">
          <ActivityButton icon={<Activity className="w-5 h-5" />} label="歩く" calories={150} onClick={() => burnCalories(150, 'ウォーキング')} color="from-green-400 to-emerald-500" />
          <ActivityButton icon={<span className="text-base">🏃</span>} label="走る" calories={300} onClick={() => burnCalories(300, 'ランニング')} color="from-blue-400 to-cyan-500" />
          <ActivityButton icon={<span className="text-base">🧘</span>} label="ヨガ" calories={100} onClick={() => burnCalories(100, 'ヨガ')} color="from-purple-400 to-pink-500" />
          <ActivityButton icon={<span className="text-base">💪</span>} label="筋トレ" calories={200} onClick={() => burnCalories(200, '筋トレ')} color="from-red-400 to-orange-500" />
        </div>
      </div>
      <button onClick={() => burnCalories(50, '健康的な食事')} className="w-full p-3 bg-gradient-to-r from-amber-400 to-orange-400 rounded-xl text-white font-bold shadow-lg hover:scale-[1.02] transition-all flex items-center justify-between mb-4">
        <div className="flex items-center gap-2"><div className="p-1.5 bg-white/20 rounded-lg"><Utensils className="w-4 h-4" /></div><span className="text-sm">食事目標クリア！</span></div><span className="text-xs opacity-80">+50</span>
      </button>
      {activities.length > 0 && <div className="mb-4"><h3 className="text-base font-bold text-gray-800 mb-2 flex items-center gap-1"><Calendar className="w-4 h-4 text-blue-500" />今日の記録</h3><div className="space-y-1">{activities.map((a, i) => <div key={i} className="flex items-center justify-between p-2 bg-white/80 rounded-lg text-sm"><div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-400" /><span className="text-gray-700">{a.name}</span></div><div className="flex items-center gap-2"><span className="text-orange-500 font-bold">-{a.calories}</span><span className="text-gray-400 text-xs">{a.time}</span></div></div>)}</div></div>}
      <div><div className="flex items-center justify-between mb-2"><h3 className="text-base font-bold text-gray-800 flex items-center gap-1"><Trophy className="w-4 h-4 text-amber-500" />もうすぐ獲得</h3><button onClick={() => setActiveTab('rewards')} className="text-xs text-orange-500 font-medium flex items-center">すべて<ChevronRight className="w-3 h-3" /></button></div><div className="space-y-2">{rewardsData.filter(r => weight > r.unlockAt).sort((a, b) => b.unlockAt - a.unlockAt).slice(0, 2).map(r => <RewardListCard key={r.id} reward={r} currentWeight={weight} onClick={() => setSelectedReward(r)} />)}</div></div>
    </>
  );

  const renderRewards = () => (
    <>
      <div className="flex items-center justify-between mb-3"><h2 className="text-lg font-bold text-gray-800">報酬リスト</h2><div className="flex bg-gray-100 rounded-lg p-0.5"><button onClick={() => setRewardViewMode('list')} className={`p-1.5 rounded ${rewardViewMode === 'list' ? 'bg-white shadow-sm' : ''}`}><List className={`w-4 h-4 ${rewardViewMode === 'list' ? 'text-orange-500' : 'text-gray-400'}`} /></button><button onClick={() => setRewardViewMode('map')} className={`p-1.5 rounded ${rewardViewMode === 'map' ? 'bg-white shadow-sm' : ''}`}><Map className={`w-4 h-4 ${rewardViewMode === 'map' ? 'text-orange-500' : 'text-gray-400'}`} /></button></div></div>
      <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl mb-3">
        <Character weight={weight} size="small" />
        <div><div className="text-xs text-gray-500">現在の体重</div><div className="text-xl font-bold text-gray-800">{weight.toFixed(1)} kg</div><div className="flex items-center gap-1 mt-0.5"><Trophy className="w-3 h-3 text-amber-500" /><span className="text-xs text-amber-600 font-medium">{rewardsData.filter(r => weight <= r.unlockAt).length}個獲得中</span></div></div>
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3">{categories.map(c => <button key={c.id} onClick={() => setFilterCategory(c.id)} className={`px-3 py-1.5 rounded-full whitespace-nowrap text-xs font-medium transition-all ${filterCategory === c.id ? 'bg-gradient-to-r from-orange-400 to-red-400 text-white shadow-md' : 'bg-white text-gray-600'}`}>{c.label}</button>)}</div>
      {rewardViewMode === 'map' ? (
        <div className="mb-3">
          <JapanMap rewards={filteredRewards} currentWeight={weight} onSelectReward={setSelectedReward} />
          <p className="text-center text-xs text-gray-500 mt-2">📍 マーカーをタップで詳細表示</p>
        </div>
      ) : (
        <div className="space-y-2 mb-3">
          {filteredRewards.filter(r => weight <= r.unlockAt).length > 0 && (
            <div className="mb-3">
              <h3 className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1"><Sparkles className="w-3 h-3 text-amber-500" />獲得可能</h3>
              <div className="space-y-2">{filteredRewards.filter(r => weight <= r.unlockAt).map(r => <RewardListCard key={r.id} reward={r} currentWeight={weight} onClick={() => setSelectedReward(r)} />)}</div>
            </div>
          )}
          {filteredRewards.filter(r => weight > r.unlockAt).length > 0 && (
            <div>
              <h3 className="text-xs font-medium text-gray-500 mb-1.5 flex items-center gap-1"><Target className="w-3 h-3 text-gray-400" />目標達成で獲得</h3>
              <div className="space-y-2">{filteredRewards.filter(r => weight > r.unlockAt).sort((a, b) => b.unlockAt - a.unlockAt).map(r => <RewardListCard key={r.id} reward={r} currentWeight={weight} onClick={() => setSelectedReward(r)} />)}</div>
            </div>
          )}
        </div>
      )}
      <div className="p-3 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl text-white"><div className="flex items-center justify-between"><div><h4 className="font-bold text-sm">広告主パートナー募集中</h4><p className="text-xs text-gray-400">健康意識の高いユーザーにリーチ</p></div><ChevronRight className="w-4 h-4 text-gray-400" /></div></div>
    </>
  );

  const renderRanking = () => (
    <>
      <h2 className="text-lg font-bold text-gray-800 mb-3">ランキング</h2>
      <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl p-4 mb-4 text-white"><div className="text-xs opacity-80">今週のあなたの順位</div><div className="text-3xl font-black">#127</div><div className="text-sm mt-1">上位 15% 🔥</div></div>
      <div className="space-y-2">{[{ rank: 1, name: "健康マスター", loss: 8.5, badge: "👑" }, { rank: 2, name: "フィットネス太郎", loss: 7.2, badge: "🥈" }, { rank: 3, name: "ダイエット花子", loss: 6.8, badge: "🥉" }, { rank: 4, name: "運動大好き", loss: 5.9 }, { rank: 5, name: "毎日ウォーク", loss: 5.4 }].map(u => <div key={u.rank} className={`flex items-center gap-2 p-2.5 rounded-xl ${u.rank <= 3 ? 'bg-amber-50' : 'bg-white'}`}><div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${u.rank === 1 ? 'bg-amber-400 text-white' : u.rank === 2 ? 'bg-gray-300 text-white' : u.rank === 3 ? 'bg-amber-600 text-white' : 'bg-gray-100 text-gray-500'}`}>{u.rank}</div><div className="flex-1"><div className="font-medium text-gray-800 text-sm">{u.name} {u.badge}</div><div className="text-xs text-gray-500">今週 -{u.loss}kg</div></div><div className="text-sm font-bold text-orange-500">-{u.loss}kg</div></div>)}</div>
    </>
  );

  const renderProfile = () => (
    <>
      <h2 className="text-lg font-bold text-gray-800 mb-3">マイページ</h2>
      <div className="flex flex-col items-center p-4 bg-gradient-to-br from-white to-orange-50 rounded-xl mb-4"><Character weight={weight} name="モーブくん" /><div className="mt-2 text-center"><div className="font-bold text-gray-800">ユーザー名</div><div className="text-xs text-gray-500">@username</div></div></div>
      <div className="grid grid-cols-3 gap-2 mb-4">{[{ val: streak, label: "連続日数", color: "text-orange-500" }, { val: (85 - weight).toFixed(1), label: "kg減量", color: "text-green-500" }, { val: rewardsData.filter(r => weight <= r.unlockAt).length, label: "報酬獲得", color: "text-amber-500" }].map((s, i) => <div key={i} className="bg-white rounded-xl p-2.5 text-center"><div className={`text-xl font-bold ${s.color}`}>{s.val}</div><div className="text-xs text-gray-500">{s.label}</div></div>)}</div>
      <div className="space-y-1.5">{[{ icon: Target, label: "目標設定", value: "65kg" }, { icon: Calendar, label: "開始日", value: "2024/01/15" }, { icon: Activity, label: "お気に入り", value: "ウォーキング" }].map((item, i) => <button key={i} className="w-full flex items-center justify-between p-3 bg-white rounded-xl"><div className="flex items-center gap-2"><item.icon className="w-4 h-4 text-gray-400" /><span className="text-gray-700 text-sm">{item.label}</span></div><div className="flex items-center gap-1"><span className="text-xs text-gray-500">{item.value}</span><ChevronRight className="w-4 h-4 text-gray-300" /></div></button>)}</div>
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-rose-50">
      <div className="fixed inset-0 overflow-hidden pointer-events-none"><div className="absolute top-20 left-10 w-72 h-72 bg-orange-200 rounded-full blur-3xl opacity-30" /><div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-200 rounded-full blur-3xl opacity-30" /></div>
      {showCelebration && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"><div className="text-center animate-bounce"><div className="text-5xl mb-3">🎉</div><h2 className="text-2xl font-black text-white mb-1">目標達成！</h2><p className="text-white/80 text-sm">新しい報酬が解放されました！</p></div></div>}
      {selectedReward && <RewardDetailModal reward={selectedReward} currentWeight={weight} onClose={() => setSelectedReward(null)} />}
      <div className="relative max-w-md mx-auto px-4 py-4">
        <header className="flex items-center justify-between mb-4"><div><h1 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-rose-500">NOW MOVE</h1><p className="text-xs text-gray-500">動いて、変わる。報われる。</p></div><div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-gradient-to-r from-orange-400 to-red-400 rounded-full text-white"><Flame className="w-3.5 h-3.5" /><span className="font-bold text-sm">{streak}日</span></div></header>
        <div className="pb-20">{activeTab === 'home' && renderHome()}{activeTab === 'rewards' && renderRewards()}{activeTab === 'ranking' && renderRanking()}{activeTab === 'profile' && renderProfile()}</div>
        <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 px-4 py-2 z-40"><div className="max-w-md mx-auto flex justify-around">{[{ icon: Activity, label: 'ホーム', id: 'home' }, { icon: Trophy, label: '報酬', id: 'rewards' }, { icon: Star, label: 'ランキング', id: 'ranking' }, { icon: () => <span className="text-base">👤</span>, label: 'マイページ', id: 'profile' }].map((item) => <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all ${activeTab === item.id ? 'text-orange-500' : 'text-gray-400'}`}>{typeof item.icon === 'function' ? <item.icon /> : <item.icon className="w-5 h-5" />}<span className="text-xs">{item.label}</span></button>)}</div></nav>
      </div>
    </div>
  );
}
