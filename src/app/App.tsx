// App.tsx
import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  Globe,
  BookOpen,
  Lock,
  CheckCircle2,
  Sparkles,
  X,
  MapPin,
  Utensils,
  Camera,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./components/ui/card";

import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { ImageModal } from "./components/ImageModal";

// --- Assets (Local /public/assets) ---
// NOTE: Vite 本地环境不支持 figma:asset，因此全部改成 public/assets 下的路径字符串

const emptyStateImage = "/assets/gemmy-ai-animal-ux-01.png";
const errorStateImage = "/assets/gemmy-ai-animal-ux-02.png";

// 如果你已经删了 chili / dessert / badge 这些旧图，但代码里还在用，先用一个现有图顶住不报错
const chiliChaserImage = "/assets/gemmy-ai-duolingo-ux-01.png";
const dessertPieImage = "/assets/gemmy-ai-duolingo-ux-01.png";

const badge5LogImage = "/assets/gemmy-ai-duolingo-ux-01.png";
const badge10LogImage = "/assets/gemmy-ai-duolingo-ux-01.png";
const badge20LogImage = "/assets/gemmy-ai-duolingo-ux-01.png";

// Duolingo（按你 assets 实际存在的文件）
const duoMonthlyImage = "/assets/gemmy-ai-duolingo-core-01.png";
const duoAchievementsImage = "/assets/gemmy-ai-duolingo-core-02.png";
const duoWebImage = "/assets/gemmy-ai-duolingo-core-03.png";
const duoProfileImage = "/assets/gemmy-ai-duolingo-ux-01.png";

const duoUnlockImage = "/assets/gemmy-ai-duolingo-insight-01.png";
const duoLongBarImage = "/assets/gemmy-ai-duolingo-insight-02.png";
const duoIdentityImage = "/assets/gemmy-ai-duolingo-insight-03.png";

// Animal Restaurant
const animalGuestsImage = "/assets/gemmy-ai-animal-core-01.png";
const animalMementosImage = "/assets/gemmy-ai-animal-core-02.png";
const animalPopupRabbit = "/assets/gemmy-ai-animal-ux-01.png";
const animalPopupPanda = "/assets/gemmy-ai-animal-ux-02.png";

// Keep
const keepLevelsImage = "/assets/gemmy-ai-keep-core-01.png";
const keepCollabImage = "/assets/gemmy-ai-keep-core-02.png";
const keepBestImage = "/assets/gemmy-ai-keep-core-03.png";

// --- Sections used inside the table ---
import { DesignFlowsSpec } from "./components/DesignFlowsSpec";
import { ToolsWorkflowSection } from "./components/ToolsWorkflowSection";
import { AIAssistedInsightsSection } from "./components/AIAssistedInsightsSection";

// --- Theme ---
const THEME = {
  bg: "bg-[#FDF6F0]",
  textPrimary: "text-[#5D4037]",
  textSecondary: "text-[#8D6E63]",
  accent: "bg-[#D96D49] hover:bg-[#BF5A38]",
  cardBg: "bg-[#FFF0E5]",
  border: "border-[#E6D0C3]",
};

// --- i18n ---
type Language = "en" | "zh";

const TRANSLATIONS: Record<Language, any> = {
  en: {
    headerTitle: "Gemmy Design Challenge",
    headerSubtitle:
      "Badge & Achievement System Analysis and Prototype",
    tabs: {
      analysis: "1. Competitive Analysis",
      flows: "2. Design Flows",
      prototype: "3. Prototype",
    },
    analysis: {
      masterMatrix: "Master Comparison Matrix",
      dimensions: [
        "Dimension",
        "Duolingo (Learning)",
        "Keep (Fitness)",
        "Animal Restaurant (Casual Game)",
      ],
      rows: [
        {
          title: "System Depth",
          c1: (
            <>
              <b>Two-layer system:</b> Achievements (long-term)
              + Monthly/Quest Badges (recurring).
              <br />
              Covers many behaviors; some achievements have
              tiers/progression.
              <br />
              Badges refresh by cycle, creating collectible
              closure.
            </>
          ),
          c2: (
            <>
              <b>Core:</b> Challenge Badges/Medals.
              <br />
              Time-bound challenges + themed series
              (Collabs/IP).
              <br />
              Often shown as collectible sets with locked/grey
              placeholders.
            </>
          ),
          c3: (
            <>
              <b>Massive Collection Book</b>
              <br />
              Core is a huge catalog (Guests + Mementos). “???”
              silhouettes create long-term goals.
              <br />
              Strong “collection management” experience.
            </>
          ),
        },
        {
          title: "Mechanics",
          c1: (
            <div className="space-y-3">
              <div>
                <b>Achievements:</b> unlocked by specific
                behaviors/milestones; some are tiered.
                <br />
                <b>Monthly/Quest Badges:</b> earned by
                cycle-based tasks (variable load).
                <br />
                <b>Hearts:</b> quality gate that encourages
                careful learning.
              </div>
              <div className="flex flex-col gap-2 pt-2 border-t border-[#E6D0C3]/50">
                <div className="grid grid-cols-2 gap-2">
                  <ImageModal
                    mode="button"
                    src={duoMonthlyImage}
                    alt="Monthly Badges"
                    label="App: Monthly"
                  />
                  <ImageModal
                    mode="button"
                    src={duoAchievementsImage}
                    alt="Achievements"
                    label="App: Achievements"
                  />
                </div>
                <ImageModal
                  mode="button"
                  src={duoWebImage}
                  alt="Web Progress"
                  label="Web: Progress"
                />
              </div>
            </div>
          ),
          c2: (
            <div className="space-y-3">
              <div>
                <b>Unlock:</b> clear rules (workouts/km) within
                time window.
                <br />
                <b>Scarcity:</b> “Miss it and it's gone.”
                <br />
                <b>Physical:</b> optional proof via redeem/buy
                medal after earning.
              </div>
              <div className="pt-2 border-t border-[#E6D0C3]/50">
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <ImageModal
                    mode="button"
                    src={keepCollabImage}
                    alt="Keep Collabs"
                    label="Keep: Collabs"
                  />
                  <ImageModal
                    mode="button"
                    src={keepBestImage}
                    alt="Keep Records"
                    label="Keep: Records"
                  />
                </div>
                <ImageModal
                  mode="button"
                  src={keepLevelsImage}
                  alt="Keep Levels"
                  label="Keep: Levels"
                />
              </div>
            </div>
          ),
          c3: (
            <div className="space-y-3">
              <div>
                <b>"Blind Box" Reveal</b>
                <br />
                Unlocks via triggers (guests/events).
                Silhouettes create suspense and long-term goals.
                <br />
                <b>Low-friction loop:</b> easy repetition shifts
                motivation to "just one more try". “just one more try.
              </div>
              <div className="flex flex-col gap-2 pt-2 border-t border-[#E6D0C3]/50">
                <ImageModal
                  mode="button"
                  src={animalGuestsImage}
                  alt="Guests Collection"
                  label="Game: Guests Book"
                />
                <ImageModal
                  mode="button"
                  src={animalMementosImage}
                  alt="Mementos Collection"
                  label="Game: Mementos"
                />
              </div>
            </div>
          ),
        },
        {
          title: "UX Integration",
          c1: (
            <div className="space-y-3">
              <div>
                <b>Reward feedback</b> appears right after
                completion, strengthening closure.
                <br />
                <b>Challenge entry points</b> show cycle goals &
                progress, nudging return.
                <br />
                <b>Profile/Achievement pages</b> allow review &
                display (cross-device inconsistency can weaken
                continuity).
              </div>
              <div className="pt-2 border-t border-[#E6D0C3]/50">
                <ImageModal
                  mode="button"
                  src={duoProfileImage}
                  alt="Profile Page"
                  label="Profile: Overview"
                />
              </div>
            </div>
          ),
          c2: (
            <>
              <b>Hub:</b> challenge pages show series, rules,
              tracking.
              <br />
              <b>Feedback:</b> strong unlock moment + share
              card.
              <br />
              <b>Display:</b> medal wall for earned vs locked.
            </>
          ),
          c3: (
            <div className="space-y-3">
              <div>
                <b>Collection Board</b>
                <br />
                The Book IS the goal dashboard. Grey
                slots/silhouettes constantly remind user of
                gaps.
              </div>
              <div className="pt-2 border-t border-[#E6D0C3]/50">
                <p className="text-xs mb-2">
                  <b>Surprise Trigger:</b> popup appears
                  automatically when a new guest is served. No
                  manual claim.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <ImageModal
                    mode="button"
                    src={animalPopupRabbit}
                    alt="New Guest Popup"
                    label="Unlock: Common"
                  />
                  <ImageModal
                    mode="button"
                    src={animalPopupPanda}
                    alt="Special Guest Popup"
                    label="Unlock: Special"
                  />
                </div>
              </div>
            </div>
          ),
        },
        {
          title: "My Unique Insights",
          c1: (
            <div className="space-y-3">
              <div>
                <b>
                  Seeing a "super-long progress bar" right after earning a reward
                  turns positive feedback into frustration
                </b>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <ImageModal
                  mode="button"
                  src={duoUnlockImage}
                  alt="Unlock Moment"
                  label="1. Just praised (satisfying)"
                />
                <ImageModal
                  mode="button"
                  src={duoLongBarImage}
                  alt="Long Progress Bar"
                  label="2. Long progress (exhausting)"
                />
              </div>
              <div className="text-xs space-y-2">
                <p>
                  <b>Key Point:</b>{" "}
                  Break "long-term effort" into denser, more predictable small closures
                  to avoid reward gaps.
                </p>
                <p>
                  <b>Identity Narrative:</b> Titles like Early Riser / Sleepwalker
                  provide "life state confirmation" that feels more personal than
                  pure numbers.
                </p>
              </div>
              <div className="pt-3 border-t border-[#E6D0C3]/50">
                <ImageModal
                  mode="button"
                  src={duoIdentityImage}
                  alt="Identity Achievements"
                  label="Identity-based Achievements"
                />
              </div>
            </div>
          ),
          c2: (
            <div className="text-xs space-y-2">
              <b>Aesthetic Collection (Collab Series)</b>
              <br />
              Unified visuals and thematic narrative transform rewards into
              displayable, collectible "visual assets".
            </div>
          ),
          c3: (
            <>
              <b>Collection & Reveal</b>
              <br />
              Low challenge but high retention: silhouettes + scale + small
              surprises.
            </>
          ),
        },
        {
          title: "AI-Assisted Insights",
          c1: <AIAssistedInsightsSection lang="en" />,
          c2: (
            <>
              <b>Iterative refinement</b>
              <br />
              Digital → physical should be “earn first, pay
              later”, with anti-frustration + feasibility
              constraints.
            </>
          ),
          c3: (
            <>
              <b>Distilled mechanics</b>
              <br />
              Collection book + curiosity gap + ethical
              “surprise” (non-gambling).
            </>
          ),
        },
        {
          title: "Tools & Prompts (ChatGPT)",
          c1: <ToolsWorkflowSection lang="en" />,
          colspan: true,
        },
      ],
    },
    flows: {},
    prototype: {
      note: (
        <>
          This prototype demonstrates the{" "}
          <strong>Lite Version</strong> integration.
          <br />
          The “Badge Wall” teaser converts friction into
          anticipation.
        </>
      ),
      mobile: {
        title: "All dishes",
        emptyTitle: "No dishes yet",
        emptyDesc:
          "Start your map with one dish and one honest note.",
        logButton: "Log your first dish",
        errorTitle: "Kitchen's taking a moment",
        errorDesc:
          "We couldn't load your dishes right now. Try again — your dish map will be back in a bit.",
        tryAgain: "Try again",
        stickerTitle: "Badge Wall",
        stickerDescEmpty:
          "Unlock your first stamp with your first log.",
        stickerDescError:
          "Your stickerbook is waiting — stamp it with your next dish.",
        browse: "Browse community picks",
      },
    },
    ui: {
      milestones: "Milestones",
      forYou: "For You",
      tasteProfile: "Taste Profile",
      habits: "Habits",
      explorer: "Explorer",
      mood: "Mood",
      unlockCondition: "Unlock Condition",
    },
    badges: {
      miniFoodChronicler: {
        name: "Mini Food Logger",
        desc: "Milestone: Recorded your first dish",
      },
      dishCollector: {
        name: "Dish Collector",
        desc: "Milestone: Recorded 5 dishes",
      },
      tastingWanderer: {
        name: "Taste Explorer",
        desc: "Milestone: Recorded 10 dishes",
      },
      flavorMaster: {
        name: "Flavor Master",
        desc: "Milestone: Recorded 20 dishes",
      },
      chiliChaser: {
        name: "Chili Chaser",
        desc: "Taste Profile: >40% Spicy dishes recently",
        unlock: "Logged 4+ spicy dishes in last 10 logs",
      },
      sugarHunter: {
        name: "Sugar Hunter",
        desc: "Taste Profile: Sweet tooth detected",
        unlock: "Logged 4+ sweet dishes in last 10 logs",
      },
      afterDarkDiner: {
        name: "After-Dark Diner",
        desc: "Ritual: 3+ late night logs recently",
        unlock: "Logged 3+ dishes between 10PM–3AM",
      },
      hiddenGemHunter: {
        name: "Hidden Gem Hunter",
        desc: "Explorer: Visited 6+ new places recently",
        unlock: "Visited 6+ new places in last 10 logs",
      },
      comfortBowl: {
        name: "Comfort Bowl",
        desc: "Mood: Seeking comfort food",
        unlock: "Logged 3+ comfort meals recently",
      },
      dessertPie: {
        name: "Dessert Pie",
        desc: "Taste Profile: Sweet tooth detected",
        unlock: "Logged 4+ sweet dishes in last 10 logs",
      },
    },
  },

  zh: {
    headerTitle: "Gemmy 设计挑战赛",
    headerSubtitle: "徽章与成就体系分析及原型",
    tabs: {
      analysis: "1. 竞品分析",
      flows: "2. 设计流程",
      prototype: "3. 原型演示",
    },
    analysis: {
      masterMatrix: "竞品对比矩阵",
      dimensions: [
        "维度",
        "Duolingo (语言学习)",
        "Keep (运动健身)",
        "动物餐厅 (休闲游戏)",
      ],
      rows: [
        {
          title: "系统深度",
          c1: (
            <>
              <b>双层体系：</b> 成就（长期）+
              月度/任务徽章（周期性）。
              <br />
              覆盖多种学习行为；部分成就有层级/进阶。
              <br />
              徽章按周期刷新，随时间创造“收集闭环”。
            </>
          ),
          c2: (
            <>
              <b>核心：</b> 挑战徽章/勋章。
              <br />
              限时挑战 + 主题系列（联名/IP）。
              <br />
              徽章常以“未获得灰位”成套呈现，形成收藏册结构。
            </>
          ),
          c3: (
            <>
              <b>超大规模图鉴</b>
              <br />
              核心不是关卡，是超大规模图鉴（客人 +
              纪念物）。“???”剪影天然形成长期目标。
              <br />
              强化“图鉴管理”体验。
            </>
          ),
        },
        {
          title: "核心机制",
          c1: (
            <div className="space-y-3">
              <div>
                <b>成就：</b>{" "}
                通过特定行为/里程碑解锁；部分分层级。
                <br />
                <b>月度/任务徽章：</b>{" "}
                通过周期性任务获得（任务量因人而异）。
              </div>
              <div className="flex flex-col gap-2 pt-2 border-t border-[#E6D0C3]/50">
                <div className="grid grid-cols-2 gap-2">
                  <ImageModal
                    mode="button"
                    src={duoMonthlyImage}
                    alt="Monthly Badges"
                    label="App: Monthly"
                  />
                  <ImageModal
                    mode="button"
                    src={duoAchievementsImage}
                    alt="Achievements"
                    label="App: Achievements"
                  />
                </div>
                <ImageModal
                  mode="button"
                  src={duoWebImage}
                  alt="Web Progress"
                  label="Web: Progress"
                />
              </div>
            </div>
          ),
          c2: (
            <div className="space-y-3">
              <div>
                <b>解锁：</b>{" "}
                指定周期内完成训练/里程碑（规则清晰）。
                <br />
                <b>限时：</b> “错过就没了”的紧迫感。
                <br />
                <b>实体化：</b>{" "}
                达成后可兑换/购买实体奖牌（完成证明）。
              </div>
              <div className="pt-2 border-t border-[#E6D0C3]/50">
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <ImageModal
                    mode="button"
                    src={keepCollabImage}
                    alt="Keep 联名挑战"
                    label="Keep: 联名挑战"
                  />
                  <ImageModal
                    mode="button"
                    src={keepBestImage}
                    alt="Keep 个人最佳"
                    label="Keep: 个人最佳"
                  />
                </div>
                <ImageModal
                  mode="button"
                  src={keepLevelsImage}
                  alt="Keep 运动等级"
                  label="Keep: 运动等级"
                />
              </div>
            </div>
          ),
          c3: (
            <div className="space-y-3">
              <div>
                <b>“盲盒式”揭晓</b>
                <br />
                通过持续经营与触发条件解锁；剪影让解锁像开盲盒。
                <br />
                <b>低摩擦循环：</b>{" "}
                重复成本低，动力转移到“再试一次”。
              </div>
              <div className="flex flex-col gap-2 pt-2 border-t border-[#E6D0C3]/50">
                <ImageModal
                  mode="button"
                  src={animalGuestsImage}
                  alt="Guests Collection"
                  label="Game: Guests Book"
                />
                <ImageModal
                  mode="button"
                  src={animalMementosImage}
                  alt="Mementos Collection"
                  label="Game: Mementos"
                />
              </div>
            </div>
          ),
        },
        {
          title: "UX 整合",
          c1: (
            <div className="space-y-3">
              <div>
                <b>奖励反馈</b>{" "}
                在完成后立即出现，强化“收口时刻”。
                <br />
                <b>挑战入口</b> 显示周期目标与进度，助推回归。
                <br />
                <b>展示页</b>{" "}
                允许回顾与陈列（跨端不一致会削弱连续性）。
              </div>
              <div className="pt-2 border-t border-[#E6D0C3]/50">
                <ImageModal
                  mode="button"
                  src={duoProfileImage}
                  alt="Profile Page"
                  label="Profile: Overview"
                />
              </div>
            </div>
          ),
          c2: (
            <>
              <b>挑战入口：</b> 集中展示系列、规则与进度。
              <br />
              <b>强反馈：</b> 达成后点亮徽章 + 分享卡。
              <br />
              <b>陈列：</b> 勋章墙展示已获得与灰色未获得。
            </>
          ),
          c3: (
            <div className="space-y-3">
              <div>
                <b>图鉴即看板</b>
                <br />
                灰位/剪影持续提醒“还有很多没拿到”。
              </div>
              <div className="pt-2 border-t border-[#E6D0C3]/50">
                <p className="text-xs mb-2">
                  <b>惊喜触发：</b>{" "}
                  接待新客人时自动弹窗，无需手动领取。
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <ImageModal
                    mode="button"
                    src={animalPopupRabbit}
                    alt="New Guest Popup"
                    label="Unlock: Common"
                  />
                  <ImageModal
                    mode="button"
                    src={animalPopupPanda}
                    alt="Special Guest Popup"
                    label="Unlock: Special"
                  />
                </div>
              </div>
            </div>
          ),
        },
        {
          title: "我的独特洞察",
          c1: (
            <div className="space-y-3">
              <div>
                <b>
                  拿到奖励后立刻看到“超长进度条”，正反馈秒变挫败
                </b>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <ImageModal
                  mode="button"
                  src={duoUnlockImage}
                  alt="Unlock Moment"
                  label="1. Just Rewarded (Happy)"
                />
                <ImageModal
                  mode="button"
                  src={duoLongBarImage}
                  alt="Long Progress Bar"
                  label="2. Long Progress (Tired)"
                />
              </div>
              <div className="text-xs space-y-2">
                <p>
                  <b>关键点：</b>{" "}
                  把“长期努力”拆成更密、更可预期的小收口，避免奖励断层。
                </p>
                <p>
                  <b>身份叙事：</b> 像 Early Riser / Sleepwalker
                  这种“生活状态确认”，比纯数值更容易让人产生被看见感。
                </p>
              </div>
              <div className="pt-3 border-t border-[#E6D0C3]/50">
                <ImageModal
                  mode="button"
                  src={duoIdentityImage}
                  alt="Identity Achievements"
                  label="Identity-based Achievements"
                />
              </div>
            </div>
          ),
          c2: (
            <div className="text-xs space-y-2">
              <b>美学收藏（联名套组）</b>
              <br />
              用统一视觉与主题叙事，把奖励变成可展示、可集齐的“视觉资产”。
            </div>
          ),
          c3: (
            <>
              <b>收集与揭晓</b>
              <br />
              低挑战也能留人：剪影 + 规模 + 小惊喜。
            </>
          ),
        },
        {
          title: "AI 辅助洞察",
          c1: <AIAssistedInsightsSection lang="zh" />,
          c2: (
            <>
              <b>虚实结合迭代</b>
              <br />
              “先努力解锁资格，再选择购买实体”，并配合防挫败机制与履约可行性。
            </>
          ),
          c3: (
            <>
              <b>机制收敛</b>
              <br />
              图鉴驱动 + 好奇心缺口 + 非赌博化的惊喜设计。
            </>
          ),
        },
        {
          title: "工具与提示词 (ChatGPT)",
          c1: <ToolsWorkflowSection lang="zh" />,
          colspan: true,
        },
      ],
    },
    prototype: {
      note: (
        <>
          此原型展示 <strong>Lite 版</strong> 的接入方式。
          <br />
          “徽章墙”预告卡把阻力转成期待。
        </>
      ),
      mobile: {
        title: "所有菜品",
        emptyTitle: "还没有记录",
        emptyDesc: "用一道菜 + 一条真实笔记，开启你的地图。",
        logButton: "记录第一道菜",
        errorTitle: "厨房正忙",
        errorDesc:
          "暂时无法加载菜品。请稍后再试，你的美食地图马上回来。",
        tryAgain: "重试",
        stickerTitle: "徽章墙",
        stickerDescEmpty: "记录第一道菜，解锁首枚印章。",
        stickerDescError: "贴纸簿在等你——下一道菜就能盖章。",
        browse: "浏览社区精选",
      },
    },
    ui: {
      milestones: "里程碑",
      forYou: "For You",
      tasteProfile: "口味画像",
      habits: "记录习惯",
      explorer: "探索行为",
      mood: "情绪标签",
      unlockCondition: "解锁条件",
    },
    badges: {
      miniFoodChronicler: {
        name: "Mini Food Logger",
        desc: "里程碑：记录了你的第一道菜",
      },
      dishCollector: {
        name: "Dish Collector",
        desc: "里程碑：记录了 5 道菜",
      },
      tastingWanderer: {
        name: "Taste Explorer",
        desc: "里程碑：记录了 10 道菜",
      },
      flavorMaster: {
        name: "Flavor Master",
        desc: "里程碑：记录了 20 道菜",
      },
      chiliChaser: {
        name: "嗜辣追味者",
        desc: "口味画像：近期 >40% 为辣味",
        unlock: "最近 10 条记录中辣味 ≥ 4",
      },
      sugarHunter: {
        name: "甜味搜集家",
        desc: "口味画像：甜食爱好者",
        unlock: "最近 10 条记录中甜味 ≥ 4",
      },
      afterDarkDiner: {
        name: "深夜食记官",
        desc: "习惯：近期常在深夜记录",
        unlock: "22:00–03:00 记录 ≥ 3",
      },
      hiddenGemHunter: {
        name: "隐藏宝藏猎人",
        desc: "探索：近期打卡了 6+ 新店",
        unlock: "最近 10 条记录中新地点 ≥ 6",
      },
      comfortBowl: {
        name: "治愈碗专家",
        desc: "情绪：治愈系美食偏好",
        unlock: "最近 10 条记录中 Comfort ≥ 3",
      },
      dessertPie: {
        name: "甜点派",
        desc: "口味画像：甜食爱好者",
        unlock: "最近 10 条记录中甜味 ≥ 4",
      },
    },
  },
};

// --- Main App ---
export default function App() {
  const [lang, setLang] = useState<Language>("zh");
  const t = TRANSLATIONS[lang];

  const toggleLang = () =>
    setLang((prev) => (prev === "en" ? "zh" : "en"));

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-slate-800">
      {/* Top Navigation Bar - Gemmy Badge System */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E6D0C3] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#8D6E63] rounded-lg flex items-center justify-center text-white">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none tracking-tight text-[#5D4037]">
                {lang === "zh" ? "Gemmy 徽章系统" : "Gemmy Badge System"}
              </h1>
              <span className="text-[10px] text-[#8D6E63] uppercase tracking-wider font-medium">
                {lang === "zh" ? "设计规范" : "Design Spec"}
              </span>
            </div>
          </div>

          <div className="flex bg-[#F5EBE0] p-1 rounded-full">
            <button 
              onClick={() => setLang("en")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${lang === "en" ? 'bg-white text-[#5D4037] shadow-sm' : 'text-[#8D6E63] hover:text-[#5D4037]'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLang("zh")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${lang === "zh" ? 'bg-white text-[#5D4037] shadow-sm' : 'text-[#8D6E63] hover:text-[#5D4037]'}`}
            >
              中文
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8">

        <Tabs
          defaultValue="analysis"
          className="w-full space-y-8"
        >
          <TabsList className="bg-[#E6D0C3]/30 p-1 rounded-lg w-full md:w-auto overflow-x-auto flex-nowrap justify-start">
            <TabsTrigger
              value="analysis"
              className="data-[state=active]:bg-[#D96D49] data-[state=active]:text-white whitespace-nowrap"
            >
              {t.tabs.analysis}
            </TabsTrigger>
            <TabsTrigger
              value="flows"
              className="data-[state=active]:bg-[#D96D49] data-[state=active]:text-white whitespace-nowrap"
            >
              {t.tabs.flows}
            </TabsTrigger>
            <TabsTrigger
              value="prototype"
              className="data-[state=active]:bg-[#D96D49] data-[state=active]:text-white whitespace-nowrap"
            >
              {t.tabs.prototype}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analysis">
            <CompetitiveAnalysisPage t={t.analysis} />
          </TabsContent>

          <TabsContent value="flows">
            <DesignFlowsPage lang={lang} />
          </TabsContent>

          <TabsContent value="prototype">
            <div className="flex items-center justify-center min-h-[400px] bg-[#FDF8F6]">
              <a 
                href="https://prototype-gallery-sigma.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group text-center p-8 rounded-xl border-2 border-[#D96D49] bg-white hover:bg-[#FFF8F0] transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer"
              >
                <div className="flex items-center justify-center gap-3 mb-2">
                  <Layers className="w-6 h-6 text-[#D96D49]" />
                  <p className="text-lg text-[#D96D49] font-bold">
                    {lang === "zh" ? "原型画廊" : "Prototype Gallery"}
                  </p>
                </div>
                <p className="text-xs text-[#8D6E63]/70 group-hover:text-[#8D6E63] transition-colors">
                  {lang === "zh" ? "点击查看交互原型 →" : "Click to view interactive prototypes →"}
                </p>
              </a>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// --- Pages ---
function CompetitiveAnalysisPage({ t }: { t: any }) {
  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <section>
        <h2 className="text-2xl font-serif font-bold text-[#5D4037] mb-6 border-b border-[#E6D0C3] pb-2">
          {t.masterMatrix}
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#E6D0C3] shadow-sm bg-white">
          <table className="w-full text-sm text-left min-w-[900px]">
            <thead className="bg-[#FDF6F0] text-[#5D4037] font-serif">
              <tr>
                {t.dimensions.map((dim: string, i: number) => (
                  <th
                    key={i}
                    className={`p-4 border-b border-r border-[#E6D0C3] ${i === 0 ? "w-1/6" : "w-[27%]"}`}
                  >
                    {dim}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E6D0C3]">
              {t.rows.map((row: any, i: number) => (
                <TableRow
                  key={i}
                  title={row.title}
                  c1={row.c1}
                  c2={row.c2}
                  c3={row.c3}
                  colspan={row.colspan}
                  bg={
                    i === t.rows.length - 1
                      ? "bg-[#FFF0E5]"
                      : "bg-white"
                  }
                />
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function DesignFlowsPage({ lang }: { lang: "en" | "zh" }) {
  return (
    <div className="w-full animate-in fade-in duration-500">
      <DesignFlowsSpec lang={lang} />
    </div>
  );
}

// --- Prototype Types ---
type BadgeType = "milestone" | "persona";
type BadgeCategory = "taste" | "habit" | "explorer" | "mood";

interface Badge {
  id: string;
  name: string;
  type: BadgeType;
  icon: React.ReactNode;
  description: string;
  color: string;
  category?: BadgeCategory;
  unlockCondition?: string;
}

interface LogEntry {
  tags: string[];
  date: Date;
  isNewPlace: boolean;
  mood?: "comfort" | "celebration" | "neutral";
}

// --- Prototype Page ---
function PrototypePage({
  t,
  badges,
  ui,
}: {
  t: any;
  badges: any;
  ui: any;
}) {
  const [viewState, setViewState] = useState<
    "empty" | "error" | "upload" | "badges"
  >("empty");
  const [activeTab, setActiveTab] = useState<
    "collection" | "profile"
  >("collection");

  const [showToast, setShowToast] = useState(false);
  const [showSheet, setShowSheet] = useState(false);

  // Default to 10 logs (so Persona system can be shown right away)
  const [logCount, setLogCount] = useState(10);
  const [unlockedBadge, setUnlockedBadge] =
    useState<Badge | null>(null);
  const [lastLogTags, setLastLogTags] = useState<string[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [claimedBadges, setClaimedBadges] = useState<string[]>([
    "badge_1",
    "badge_5",
    "badge_10",
    "taste_spicy",
  ]);

  const handleClaimBadge = (id: string) => {
    setClaimedBadges((prev) =>
      prev.includes(id) ? prev : [...prev, id],
    );
  };

  const handleStartLog = () => setViewState("upload");

  const handleFinishLog = (
    tags: string[],
    extraData: {
      isNewPlace: boolean;
      timeType: "now" | "late" | "brunch";
      mood: "neutral" | "comfort" | "celebration";
    } = {
      isNewPlace: false,
      timeType: "now",
      mood: "neutral",
    },
  ) => {
    setViewState("empty");
    setLastLogTags(tags);

    const newLog: LogEntry = {
      tags,
      isNewPlace: extraData.isNewPlace,
      mood: extraData.mood,
      date: new Date(),
    };

    // simulate time choices
    if (extraData.timeType === "late")
      newLog.date.setHours(23, 0, 0, 0);
    if (extraData.timeType === "brunch")
      newLog.date.setHours(11, 0, 0, 0);

    const newLogs = [...logs, newLog];
    setLogs(newLogs);

    const currentCount = logCount + 1;
    setLogCount(currentCount);

    let newBadge: Badge | null = null;

    // Milestones: 1 / 5 / 10 / 20
    if (currentCount === 1) {
      newBadge = {
        id: "badge_1",
        name:
          badges?.miniFoodChronicler?.name ??
          "Mini Food Logger",
        type: "milestone",
        icon: <BookOpen size={28} strokeWidth={1.5} />,
        description:
          badges?.miniFoodChronicler?.desc ??
          "Milestone: Recorded your first dish",
        color: "#D96D49",
      };
    } else if (currentCount === 5) {
      newBadge = {
        id: "badge_5",
        name: badges?.dishCollector?.name ?? "Dish Collector",
        type: "milestone",
        icon: (
          <div className="w-full h-full relative overflow-hidden rounded-lg">
            <ImageWithFallback
              src={badge5LogImage}
              alt="Dish Collector"
              className="w-full h-full object-cover"
            />
          </div>
        ),
        description:
          badges?.dishCollector?.desc ??
          "Milestone: Recorded 5 dishes",
        color: "#F9A825",
      };
    } else if (currentCount === 10) {
      newBadge = {
        id: "badge_10",
        name: badges?.tastingWanderer?.name ?? "Taste Explorer",
        type: "milestone",
        icon: (
          <div className="w-full h-full relative overflow-hidden rounded-lg">
            <ImageWithFallback
              src={badge10LogImage}
              alt="Taste Explorer"
              className="w-full h-full object-cover"
            />
          </div>
        ),
        description:
          badges?.tastingWanderer?.desc ??
          "Milestone: Recorded 10 dishes",
        color: "#43A047",
      };
    } else if (currentCount === 20) {
      newBadge = {
        id: "badge_20",
        name: badges?.flavorMaster?.name ?? "Flavor Master",
        type: "milestone",
        icon: (
          <div className="w-full h-full relative overflow-hidden rounded-lg">
            <ImageWithFallback
              src={badge20LogImage}
              alt="Flavor Master"
              className="w-full h-full object-cover"
            />
          </div>
        ),
        description:
          badges?.flavorMaster?.desc ??
          "Milestone: Recorded 20 dishes",
        color: "#8E24AA",
      };
    }
    // Persona unlock cadence: start at 12, then every 3 logs (12/15/18/21...)
    else if (
      currentCount >= 12 &&
      (currentCount - 12) % 3 === 0
    ) {
      const recent = newLogs.slice(-10);

      const spicyCount = recent.filter((l) =>
        l.tags.includes("Spicy"),
      ).length;
      const sweetCount = recent.filter(
        (l) =>
          l.tags.includes("Sweet") ||
          l.tags.includes("Dessert"),
      ).length;

      const lateNightCount = recent.filter((l) => {
        const h = l.date.getHours();
        return h >= 22 || h <= 3;
      }).length;

      const newPlaceCount = recent.filter(
        (l) => l.isNewPlace,
      ).length;

      if (
        spicyCount >= 4 &&
        !claimedBadges.includes("taste_spicy")
      ) {
        newBadge = {
          id: "taste_spicy",
          name: badges?.chiliChaser?.name ?? "Chili Chaser",
          type: "persona",
          category: "taste",
          icon: (
            <div className="w-full h-full relative overflow-hidden rounded-lg">
              <ImageWithFallback
                src={chiliChaserImage}
                alt="Chili Chaser"
                className="w-full h-full object-cover"
              />
            </div>
          ),
          description:
            badges?.chiliChaser?.desc ??
            "Taste Profile: >40% Spicy dishes recently",
          color: "#E53935",
          unlockCondition:
            badges?.chiliChaser?.unlock ??
            "Logged 4+ spicy dishes in last 10 logs",
        };
      } else if (
        sweetCount >= 4 &&
        !claimedBadges.includes("taste_sweet")
      ) {
        newBadge = {
          id: "taste_sweet",
          name: badges?.sugarHunter?.name ?? "Sugar Hunter",
          type: "persona",
          category: "taste",
          icon: (
            <div className="w-full h-full relative overflow-hidden rounded-lg">
              <ImageWithFallback
                src={dessertPieImage}
                alt="Dessert Pie"
                className="w-full h-full object-cover"
              />
            </div>
          ),
          description:
            badges?.sugarHunter?.desc ??
            "Taste Profile: Sweet tooth detected",
          color: "#EC407A",
          unlockCondition:
            badges?.sugarHunter?.unlock ??
            "Logged 4+ sweet dishes in last 10 logs",
        };
      } else if (
        lateNightCount >= 3 &&
        !claimedBadges.includes("habit_latenight")
      ) {
        newBadge = {
          id: "habit_latenight",
          name:
            badges?.afterDarkDiner?.name ?? "After-Dark Diner",
          type: "persona",
          category: "habit",
          icon: <span className="text-2xl">🌙</span>,
          description:
            badges?.afterDarkDiner?.desc ??
            "Ritual: 3+ late night logs recently",
          color: "#3F51B5",
          unlockCondition:
            badges?.afterDarkDiner?.unlock ??
            "Logged 3+ dishes between 10PM–3AM",
        };
      } else if (
        newPlaceCount >= 6 &&
        !claimedBadges.includes("explorer_new")
      ) {
        newBadge = {
          id: "explorer_new",
          name:
            badges?.hiddenGemHunter?.name ??
            "Hidden Gem Hunter",
          type: "persona",
          category: "explorer",
          icon: <span className="text-2xl">💎</span>,
          description:
            badges?.hiddenGemHunter?.desc ??
            "Explorer: Visited 6+ new places recently",
          color: "#00BCD4",
          unlockCondition:
            badges?.hiddenGemHunter?.unlock ??
            "Visited 6+ new places in last 10 logs",
        };
      } else {
        // mood (use count>=3 as example)
        const comfortCount = recent.filter(
          (l) => l.mood === "comfort",
        ).length;
        if (
          comfortCount >= 3 &&
          !claimedBadges.includes("mood_comfort")
        ) {
          newBadge = {
            id: "mood_comfort",
            name: badges?.comfortBowl?.name ?? "Comfort Bowl",
            type: "persona",
            category: "mood",
            icon: <span className="text-2xl">🍲</span>,
            description:
              badges?.comfortBowl?.desc ??
              "Mood: Seeking comfort food",
            color: "#FF7043",
            unlockCondition:
              badges?.comfortBowl?.unlock ??
              "Logged 3+ comfort meals recently",
          };
        }
      }
    }

    if (newBadge) {
      setUnlockedBadge(newBadge);
      setShowSheet(true);
      setShowToast(true);
      window.setTimeout(() => setShowToast(false), 2500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-8 animate-in fade-in duration-500">
      <div className="mb-6 flex flex-wrap justify-center gap-2 bg-white p-2 rounded-2xl shadow-sm border border-[#E6D0C3] max-w-4xl mx-auto">
        <button
          onClick={() => {
            setViewState("empty");
            setLogCount(0);
          }}
          className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${
            viewState === "empty" && logCount === 0
              ? "bg-[#5D4037] text-white shadow-md"
              : "text-[#8D6E63] hover:bg-[#FDF6F0]"
          }`}
        >
          Reset (0)
        </button>
        <button
          onClick={() => {
            setViewState("empty");
            setLogCount(4);
          }}
          className="px-4 py-2 text-xs rounded-full font-medium transition-all text-[#8D6E63] hover:bg-[#FDF6F0]"
        >
          Skip to 4
        </button>
        <button
          onClick={() => {
            setViewState("empty");
            setLogCount(9);
          }}
          className="px-4 py-2 text-xs rounded-full font-medium transition-all text-[#8D6E63] hover:bg-[#FDF6F0]"
        >
          Skip to 9
        </button>
        <button
          onClick={() => setViewState("error")}
          className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${
            viewState === "error"
              ? "bg-[#5D4037] text-white shadow-md"
              : "text-[#8D6E63] hover:bg-[#FDF6F0]"
          }`}
        >
          Error State
        </button>
        <button
          onClick={() => {
            setViewState("badges");
            setActiveTab("collection");
          }}
          className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${
            viewState === "badges" && activeTab === "collection"
              ? "bg-[#5D4037] text-white shadow-md"
              : "text-[#8D6E63] hover:bg-[#FDF6F0]"
          }`}
        >
          {ui.milestones}
        </button>
        <button
          onClick={() => {
            setViewState("badges");
            setActiveTab("profile");
          }}
          className={`px-4 py-2 text-xs rounded-full font-medium transition-all ${
            viewState === "badges" && activeTab === "profile"
              ? "bg-[#5D4037] text-white shadow-md"
              : "text-[#8D6E63] hover:bg-[#FDF6F0]"
          }`}
        >
          {ui.forYou}
        </button>
        <div className="px-3 flex items-center text-xs text-[#8D6E63] font-mono border-l border-[#E6D0C3]">
          Logs: {logCount}
        </div>
      </div>

      <MobileFrame>
        {viewState !== "upload" && (
          <PrototypeHeader title={t.mobile.title} />
        )}

        <div className="flex-1 overflow-y-auto bg-white relative">
          <PrototypeSuccessToast
            show={showToast}
            badge={unlockedBadge}
            onHide={() => setShowToast(false)}
          />
          <PrototypeBottomSheet
            show={showSheet}
            badge={unlockedBadge}
            onClose={() => setShowSheet(false)}
            onViewBadge={() => {
              setShowSheet(false);
              setViewState("badges");
              setActiveTab("profile");
            }}
          />

          {viewState === "empty" && (
            <PrototypeEmptyState
              t={t.mobile}
              logCount={logCount}
              onLog={handleStartLog}
              onBadgeClick={() => setViewState("badges")}
            />
          )}

          {viewState === "upload" && (
            <PrototypeUploadPage
              t={t.mobile}
              onBack={() => setViewState("empty")}
              onSave={handleFinishLog}
            />
          )}

          {viewState === "error" && (
            <PrototypeErrorState
              t={t.mobile}
              onRetry={() => setViewState("empty")}
            />
          )}

          {viewState === "badges" && (
            <PrototypeBadgeWall
              ui={ui}
              badges={badges}
              logCount={logCount}
              claimedBadges={claimedBadges}
              onClaim={handleClaimBadge}
              onBack={() => setViewState("empty")}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              lastLogTags={lastLogTags}
            />
          )}
        </div>
      </MobileFrame>

      <div className="mt-8 text-center max-w-md text-[#8D6E63] text-sm">
        <p>Current Logs: {logCount}</p>
        <p className="text-xs mt-1 text-[#D96D49]">
          Tip: Log a “Spicy” dish to unlock a Persona badge.
        </p>
      </div>

      <div className="mt-4 max-w-2xl w-full text-center text-xs text-[#8D6E63]">
        {t.note}
      </div>
    </div>
  );
}

// --- Table Row ---
const TableRow = ({
  title,
  c1,
  c2,
  c3,
  colspan,
  bg = "bg-white",
}: {
  title: string;
  c1?: React.ReactNode;
  c2?: React.ReactNode;
  c3?: React.ReactNode;
  colspan?: boolean;
  bg?: string;
}) => {
  return (
    <tr className={bg}>
      <td className="p-4 font-bold text-[#5D4037] align-top border-r border-[#E6D0C3]">
        {title}
      </td>

      {colspan ? (
        <td
          className="p-4 align-top text-[#5D4037] leading-relaxed"
          colSpan={3}
        >
          {c1}
        </td>
      ) : (
        <>
          <td className="p-4 align-top border-r border-[#E6D0C3] text-[#5D4037] leading-relaxed">
            {c1}
          </td>
          <td className="p-4 align-top border-r border-[#E6D0C3] text-[#5D4037] leading-relaxed">
            {c2}
          </td>
          <td className="p-4 align-top text-[#5D4037] leading-relaxed">
            {c3}
          </td>
        </>
      )}
    </tr>
  );
};

// --- Prototype UI Pieces ---
function MobileFrame({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-[360px] rounded-[34px] bg-[#101010] p-[10px] shadow-xl">
      <div className="rounded-[26px] bg-white overflow-hidden h-[720px] flex flex-col">
        {children}
      </div>
    </div>
  );
}

function PrototypeHeader({ title }: { title: string }) {
  return (
    <div className="h-14 px-4 flex items-center justify-between border-b border-[#E6D0C3] bg-white">
      <div className="flex items-center gap-2">
        <Utensils size={18} className="text-[#5D4037]" />
        <span className="font-semibold text-[#5D4037]">
          {title}
        </span>
      </div>
      <div className="flex items-center gap-2 text-[#8D6E63]">
        <MapPin size={18} />
        <Camera size={18} />
      </div>
    </div>
  );
}

function PrototypeEmptyState({
  t,
  logCount,
  onLog,
  onBadgeClick,
}: {
  t: any;
  logCount: number;
  onLog: () => void;
  onBadgeClick: () => void;
}) {
  const hero = emptyStateImage;

  return (
    <div className="p-4">
      <Card className="border-[#E6D0C3] shadow-sm">
        <CardHeader>
          <CardTitle className="text-[#5D4037]">
            {logCount === 0
              ? t.emptyTitle
              : "Your Dishbook is taking shape"}
          </CardTitle>
          <CardDescription className="text-[#8D6E63]">
            {logCount === 0
              ? t.emptyDesc
              : `${logCount} dishes logged — keep going to unlock your next badge.`}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="rounded-xl overflow-hidden border border-[#E6D0C3] bg-[#FDF6F0]">
            <ImageWithFallback
              src={hero}
              alt="Empty state"
              className="w-full h-[220px] object-cover"
            />
          </div>

          <div className="rounded-xl border border-[#E6D0C3] bg-[#FFF0E5] p-3 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-[#5D4037]">
                {t.stickerTitle}
              </div>
              <div className="text-xs text-[#8D6E63]">
                {logCount === 0
                  ? t.stickerDescEmpty
                  : t.stickerDescError}
              </div>
            </div>

            <Button
              variant="outline"
              onClick={onBadgeClick}
              className="border-[#E6D0C3] text-[#5D4037] hover:bg-white"
            >
              View
            </Button>
          </div>
        </CardContent>

        <CardFooter className="flex gap-2">
          <Button
            onClick={onLog}
            className="bg-[#D96D49] hover:bg-[#BF5A38] text-white w-full"
          >
            {logCount === 0 ? t.logButton : "Log another dish"}
          </Button>
          <Button
            variant="outline"
            className="border-[#E6D0C3] text-[#5D4037] hover:bg-[#FDF6F0]"
          >
            {t.browse}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

function PrototypeErrorState({
  t,
  onRetry,
}: {
  t: any;
  onRetry: () => void;
}) {
  return (
    <div className="p-4">
      <Card className="border-[#E6D0C3] shadow-sm">
        <CardHeader>
          <CardTitle className="text-[#5D4037]">
            {t.errorTitle}
          </CardTitle>
          <CardDescription className="text-[#8D6E63]">
            {t.errorDesc}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-xl overflow-hidden border border-[#E6D0C3] bg-[#FDF6F0]">
            <ImageWithFallback
              src={errorStateImage}
              alt="Error state"
              className="w-full h-[220px] object-cover"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={onRetry}
            className="bg-[#D96D49] hover:bg-[#BF5A38] text-white w-full"
          >
            {t.tryAgain}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

function PrototypeUploadPage({
  t,
  onBack,
  onSave,
}: {
  t: any;
  onBack: () => void;
  onSave: (
    tags: string[],
    extra: {
      isNewPlace: boolean;
      timeType: "now" | "late" | "brunch";
      mood: "neutral" | "comfort" | "celebration";
    },
  ) => void;
}) {
  const [dishName, setDishName] = useState("");
  const [note, setNote] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [isNewPlace, setIsNewPlace] = useState(false);
  const [timeType, setTimeType] = useState<
    "now" | "late" | "brunch"
  >("now");
  const [mood, setMood] = useState<
    "neutral" | "comfort" | "celebration"
  >("neutral");

  const toggleTag = (tag: string) =>
    setTags((prev) =>
      prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : [...prev, tag],
    );

  return (
    <div className="h-full flex flex-col">
      <div className="h-14 px-4 flex items-center justify-between border-b border-[#E6D0C3] bg-white">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[#5D4037]"
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-medium">Back</span>
        </button>
        <div className="text-sm font-semibold text-[#5D4037]">
          Log a dish
        </div>
        <div className="w-10" />
      </div>

      <div className="p-4 space-y-4 overflow-y-auto">
        <Card className="border-[#E6D0C3]">
          <CardHeader className="pb-3">
            <CardTitle className="text-[#5D4037] text-base">
              Details
            </CardTitle>
            <CardDescription className="text-[#8D6E63] text-xs">
              Add one honest note to boost data quality.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              value={dishName}
              onChange={(e) => setDishName(e.target.value)}
              placeholder="Dish name"
            />
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="One honest note..."
            />
          </CardContent>
        </Card>

        <Card className="border-[#E6D0C3]">
          <CardHeader className="pb-3">
            <CardTitle className="text-[#5D4037] text-base">
              Tags
            </CardTitle>
            <CardDescription className="text-[#8D6E63] text-xs">
              Try “Spicy” to see persona unlock.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {[
              "Spicy",
              "Sweet",
              "Sour",
              "Bitter",
              "Umami",
              "Dessert",
            ].map((tag) => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-all ${
                  tags.includes(tag)
                    ? "bg-[#D96D49] text-white border-[#D96D49]"
                    : "bg-white text-[#5D4037] border-[#E6D0C3] hover:bg-[#FDF6F0]"
                }`}
              >
                {tag}
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="border-[#E6D0C3]">
          <CardHeader className="pb-3">
            <CardTitle className="text-[#5D4037] text-base">
              Context
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-sm text-[#5D4037]">
                New place
              </div>
              <button
                onClick={() => setIsNewPlace((p) => !p)}
                className={`w-12 h-7 rounded-full border transition-all relative ${
                  isNewPlace
                    ? "bg-[#D96D49] border-[#D96D49]"
                    : "bg-[#FDF6F0] border-[#E6D0C3]"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all ${
                    isNewPlace ? "left-5" : "left-0.5"
                  }`}
                />
              </button>
            </div>

            <div className="text-xs text-[#8D6E63]">
              Time type
            </div>
            <div className="flex gap-2">
              {[
                { id: "now", label: "Now" },
                { id: "late", label: "Late-night" },
                { id: "brunch", label: "Brunch" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setTimeType(opt.id as any)}
                  className={`px-3 py-2 rounded-xl text-xs border transition-all ${
                    timeType === opt.id
                      ? "bg-[#FFF0E5] border-[#D96D49] text-[#5D4037]"
                      : "bg-white border-[#E6D0C3] text-[#8D6E63]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="text-xs text-[#8D6E63]">Mood</div>
            <div className="flex gap-2">
              {[
                { id: "neutral", label: "Neutral" },
                { id: "comfort", label: "Comfort" },
                { id: "celebration", label: "Celebration" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setMood(opt.id as any)}
                  className={`px-3 py-2 rounded-xl text-xs border transition-all ${
                    mood === opt.id
                      ? "bg-[#FFF0E5] border-[#D96D49] text-[#5D4037]"
                      : "bg-white border-[#E6D0C3] text-[#8D6E63]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={() =>
            onSave(tags, { isNewPlace, timeType, mood })
          }
          className="bg-[#D96D49] hover:bg-[#BF5A38] text-white w-full"
        >
          Save
        </Button>

        <div className="text-[11px] text-[#8D6E63]">
          (Prototype) Dish name / note is not persisted — only
          tags/context affect unlock simulation.
        </div>
      </div>
    </div>
  );
}

function PrototypeBadgeWall({
  ui,
  badges,
  logCount,
  claimedBadges,
  onClaim,
  onBack,
  activeTab,
  onTabChange,
  lastLogTags,
}: {
  ui: any;
  badges: any;
  logCount: number;
  claimedBadges: string[];
  onClaim: (id: string) => void;
  onBack: () => void;
  activeTab: "collection" | "profile";
  onTabChange: (t: "collection" | "profile") => void;
  lastLogTags: string[];
}) {
  const milestoneList: Badge[] = [
    {
      id: "badge_1",
      name:
        badges?.miniFoodChronicler?.name ?? "Mini Food Logger",
      type: "milestone",
      icon: (
        <BookOpen
          size={22}
          strokeWidth={1.6}
          className="text-[#5D4037]"
        />
      ),
      description: badges?.miniFoodChronicler?.desc ?? "",
      color: "#D96D49",
    },
    {
      id: "badge_5",
      name: badges?.dishCollector?.name ?? "Dish Collector",
      type: "milestone",
      icon: (
        <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E6D0C3]">
          <ImageWithFallback
            src={badge5LogImage}
            alt="5"
            className="w-full h-full object-cover"
          />
        </div>
      ),
      description: badges?.dishCollector?.desc ?? "",
      color: "#F9A825",
    },
    {
      id: "badge_10",
      name: badges?.tastingWanderer?.name ?? "Taste Explorer",
      type: "milestone",
      icon: (
        <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E6D0C3]">
          <ImageWithFallback
            src={badge10LogImage}
            alt="10"
            className="w-full h-full object-cover"
          />
        </div>
      ),
      description: badges?.tastingWanderer?.desc ?? "",
      color: "#43A047",
    },
    {
      id: "badge_20",
      name: badges?.flavorMaster?.name ?? "Flavor Master",
      type: "milestone",
      icon: (
        <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E6D0C3]">
          <ImageWithFallback
            src={badge20LogImage}
            alt="20"
            className="w-full h-full object-cover"
          />
        </div>
      ),
      description: badges?.flavorMaster?.desc ?? "",
      color: "#8E24AA",
    },
  ];

  const personaList: Badge[] = [
    {
      id: "taste_spicy",
      name: badges?.chiliChaser?.name ?? "Chili Chaser",
      type: "persona",
      category: "taste",
      icon: (
        <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E6D0C3]">
          <ImageWithFallback
            src={chiliChaserImage}
            alt="Chili Chaser"
            className="w-full h-full object-cover"
          />
        </div>
      ),
      description: badges?.chiliChaser?.desc ?? "",
      color: "#E53935",
      unlockCondition: badges?.chiliChaser?.unlock,
    },
    {
      id: "taste_sweet",
      name:
        badges?.dessertPie?.name ??
        badges?.sugarHunter?.name ??
        "Dessert Pie",
      type: "persona",
      category: "taste",
      icon: (
        <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E6D0C3]">
          <ImageWithFallback
            src={dessertPieImage}
            alt="Dessert Pie"
            className="w-full h-full object-cover"
          />
        </div>
      ),
      description:
        badges?.dessertPie?.desc ??
        badges?.sugarHunter?.desc ??
        "",
      color: "#EC407A",
      unlockCondition:
        badges?.dessertPie?.unlock ??
        badges?.sugarHunter?.unlock,
    },
    {
      id: "habit_latenight",
      name: badges?.afterDarkDiner?.name ?? "After-Dark Diner",
      type: "persona",
      category: "habit",
      icon: <span className="text-xl">🌙</span>,
      description: badges?.afterDarkDiner?.desc ?? "",
      color: "#3F51B5",
      unlockCondition: badges?.afterDarkDiner?.unlock,
    },
    {
      id: "explorer_new",
      name:
        badges?.hiddenGemHunter?.name ?? "Hidden Gem Hunter",
      type: "persona",
      category: "explorer",
      icon: <span className="text-xl">💎</span>,
      description: badges?.hiddenGemHunter?.desc ?? "",
      color: "#00BCD4",
      unlockCondition: badges?.hiddenGemHunter?.unlock,
    },
    {
      id: "mood_comfort",
      name: badges?.comfortBowl?.name ?? "Comfort Bowl",
      type: "persona",
      category: "mood",
      icon: <span className="text-xl">🍲</span>,
      description: badges?.comfortBowl?.desc ?? "",
      color: "#FF7043",
      unlockCondition: badges?.comfortBowl?.unlock,
    },
  ];

  const renderBadgeRow = (b: Badge) => {
    const unlocked = claimedBadges.includes(b.id);

    return (
      <button
        key={b.id}
        onClick={() => unlocked && onClaim(b.id)}
        className="w-full text-left flex items-start gap-3 p-3 rounded-xl border border-[#E6D0C3] bg-white hover:bg-[#FDF6F0] transition-all"
      >
        <div className="w-10 h-10 rounded-xl bg-[#FFF0E5] border border-[#E6D0C3] flex items-center justify-center overflow-hidden">
          {unlocked ? (
            b.icon
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#C7B2A6]">
              <Lock size={18} />
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between gap-3">
            <div className="font-semibold text-sm text-[#5D4037]">
              {b.name}
            </div>
            {unlocked ? (
              <span className="inline-flex items-center gap-1 text-xs text-[#2E7D32]">
                <CheckCircle2 size={14} /> Unlocked
              </span>
            ) : (
              <span className="text-xs text-[#8D6E63]">
                Locked
              </span>
            )}
          </div>

          <div className="text-xs text-[#8D6E63] mt-0.5">
            {b.description}
          </div>

          {b.unlockCondition && (
            <div className="text-[11px] text-[#8D6E63] mt-2">
              <b>{ui.unlockCondition}:</b> {b.unlockCondition}
            </div>
          )}
        </div>
      </button>
    );
  };

  return (
    <div className="h-full flex flex-col">
      <div className="h-14 px-4 flex items-center justify-between border-b border-[#E6D0C3] bg-white">
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[#5D4037]"
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-medium">Back</span>
        </button>
        <div className="text-sm font-semibold text-[#5D4037]">
          Badge Wall
        </div>
        <div className="w-10" />
      </div>

      <div className="p-3">
        <div className="flex gap-2 bg-[#FDF6F0] border border-[#E6D0C3] p-1 rounded-xl">
          <button
            onClick={() => onTabChange("collection")}
            className={`flex-1 py-2 text-xs rounded-lg font-semibold transition-all ${
              activeTab === "collection"
                ? "bg-[#D96D49] text-white"
                : "text-[#5D4037]"
            }`}
          >
            {ui.milestones}
          </button>
          <button
            onClick={() => onTabChange("profile")}
            className={`flex-1 py-2 text-xs rounded-lg font-semibold transition-all ${
              activeTab === "profile"
                ? "bg-[#D96D49] text-white"
                : "text-[#5D4037]"
            }`}
          >
            {ui.forYou}
          </button>
        </div>
      </div>

      <div className="px-4 pb-2 text-xs text-[#8D6E63]">
        Logs: <b className="text-[#5D4037]">{logCount}</b>
        {lastLogTags.length > 0 && (
          <>
            {" "}
            · Last tags:{" "}
            <b className="text-[#5D4037]">
              {lastLogTags.join(", ")}
            </b>
          </>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 pt-2 space-y-3">
        {activeTab === "collection" ? (
          <>
            <div className="text-sm font-semibold text-[#5D4037]">
              {ui.milestones}
            </div>
            <div className="space-y-2">
              {milestoneList.map(renderBadgeRow)}
            </div>
          </>
        ) : (
          <>
            <div className="text-sm font-semibold text-[#5D4037]">
              {ui.tasteProfile}
            </div>
            <div className="space-y-2">
              {personaList
                .filter((p) => p.category === "taste")
                .map(renderBadgeRow)}
            </div>

            <div className="text-sm font-semibold text-[#5D4037] pt-3">
              {ui.habits}
            </div>
            <div className="space-y-2">
              {personaList
                .filter((p) => p.category === "habit")
                .map(renderBadgeRow)}
            </div>

            <div className="text-sm font-semibold text-[#5D4037] pt-3">
              {ui.explorer}
            </div>
            <div className="space-y-2">
              {personaList
                .filter((p) => p.category === "explorer")
                .map(renderBadgeRow)}
            </div>

            <div className="text-sm font-semibold text-[#5D4037] pt-3">
              {ui.mood}
            </div>
            <div className="space-y-2">
              {personaList
                .filter((p) => p.category === "mood")
                .map(renderBadgeRow)}
            </div>

            <div className="rounded-xl border border-[#E6D0C3] bg-[#FFF0E5] p-3 mt-3">
              <div className="flex items-center gap-2 text-[#5D4037] font-semibold text-sm">
                <Sparkles size={16} /> UI rule
              </div>
              <div className="text-xs text-[#8D6E63] mt-1">
                No long progress bars — counters only (e.g.,
                “Spicy 3/4” or “1 more needed”).
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function PrototypeSuccessToast({
  show,
  badge,
  onHide,
}: {
  show: boolean;
  badge: Badge | null;
  onHide: () => void;
}) {
  return (
    <AnimatePresence>
      {show && badge && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="absolute top-3 left-1/2 -translate-x-1/2 z-40 w-[92%]"
        >
          <div className="rounded-xl border border-[#E6D0C3] bg-white shadow-md px-3 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#FFF0E5] border border-[#E6D0C3] flex items-center justify-center overflow-hidden">
                {badge.icon}
              </div>
              <div>
                <div className="text-sm font-semibold text-[#5D4037]">
                  Badge Unlocked
                </div>
                <div className="text-xs text-[#8D6E63]">
                  {badge.name}
                </div>
              </div>
            </div>
            <button
              onClick={onHide}
              className="text-[#8D6E63] hover:text-[#5D4037]"
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function PrototypeBottomSheet({
  show,
  badge,
  onClose,
  onViewBadge,
}: {
  show: boolean;
  badge: Badge | null;
  onClose: () => void;
  onViewBadge: () => void;
}) {
  return (
    <AnimatePresence>
      {show && badge && (
        <>
          <motion.div
            className="absolute inset-0 bg-black/20 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="absolute left-0 right-0 bottom-0 z-50 bg-white rounded-t-2xl border-t border-[#E6D0C3] shadow-xl p-4"
            initial={{ y: 280 }}
            animate={{ y: 0 }}
            exit={{ y: 280 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 26,
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FFF0E5] border border-[#E6D0C3] flex items-center justify-center overflow-hidden">
                  {badge.icon}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#5D4037]">
                    Badge Unlocked
                  </div>
                  <div className="text-base font-bold text-[#5D4037]">
                    {badge.name}
                  </div>
                  <div className="text-xs text-[#8D6E63] mt-1">
                    {badge.description}
                  </div>
                  {badge.unlockCondition && (
                    <div className="text-[11px] text-[#8D6E63] mt-2">
                      <b>Reason:</b> {badge.unlockCondition}
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={onClose}
                className="text-[#8D6E63] hover:text-[#5D4037]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 flex gap-2">
              <Button
                onClick={onViewBadge}
                className="bg-[#D96D49] hover:bg-[#BF5A38] text-white w-full"
              >
                View badge
              </Button>
              <Button
                variant="outline"
                onClick={onClose}
                className="border-[#E6D0C3] text-[#5D4037] w-full hover:bg-[#FDF6F0]"
              >
                Keep logging
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}