import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, User, Map as MapIcon, AlertCircle, CheckCircle2, 
  Lock, Layout, Home, PlusCircle, Award, 
  Activity, Smile, Utensils, Moon, Sun, Coffee, Flame, Droplets, Citrus,
  ChefHat, Heart, Zap, Search, AlertTriangle, ArrowRight,
  GitMerge, HelpCircle, Bot, Globe, Ticket, Store, ShieldCheck, Tag, Gift,
  Layers, Lightbulb, Compass, Sprout, BookOpen, Users, TreeDeciduous, BrainCircuit
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { StrategyContentCN, StrategyContentEN } from './StrategyContent';

// --- Text Content Definitions ---

const CONTENT = {
  en: {
    nav: {
      title: "Gemmy Badge System",
      tag: "System Design",
      partA: "Part A: Lite",
      partB: "Part B: Heavy",
      partC: "Part C: O2O",
      strategy: "Strategy"
    },
    partA: {
      title: "Part A — Lite Version",
      desc: "Focus: Effortless habit building. Milestone thresholds + Persona identity.",
      tabs: ["IA Structure", "User Flow", "Milestone", "Persona", "Integration"],
      ia: {
        title: "Information Architecture (Lite)",
        desc: "Bottom navigation structure and Badges hierarchy.",
        home: "Home",
        homeDesc: "All Dishes",
        log: "Log",
        logDesc: "Record Dish",
        badges: "Badges",
        badgesDesc: "Milestone & Persona Hub"
      },
      flow: {
        title: "User Flow (Core Loop)",
        desc: "Habit loop linking directly to Milestone & Persona systems.",
        steps: [
          { step: "1", title: "Log Dish", desc: "User uploads photo." },
          { step: "2", title: "System Check", desc: "Validate & Upload." },
          { step: "3", title: "Analysis", desc: "Check Counts (A) & Tags (B)." },
          { step: "4", title: "Reward", desc: "Unlock Milestone (A) or Persona (B)." }
        ],
        branches: {
          error: "Error: Upload Fail / Not Food -> Toast 'Try Again'",
          rewardA: "Reward A (Milestone System): Triggers at 1, 5, 10, 20 logs. (See Milestone Tab)",
          rewardB: "Reward B (Persona System): Triggers via Taste, Habits, Explore, Mood. (See Persona Tab)"
        }
      },
      milestone: {
        title: "Milestone System",
        desc: "Purpose: Low friction rewards to build logging habits.",
        triggerTitle: "Trigger Mechanism",
        triggerDesc: "Unlocks immediately upon 'Submit Success' when log count reaches threshold.",
        levels: [
          { count: "1", label: "Food Logger", sub: "Onboarding" },
          { count: "5", label: "Dish Collector", sub: "Start Collecting" },
          { count: "10", label: "Taste Explorer", sub: "Start Exploring" },
          { count: "20", label: "Flavor Master", sub: "Mastery" }
        ]
      },
      persona: {
        title: "Persona System",
        desc: "Unlocks after 10 cumulative logs. Tracks Taste, Habits, Exploration, Mood.",
        sections: [
          {
            title: "A) Taste Profile",
            badges: [
              { name: "Chili Chaser", rule: "Spicy ≥ 7" },
              { name: "Sweet Seeker", rule: "Sweet ≥ 7" },
              { name: "Sour Tracker", rule: "Sour ≥ 7" },
              { name: "Bitter Believer", rule: "Bitter ≥ 7" },
              { name: "Umami Magnet", rule: "Umami ≥ 7" }
            ]
          },
          {
            title: "B) Habits",
            badges: [
              { name: "After-Dark Logger", rule: "22:00–03:00 ≥ 7" },
              { name: "Weekend Bruncher", rule: "Sat/Sun 10-14h ≥ 7" }
            ]
          },
          {
            title: "C) Exploration",
            badges: [
              { name: "Hidden Gem Hunter", rule: "New Place ≥ 3" },
              { name: "Signature Regular", rule: "Visit/Dish ≥ 3" }
            ]
          },
          {
            title: "D) Mood",
            badges: [
              { name: "Comfort Bowl", rule: "Comfort ≥ 7" },
              { name: "Cheers Worthy", rule: "Celebration ≥ 7" }
            ]
          }
        ]
      },
      integration: {
        title: "Integration Points",
        desc: "Embedding badges into the core flow.",
        points: [
          { title: "Home", text: "Uses 'Next Goal' as a persistent, lightweight reminder." },
          { title: "Log Success", text: "Instant gratification popup binding effort to reward." },
          { title: "Badges Hub", text: "Centralized place for progress, avoiding home overload." }
        ]
      }
    },
    partB: {
      title: "Part B — Heavy Version",
      desc: "Focus: Collection, Exploration, and Safe Social.",
      tabs: ["Heavy IA", "World Cuisines", "City Drops", "Safe Social"],
      ia: {
        title: "Heavy IA Expansion",
        desc: "Extending the Badges hub into 4 distinct modules.",
        modules: ["Milestone", "Persona", "World Cuisines", "City Drops"]
      },
      collection: {
        title: "World Cuisines",
        desc: "Goal: Collect National Dishes (e.g., Ramen, Tacos).",
        structure: "Header: World Cuisines / Filters: Continents / Grid: Country Cards",
        cardUnseen: "Unseen: Silhouette + 'Log to unlock'",
        cardSeen: "Seen: Flag + Log Count",
        cuisineRule: "Identification: AI Suggestion (System offers 3 options -> User confirms).",
        note: "Curiosity Gap: Silhouettes make users ask 'What am I missing?' (Note: Using simple icons for now, illustrations planned for later)."
      },
      collabs: {
        title: "City Drops",
        desc: "Periodic exploration events. Weak ranking, strong style.",
        demo: {
          title: "Tokyo Drop 🇯🇵",
          sub: "Limited Time City Menu",
          progress: "Exploration Progress",
          cta: "View Partner Venues"
        }
      },
      social: {
        title: "Safe Social (Heavy)",
        desc: "",
        principles: [
          { title: "No Competition", desc: "No rankings/points/streaks. Focus on 'Style & Inspiration'." },
          { title: "Discovery Stream", desc: "Replace 'Charts' with 'Trending Dishes / What's Popular' (Card Stream)." },
          { title: "Discovery First", desc: "User logs are public to help others find good food." }
        ],
        identity: {
          title: "Identity & Vibes",
          desc: "Fun nicknames + Persona Icons (Top 1-3).",
          examples: ["Spicy enough to cry", "Sweet-tooth patrol"]
        },
        community: {
          title: "Persona Community",
          entry: "Badges -> Persona -> Click Icon -> Community Feed",
          content: "Feed of logs from users with the same Persona (e.g., Chili Chasers).",
          goal: "Find 'Tribe' inspiration, not compare stats."
        },
        interaction: {
          title: "Light Interaction",
          methods: ["Collect", "Want to Eat", "Same Vibe"],
          anti: "No User Status wars. Focus on 'Trending Picks' & 'Hidden Gems' (Unranked)."
        },
        privacy: {
          title: "Safety & Privacy",
          points: ["'Only Me' Toggle", "Profile Privacy: Public / Friends / Private (Default Public)", "Feed Deduplication", "City-level Location Default"]
        }
      }
    },
    partC: {
      title: "Part C — Innovation (Physical Collectibles)",
      desc: "Popular dishes/restaurants are transformed into themed fridge magnets (monthly releases).",
      tabs: ["Digital Magnets", "Offline Redemption Flow", "Anti-Gaming & Trade-offs"],
      magnets: {
        title: "Digital Fridge Magnet UI",
        desc: "Skeuomorphic design: transform badges into tactile magnets.",
        states: [
          { state: "Locked", desc: "Silhouette magnet (dark outline)" },
          { state: "Unlocked", desc: "Colorful magnet (subtle depth + soft shadow + highlight)" }
        ],
        view: "Feature: Fridge View - Drag & arrange your personal display wall.",
        note: "Turns digital badges into lifestyle collectibles that align with food memories. (Note: Currently using simple icons; 3D skeuomorphic illustrations planned for future updates)"
      },
      flow: {
        title: "Monthly Themed Magnets → Offline Redemption",
        desc: "Gemmy uses deduplicated authentic records to select trending dishes/venues for monthly magnet series.",
        steps: [
          "1. Gemmy selects trending dishes/venues based on deduplicated data",
          "2. Users who log that dish/venue during campaign period gain redemption eligibility",
          "3. System generates one-time redemption code (time-limited validity)",
          "4. Show code at venue → Staff scans & validates → Receive physical magnet",
          "5. App syncs to show 'Physical Owned' status"
        ],
        merchant: "Merchant side (minimal): Scan code for validation success/failure (optional inventory management).",
        community: "'Magnet Collection' community topic: For sharing collections, not competing for rankings."
      },
      antiGaming: {
        title: "Trade-off (Anti-Gaming Strategy)",
        risk: "Incentive distortion: users gaming ratings/votes for redemption.",
        solution: "Solution: Partner selection based on authentic deduplicated data; redemption eligibility only via genuine logs + in-person redemption.",
        voting: "If voting retained: Used for next cycle reference only, doesn't affect current redemption.",
        focus: "Motivation shift: From gaming ratings/competition back to authentic visits + commemorative collecting."
      }
    },
    strategy: {
      title: "Comprehensive Strategy & Trade-offs",
      subtitle: "Strategy & Trade-offs",
      overview: {
        title: "Overall Strategy: Let Motivation Naturally Upgrade by Stage",
        desc: "Gemmy's badge/achievement system doesn't aim for \"everything at once\" from the start, but rather lets user motivation evolve progressively based on usage depth:",
        flow: "Lite builds recording habits first → Heavy extends interest with collections & timed exploration → Social provides peer inspiration through identity & vibe → O2O closes the loop with physical collectibles (optional).",
        principles: [
          "Don't Interrupt Core Flow (Recording Experience First)",
          "Identity > Ranking (No Toxic Competition)",
          "Optional Enhancement (Offline Loop Doesn't Hijack Product)",
          "Anti-Gaming Priority (Incentives Don't Distort Ecosystem)"
        ]
      },
      roadmap: [
        {
          stage: "Stage 1",
          part: "Part A",
          name: "Utility Phase (Lite)",
          icon: "Sprout",
          goal: "Make users \"willing to log & logging smooth\". Turn recording into a natural action, not a burden.",
          mechanisms: [
            {
              title: "Milestone Badges (1 / 5 / 10 / 20)",
              desc: "Build habits with extremely low-barrier positive feedback."
            },
            {
              title: "Persona System (Lightweight Identity)",
              desc: "Unlocks after 10 cumulative logs, generates profile based on 4 dimensions (Taste / Habits / Exploration / Mood), giving users a sense of \"being seen by the system\" without requiring complex rule learning."
            },
            {
              title: "No Core Flow Interruption",
              desc: "Rewards appear at \"log completion\" moment, not during the logging process."
            }
          ],
          tradeoffs: [
            {
              title: "Low Barrier vs Delayed Personalization",
              desc: "Persona unlocks \"after 10 logs\" means first 1-9 logs rely mainly on Milestone feedback. This avoids overwhelming new users with \"tag systems + rule explanations\", ensuring smooth logging & retention first; the trade-off is delayed personalization gratification, but aligns better with \"habit first, depth later\" approach."
            },
            {
              title: "Rule Stability vs Coverage (Trigger Rate)",
              desc: "Most Taste/Habits/Mood badges use strong thresholds (e.g., ≥7), which creates more stable personas resembling real habit accumulation, not fluctuating from 1-2 occurrences; the trade-off is fewer triggers, some users may feel \"why haven't I formed a profile yet\". To reduce frustration, Lite can add light hints like \"1 more to go\", but shouldn't guide users to artificially change behavior for badges."
            },
            {
              title: "Lightweight Presentation vs Explainability",
              desc: "Lite's Persona focuses on \"result display\" (what kind of foodie you are), with explanation details available in secondary screens, avoiding too much info in the main path; the trade-off is some users may not know \"why didn't I unlock/how to unlock\", but overall experience is cleaner and less interruptive."
            }
          ]
        },
        {
          stage: "Stage 2",
          part: "Part B",
          name: "Collection Phase (Heavy)",
          icon: "BookOpen",
          goal: "Upgrade motivation from \"how much I logged\" to \"what am I missing, what do I want to complete\". Extend interest through collection & exploration.",
          mechanisms: [
            {
              title: "1) World Cuisines Collection",
              desc: "Goal: Collect representative dishes from each country (e.g., Japan-Sushi, Mexico-Tacos).\nStructure: Title / Continent Filters / Country Card Grid.\n• Locked: Silhouette + \"Log a dish to unlock\"\n• Unlocked: Flag + Log Count\n• Rule (Attribution): AI-assisted confirmation (System suggests 3 options → User confirms)"
            },
            {
              title: "2) City Drops (Collab Events)",
              desc: "Periodic exploration events: Weak ranking, strong style\nExample: Tokyo Drop (Limited-time city menu)\n• Exploration Progress: 3/10\n• View partner venues (sets up future O2O, not mandatory)"
            }
          ],
          tradeoffs: [
            {
              title: "Exploration Drive vs Entry Burden",
              desc: "Collections & events significantly boost mid-term retention (completion, collection, limited-time), but bring more entry points & information. The solution isn't to make content \"less\", but structure \"clearer\": use continent filters + country grid + progress indicators, letting users quickly know \"where I am, what's next\" even in complex systems."
            },
            {
              title: "Curiosity Gap vs Visual Asset Cost",
              desc: "Silhouette mechanism creates \"what am I missing\" curiosity gap, but it's more sensitive to visual quality: if using simple icons, silhouette appeal drops. Heavy's strategy: mechanism first (silhouette/unlock/progress), visual assets upgrade gradually (beautiful illustrations/realistic materials), avoiding delays from pursuing \"perfect art\"."
            },
            {
              title: "Accurate Attribution vs Interaction Cost (AI 3-Choice Confirmation)",
              desc: "Pure AI auto-attribution can misidentify, directly harming collection credibility & experience; thus using \"AI suggests 3 options → User confirms\" improves accuracy & control. Trade-off is one extra interaction step, so it should appear \"when uncertain\", controlled through default suggestion/one-click confirmation to minimize friction."
            }
          ]
        },
        {
          stage: "Stage 3",
          part: "Part B",
          name: "Community Phase (Social)",
          icon: "Users",
          goal: "Social \"interesting but not competitive\": Compare style not scores, users come here for \"peer inspiration\", not to beat others.",
          mechanisms: [
            {
              title: "1) Safe Social (No-Pressure Social)",
              desc: "• No user leaderboards (Who is best)\n• Use \"Trending Dishes / What Everyone's Eating\" instead of popularity charts: unranked card feed (for discovery, not comparison)"
            },
            {
              title: "2) Identity & Vibe",
              desc: "Fun nicknames + Top Persona icon display\nExamples: Spicy enough to cry / Sweet-tooth patrol"
            },
            {
              title: "3) Persona Community (Tribe Belonging)",
              desc: "• Entry: Badges → Persona → Click icon → Enter peer community\n• Content: Public logs from same-Persona users (photos/dishes/short reviews)\n• Light Interaction (Low pressure): Save / Want Same Dish / Same Vibe\n• Avoid Personal Showing Off: Focus on \"Trending Picks\" & \"Hidden Gems\" (unranked display)"
            },
            {
              title: "4) Safety & Privacy (Guardrails)",
              desc: "• Individual post privacy toggle\n• Account-level privacy: Public / Friends / Private (Default Public)\n• Feed deduplication & throttling (avoid spam & noise)\n• Location defaults to city-level (reduce sensitive location risk)"
            }
          ],
          tradeoffs: [
            {
              title: "Discovery Efficiency vs Social Pressure",
              desc: "Leaderboards bring strong stimulus but turn social into comparison & toxic competition. Gemmy chooses \"unranked Trending\" to improve discovery while using light interactions to reduce social pressure. Trade-off is losing \"clear #1\" stimulus, thus needing content quality (dedup/throttle/themed cards) to support browsability & engagement."
            },
            {
              title: "Default Public vs Privacy Safety",
              desc: "Default public ensures community supply & activity, but raises privacy concerns, so must provide \"individual privacy + account-level privacy + city-level location\" as combined brakes. The trade-off: sacrifice some \"sharing freedom\" for long-term trust & sustainable community atmosphere."
            },
            {
              title: "Peer Inspiration vs Showing Off Risk",
              desc: "Persona community aims for \"peer inspiration\", interaction design deliberately restrained (save/want same/same vibe), avoiding high-pressure self-presentation. Trade-off is potentially slower relationship growth, but more stable and less likely to degrade into showing-off scene."
            }
          ]
        },
        {
          stage: "Stage 4",
          part: "Part C",
          name: "Closed Loop (O2O, Optional)",
          icon: "Gift",
          goal: "Offline redemption is optional enhancement, not tying product to offline costs. Turn digital badges into \"life collectibles\", making logging more memorable.",
          mechanisms: [
            {
              title: "Digital Fridge Magnets (Fridge Magnet UI)",
              desc: "Skeuomorphic design: Turn badges into dimensional magnets\n• Locked: Silhouette magnet (dark outline)\n• Unlocked: Colorful magnet (light thickness + soft shadow + subtle highlight)\n• Feature: Fridge View (draggable personal display wall)"
            },
            {
              title: "Offline Redemption Flow (Shortest Loop)",
              desc: "1. Gemmy selects monthly trending dishes/restaurants based on deduplicated real log data\n2. Users log that dish/restaurant during event period → Get \"redeemable\" status\n3. Generate one-time redemption code (time-limited)\n4. Show at restaurant → Staff scans code → Receive physical fridge magnet\n5. App syncs \"physical owned\" status"
            },
            {
              title: "Merchant Side (Lightest)",
              desc: "Scan code redemption success/failure (optional inventory management)"
            },
            {
              title: "Community Topics (No Rankings)",
              desc: "\"Show Off Magnets / This Month's Collab\"\nEncourage sharing collections & stories, not competing who's stronger"
            }
          ],
          tradeoffs: [
            {
              title: "Business Pull vs Not Hijacking Core Experience",
              desc: "O2O brings exposure, in-store redemption & partnership revenue, but offline chain is heavier (stores, inventory, redemption). Must maintain \"optional enhancement\": doesn't affect core logging flow, only light hints when qualified; otherwise product gets reverse-hijacked by offline costs."
            },
            {
              title: "Strong Incentive vs Incentive Distortion (Gaming Risk)",
              desc: "Physical rewards naturally risk motivation distortion (fake ratings/votes/check-ins for redemption). Gemmy's strategy: decouple benefits from \"manipulable subjective ratings\", return to \"real logging + in-store redemption\". Trade-off is losing short-term rating-driven stimulus, but gaining long-term authenticity & healthier ecosystem."
            },
            {
              title: "Participation Barrier vs Frustration Safety Net",
              desc: "In-store redemption means not everyone can complete redemption, thus must provide \"digital assets permanently retained\" safety net: users won't feel effort wasted even without redemption. Physical is bonus, digital is main asset."
            }
          ]
        }
      ],
      guardrails: {
        title: "Guardrails (Anti-Gaming & Ecosystem Boundaries | Shortest Answer to Risks)",
        items: [
          "Redemption eligibility = Real logging + In-store redemption (No forced ratings)",
          "If voting retained: Only for next period reference (No immediate benefits)",
          "Digital assets permanently retained (No frustration from unable redemption)",
          "Boundary: Reject Pay-to-Win, insist on real consumption"
        ]
      },
      ai: {
        title: "AI Co-Creation (AI Integration)",
        items: [
          "Division: Designer = Soul (Visuals/Concepts), AI = Brain (Logic/Rule structuring)",
          "Process: Designer proposes initial idea → Multi-round Brainstorm → Designer selects & finalizes",
          "Attribution: Core gameplay & value judgments led by designer, AI used to refine details, complete rules & landing architecture (ensuring feasibility & explainability)"
        ]
      }
    }
  },
  cn: {
    nav: {
      title: "Gemmy 徽章系统",
      tag: "系统设计",
      partA: "Part A: Lite (习惯)",
      partB: "Part B: Heavy (图鉴)",
      partC: "Part C — 创新 (实物兑换)",
      strategy: "Strategy (策略)"
    },
    partA: {
      title: "Part A — Lite 版本",
      subtitle: "轻松养成记录习惯",
      desc: "核心目标：轻松建立记录习惯。里程碑阈值 + 人设身份认证。",
      tabs: ["信息架构", "用户流程", "里程碑", "人设系统", "嵌入点"],
      ia: {
        title: "信息架构 (Lite)",
        desc: "底部导航结构与徽章层级。",
        home: "首页 (Home)",
        homeDesc: "所有菜品",
        log: "记录 (Log)",
        logDesc: "拍摄/上传",
        badges: "徽章 (Badges)",
        badgesDesc: "里程碑与人设入口"
      },
      flow: {
        title: "用户流程 (User Flow)",
        desc: "关联至里程碑与人设系统的完整回路。",
        steps: [
          { step: "1", title: "记录菜品", desc: "上传照片/打标签。" },
          { step: "2", title: "系统校验", desc: "上传 & 识别。" },
          { step: "3", title: "规则判定", desc: "校验次数(A) & 标签(B)。" },
          { step: "4", title: "解锁奖励", desc: "发放里程碑(A) 或 人设(B)。" }
        ],
        branches: {
          error: "异常分支：上传失败 / 非食物 -> Toast 提示 '请重试'",
          rewardA: "奖励 A (里程碑系统)：基于累计次数 (1, 5, 10, 20)。详见 'Milestone' 页。",
          rewardB: "奖励 B (人设系统)：基于四大维度 (口味/习惯/探索/情绪)。详见 'Persona' 页。"
        }
      },
      milestone: {
        title: "里程碑体系",
        desc: "目标：通过低门槛奖励建立记录习惯。",
        triggerTitle: "触发机制",
        triggerDesc: "达到记录次数阈值后，在「提交成功」时立即解锁并弹窗。",
        levels: [
          { count: "1", label: "小小食记官", sub: "入职" },
          { count: "5", label: "菜品收藏家", sub: "开始收集" },
          { count: "10", label: "味觉探索者", sub: "开始探索" },
          { count: "20", label: "风味大师", sub: "形成风格" }
        ]
      },
      persona: {
        title: "人设系统 (Persona System)",
        desc: "累计 10 次记录后开启。基于四大维度生成专属食客画像。",
        sections: [
          {
            title: "A) 口味倾向 (Taste)",
            badges: [
              { name: "Chili Chaser (寻辣)", rule: "Spicy ≥ 7" },
              { name: "Sweet Seeker (嗜甜)", rule: "Sweet ≥ 7" },
              { name: "Sour Tracker (追酸)", rule: "Sour ≥ 7" },
              { name: "Bitter Believer (苦味)", rule: "Bitter ≥ 7" },
              { name: "Umami Magnet (味)", rule: "Umami ≥ 7" }
            ]
          },
          {
            title: "B) 记录习惯 (Habits)",
            badges: [
              { name: "After-Dark (深夜)", rule: "22:00–03:00 ≥ 7" },
              { name: "Bruncher (早午餐)", rule: "周末 10-14h ≥ 7" }
            ]
          },
          {
            title: "C) 探索行为 (Exploration)",
            badges: [
              { name: "Hidden Gem (探店)", rule: "新店 ≥ 3" },
              { name: "Regular (常客)", rule: "复购/同菜 ≥ 3" }
            ]
          },
          {
            title: "D) 情绪标签 (Mood)",
            badges: [
              { name: "Comfort Bowl (治愈)", rule: "Comfort ≥ 7" },
              { name: "Cheers Worthy (庆贺)", rule: "Celebration ≥ 7" }
            ]
          }
        ]
      },
      integration: {
        title: "嵌入点策略",
        desc: "将徽章系统自然融入核心流程。",
        points: [
          { title: "首页", text: "利用「下一目标」作为常驻轻量提示，不打断浏览。" },
          { title: "记录成功页", text: "即时满足，将「努力」与「奖励」瞬间绑定。" },
          { title: "徽章中心", text: "集中展示进度与规则，避免主页信息过载。" }
        ]
      }
    },
    partB: {
      title: "Part B — Heavy 版本 (收集与社交)",
      desc: "核心目标：图鉴收集 + 强风格社区 (Safe Social)。",
      tabs: ["扩展架构", "世界图鉴", "城市联名", "风格社区"],
      ia: {
        title: "Heavy 扩展架构",
        desc: "将徽章中心扩展为 4 个独立模块。",
        modules: ["里程碑 (Milestone)", "人设 (Persona)", "世界图鉴 (World Cuisines)", "城市联名 (City Drops)"]
      },
      collection: {
        title: "世界图鉴 (World Cuisines)",
        desc: "目标：收集各国代表菜系（如：日本-寿司，墨西哥-Tacos）。",
        structure: "结构：标题 / 筛选（大洲） / 国家卡片网格",
        cardUnseen: "未点亮：剪影 + 「记录一道菜以点亮」",
        cardSeen: "已点亮：国旗 + 记录次数",
        cuisineRule: "归属判定：采用 AI 辅助确认 (系统推荐 3 个选项 -> 用户点击确认)。",
        note: "好奇心缺口：剪影让用户好奇「我缺什么。(：目前UI暂时使单Icon，后期规划使用精美插画)。"
      },
      collabs: {
        title: "城市联名 (City Drops)",
        desc: "周期性探索活动。弱排名，强风格。",
        demo: {
          title: "Tokyo Drop 🇯🇵",
          sub: "限时城市菜单",
          progress: "探索进度",
          cta: "查看合作餐厅"
        }
      },
      social: {
        title: "Safe Social (无压社交)",
        desc: "",
        principles: [
          { title: "核心原则", desc: "不做'用户排行榜' (Who is best)。" },
          { title: "发现机制", desc: "替代'热度榜'为'Trending Dishes / 大家都在吃' (无排名卡片流)。" },
          { title: "默认公开", desc: "用于发现与交流 (支持单条设为'仅自己')。" }
        ],
        identity: {
          title: "身份与氛围",
          desc: "有趣昵称 + Top Persona 图标展示。",
          examples: ["辣到流泪也要吃", "甜口党在线巡逻"]
        },
        community: {
          title: "Persona 社区",
          entry: "入口：徽章 -> 人设 -> 点击图标 -> 进入同类社区",
          content: "内容：同 Persona 用户的公开 Logs (照片/菜名/短评)。",
          goal: "目标：获得\"同类灵感\"，拒绝比较。"
        },
        interaction: {
          title: "轻互动 (低压力)",
          methods: ["收藏", "想同款", "同频了"],
          anti: "避免个人炫耀。聚焦'Trending Picks'与'宝藏餐厅' (无序展示)。"
        },
        privacy: {
          title: "安全与隐私",
          points: ["单条仅自己可见", "账户级隐私: Public / Friends / Private (默认 Public)", "Feed去重与节流", "位置默认城市级"]
        }
      }
    },
    partC: {
      title: "Part C — 创新 (实物收藏)",
      desc: "热门菜/店会被做成联名冰箱贴（按月更新）。",
      tabs: ["数字冰箱贴", "线下兑换流程", "防作弊与取舍"],
      magnets: {
        title: "数字冰箱贴 (Fridge Magnet UI)",
        desc: "拟物化设计：将徽章变为有厚度的磁贴。",
        states: [
          { state: "未解锁", desc: "剪影磁贴（暗色轮廓）" },
          { state: "已解锁", desc: "彩色磁贴（轻厚度 + 软阴影 + 微高光）" }
        ],
        view: "特色功能：冰箱视图 - 拖拽排列你的专属展示墙。",
        note: "将数字徽章转化为契合美食记忆的生活方式收藏品。(注：目前UI暂时使用简单图标，后期规划使用3D拟物化插画)"
      },
      flow: {
        title: "月度联名冰箱贴 → 线下核销",
        desc: "Gemmy 用去重后的真实记录数据选出当期热门菜/店，做成月度主题冰箱贴。",
        steps: [
          "1. Gemmy 基于去重后的真实记录数据，选出当月热门菜/店",
          "2. 用户在活动期内记录该菜/店 → 获得\"可兑换\"资格",
          "3. 生成一次性核销码（限时有效）",
          "4. 到店出示 → 店员扫码核销 → 领取实体冰箱贴",
          "5. App 内同步显示\"实体已拥有\"状态"
        ],
        merchant: "商家侧 (最轻量)：扫码核销成功/失败 (可选库存管理)。",
        community: "\"晒冰箱贴\"社区话题：用来分享收藏，而不是拼排名。"
      },
      antiGaming: {
        title: "取舍 (防作��策略)",
        risk: "激励扭曲：为了兑换而刷评分/投票。",
        solution: "解决方案：合作选择基于真实消费去重数据；兑换资格仅基于真实记录+到店核销。",
        voting: "若保留投票：仅用于下期参考，不影响本期兑换资格。",
        focus: "动机转移：从刷评分/内卷，回到真实到店 + 收藏纪念。"
      }
    },
    strategy: {
      title: "综合策略与取舍",
      subtitle: "Strategy & Trade-offs",
      overview: {
        title: "总体策略：让动机按阶段「自然升级」",
        desc: "Gemmy 的徽章/成就系统不追求一开始就「大而全」，而是让用户动机按使用深度逐步进化：",
        flow: "Lite 先养成记录 → Heavy 用图鉴与限时探索延长兴趣 → Social 用身份氛围提供同类灵感 → O2O 用实体收藏做可选闭环。",
        principles: [
          "不打断主流程（记录体验优先）",
          "身份 > 排名（社交不内卷）",
          "可选增强（线下闭环不绑架产品）",
          "反作弊优先（激励不扭曲生态）"
        ]
      },
      roadmap: [
        {
          stage: "Stage 1",
          part: "Part A",
          name: "工具期 (Lite)",
          icon: "Sprout",
          goal: "让用户「愿意记录、记录顺滑」。先把记录变成一种自然动作，而不是负担。",
          mechanisms: [
            {
              title: "Milestone 里程碑（1 / 5 / 10 / 20）",
              desc: "用极低门槛的正反馈建立习惯。"
            },
            {
              title: "Persona System（轻量人设）",
              desc: "累计 10 次记录后开启，基于四维度生成画像（Taste / Habits / Exploration / Mood），让用户获得「被系统看见」的感觉，但不要求学习复杂规则。"
            },
            {
              title: "主流程不打断",
              desc: "奖励承接在「记录完成」的时刻，不在记录过程中插入额外步骤。"
            }
          ],
          tradeoffs: [
            {
              title: "低门槛 vs 更晚的个性化回报",
              desc: "Persona 设计为「10 次后开启」，意味着前 1–9 次用户主要靠 Milestone 得到反馈。这样做是为了避免新手一上来就面对「标签体系 + 规则解释」的认知负担，先保证记录顺滑与留存；代价是个性化带来的爽点会更晚出现，但更符合「先养成，再深化」的路径。"
            },
            {
              title: "规则稳定 vs 覆盖面（触发人数）",
              desc: "Taste / Habits / Mood 多数采用较强阈值（例如 ≥7），好处是人设更稳定、更像真实习惯沉淀，不会因为一两次波动反复跳变；代价是触发会更少，部分用户会觉得「我怎么还没形成画像」。为了降低挫败感，Lite 可以配合「还差 1 次」的轻提示，但不引导用户为徽章刻意改变记录行为。"
            },
            {
              title: "轻量呈现 vs 可解释性",
              desc: "Lite 的 Persona 以「结果展示」为主（你是什么食客），解释入口可选（在详情页再展开规则），避免在主路径讲太多；代价是少部分用户可能不知道「为什么没解锁/怎么解锁」，但整体体验更干净、更不打断。"
            }
          ]
        },
        {
          stage: "Stage 2",
          part: "Part B",
          name: "图鉴期 (Heavy)",
          icon: "BookOpen",
          goal: "动机从「我记录了多少」升级为「我还缺什么、我想补全什么」。用收集与探索把兴趣拉长。",
          mechanisms: [
            {
              title: "1) 世界图鉴（World Cuisines）",
              desc: "目标：收集各国代表菜系（例：日本-寿司，墨西哥-Tacos）。\n结构：标题 / 大洲筛选 / 国家卡片网格。\n• 未点亮：剪影 +「记录一道菜以点亮」\n• 已点亮：国旗 + 记录次数\n• Rule（归属判定）：AI 辅助确认（系统推荐 3 个选项 → 用户点击确认）"
            },
            {
              title: "2) 城市联名活动（City Drops）",
              desc: "周期性探索活动：弱排名，强风格\n示例：Tokyo Drop（限时城市菜单）\n• 探索进度：3/10\n• 可查看合作餐厅（为后续 O2O 做铺垫，但不强绑）"
            }
          ],
          tradeoffs: [
            {
              title: "探索驱动 vs 入口负担",
              desc: "图鉴与活动能明显增强中期留存（补全、收集、限时），但也会带来更多入口与信息量。解决方式不是把内容做「更少」，而是把结构做「更清晰」：用大洲筛选 + 国家网格 + 进度提示，让用户在复杂系统里依然能快速知道「我现在在哪、下一步做什么」。"
            },
            {
              title: "好奇心缺口 vs 视觉资产成本",
              desc: "剪影机制能制造「我缺什么」的好奇心缺口，但它对视觉质量更敏感：如果只有简单 icon，剪影的吸引力会下降。因此 Heavy 的策略是：机制先跑通（剪影/点亮/进度），视觉资产逐步升级（精美插画/拟物素材），避免为了「完美图」拖慢系统落地。"
            },
            {
              title: "准确归属 vs 操作成本（AI 三选一确认）",
              desc: "纯 AI 自动归属容易误判，误判会直接伤害图鉴可信度与收集体验；因此采用「AI 推荐 3 个选项 → 用户确认」来提高准确率与可控感。代价是多一步交互，所以更适合「在不确定时出现」，并通过默认推荐/一键确认控制摩擦。"
            }
          ]
        },
        {
          stage: "Stage 3",
          part: "Part B",
          name: "社区期 (Social)",
          icon: "Users",
          goal: "社交「有趣但不内卷」：比风格不比分数，用户来这里是为了「同类灵感」，不是为了赢别人。",
          mechanisms: [
            {
              title: "1) Safe Social（无压社交）",
              desc: "• 不做用户排行榜（Who is best）\n• 用 \"Trending Dishes / 大家都在吃\" 替代热度榜：无排名卡片流（用于发现，不用于比较）"
            },
            {
              title: "2) 身份与氛围（Identity & Vibe）",
              desc: "有趣昵称 + Top Persona 图标展示\n例：辣到流泪也要吃 / 甜口党在线巡逻"
            },
            {
              title: "3) Persona 社区（部落归属）",
              desc: "• Entry：徽章 → 人设 → 点击图标 → 进入同类社区\n• Content：同 Persona 用户的公开 Logs（照片/菜名/短评）\n• 轻互动（低压力）：收藏 / 想吃同款 / 同频了\n• 避免个人炫耀：聚焦 \"Trending Picks\" 与 \"宝藏餐厅\"（无序展示）"
            },
            {
              title: "4) 安全与隐私（Guardrails）",
              desc: "• 单条仅自己可见\n• 账户级隐私：Public / Friends / Private（默认 Public）\n• Feed 去重与节流（避免刷屏与信息噪音）\n• 位置默认城市级（降低敏感定位风险）"
            }
          ],
          tradeoffs: [
            {
              title: "发现效率 vs 社交压力",
              desc: "排行榜能带来强刺激，但也会把社交变成比较与内卷。Gemmy 选择用「无排名 Trending」提升发现效率，同时通过轻互动降低社交压力。代价是少了「明确第一名」的刺激，因此需要靠内容质量（去重/节流/主题化卡片）来支撑可逛性与停留。"
            },
            {
              title: "默认公开 vs 隐私安全",
              desc: "默认公开能保证社区供给与活跃，但也会带来隐私顾虑，所以必须同时提供「单条私密 + 账户级隐私 + 城市级定位」的组合刹车。这里的取舍是：牺牲一点「分享自由度」，换取长期信任与可持续的社区氛围。"
            },
            {
              title: "同类灵感 vs 炫耀风险",
              desc: "Persona 社区以「同类灵感」为目标，互动设计刻意克制（收藏/想吃同款/同频了），避免引导用户做高压力的自我展示。代价是关系链增长可能更慢，但更稳定、更不容易劣化成炫耀场。"
            }
          ]
        },
        {
          stage: "Stage 4",
          part: "Part C",
          name: "闭环（O2O，可选）",
          icon: "Gift",
          goal: "线下兑换是可选加成，不把产品绑在线下成本上。把数字徽章变成「生活里的收藏物」，让记录更有纪念价值。",
          mechanisms: [
            {
              title: "数字冰箱贴（Fridge Magnet UI）",
              desc: "拟物化设计：将徽章变为有厚度的磁贴\n• 未解锁：剪影磁贴（暗色轮廓）\n• 已解锁：彩色磁贴（轻厚度 + 软阴影 + 微高光）\n• 特色功能：Fridge View（可拖拽摆放的个人展示墙）"
            },
            {
              title: "线下兑换流程（最短闭环）",
              desc: "1. Gemmy 基于去重后的真实记录数据，选出当月热门菜/店\n2. 用户在活动期内记录该菜/店 → 获得「可兑换」资格\n3. 生成一次性核销码（限时有效）\n4. 到店出示 → 店员扫码核销 → 领取实体冰箱贴\n5. App 内同步显示「实体已拥有」状态"
            },
            {
              title: "商家侧（最轻量）",
              desc: "扫码核销成功/失败（可选库存管理）"
            },
            {
              title: "社区话题（不拼排名）",
              desc: "「晒冰箱贴 / 本月联名款」\n鼓励分享收藏与故事，而不是比谁更强"
            }
          ],
          tradeoffs: [
            {
              title: "商业拉动 vs 不绑架主体验",
              desc: "O2O 能带来曝光、到店核销与合作收入，但线下链路会更重（门店、库存、核销）。因此必须保持「可选增强」：不影响核心记录流程，只在用户达标时轻提示；否则产品会被线下成本反向绑架。"
            },
            {
              title: "强激励 vs 激励扭曲（刷数据风险）",
              desc: "实物奖励天然容易把动机带偏（为了兑换刷评分/刷投票/虚假打卡）。Gemmy 的策略是把利益从「可操控的主观评价」里抽离出来，回到「真实记录 + 到店核销」。代价是少了评分驱动的短期刺激，但换来长期真实与更健康的生态。"
            },
            {
              title: "参与门槛 vs 挫败感兜底",
              desc: "到店核销意味着并非所有人都能完成兑换，因此必须提供「数字资产永久保留」的兜底：用户即使不能核销，也不会觉得努力白费。实体是加成，数字是主资产。"
            }
          ]
        }
      ],
      guardrails: {
        title: "Guardrails（反作弊与生态边界｜用最短句回答风险）",
        items: [
          "兑换资格 = 真实记录 + 到店核销（不强制评分）",
          "投票若保留：仅用于下期参考（无即时利益）",
          "数字资产永久保留（无法核销也不挫败）",
          "边界：拒绝 Pay-to-Win，坚持真实消费"
        ]
      },
      ai: {
        title: "AI 共创（AI Integration）",
        items: [
          "分工：Designer = Soul（视觉/概念），AI = Brain（逻辑/规则梳理）",
          "流程：Designer 提出初念 → 多轮 Brainstorm → Designer 甄选并定稿",
          "归因：核心玩法与价值判断由设计师主导，AI 用于完善细节、补齐规则与落地架构（保证可实现与可解释）"
        ]
      }
    }
  }
};

// Helper Components
function SectionHeader({ title, desc, subtitle }: { title: string, desc: string, subtitle?: string }) {
  // Extract content in parentheses from title if no explicit subtitle provided
  let mainTitle = title;
  let extractedSubtitle = subtitle;
  
  if (!subtitle) {
    const match = title.match(/^(.+?)\s*[（(](.+?)[)）]\s*$/);
    if (match) {
      mainTitle = match[1];
      extractedSubtitle = match[2];
    }
  }
  
  return (
    <div className="mb-6">
      <div className="flex items-center gap-4 mb-2">
        <h2 className="text-3xl font-bold text-[#5D4037]">{mainTitle}</h2>
        {extractedSubtitle && (
          <span className="text-sm font-medium text-[#D96D49] px-3 py-1 border-l-4 border-[#D96D49] bg-[#FFF8F0]">
            {extractedSubtitle}
          </span>
        )}
      </div>
      {desc && <p className="text-[#8D6E63] mt-2 text-base leading-relaxed max-w-4xl">{desc}</p>}
    </div>
  );
}

function FlowStep({ step, title, desc }: { step: string; title: string; desc: string }) {
  return (
    <div className="flex gap-4 group">
      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#D96D49] text-white flex items-center justify-center font-bold text-base shadow-md group-hover:shadow-lg transition-all">
        {step}
      </div>
      <div className="flex-1">
        <h4 className="font-bold text-[#5D4037] mb-1 text-base">{title}</h4>
        <p className="text-sm text-[#8D6E63] leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

// Part A Content
function PartAContent({ content }: { content: any }) {
  return (
    <div className="space-y-5">
      <SectionHeader title={content.title} subtitle={content.subtitle} desc={content.desc} />
      
      <Tabs defaultValue="ia" className="w-full">
        <TabsList className="bg-[#F5EBE0] w-full grid grid-cols-5">
          {content.tabs.map((tab: string, idx: number) => (
            <TabsTrigger key={idx} value={['ia', 'flow', 'milestone', 'persona', 'integration'][idx]} className="data-[state=active]:bg-white">
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* IA Tab */}
        <TabsContent value="ia" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Layout className="w-5 h-5" /> {content.ia.title}</CardTitle>
              <CardDescription>{content.ia.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-[#FDF8F6] p-4 rounded-lg border border-[#E6D0C3]">
                  <div className="flex items-center gap-2 mb-2">
                    <Home className="w-5 h-5 text-[#D96D49]" />
                    <h4 className="font-bold">{content.ia.home}</h4>
                  </div>
                  <p className="text-xs text-[#8D6E63]">{content.ia.homeDesc}</p>
                </div>
                <div className="bg-[#FDF8F6] p-4 rounded-lg border border-[#E6D0C3]">
                  <div className="flex items-center gap-2 mb-2">
                    <PlusCircle className="w-5 h-5 text-[#D96D49]" />
                    <h4 className="font-bold">{content.ia.log}</h4>
                  </div>
                  <p className="text-xs text-[#8D6E63]">{content.ia.logDesc}</p>
                </div>
                <div className="bg-[#FDF8F6] p-4 rounded-lg border border-[#E6D0C3]">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-5 h-5 text-[#D96D49]" />
                    <h4 className="font-bold">{content.ia.badges}</h4>
                  </div>
                  <p className="text-xs text-[#8D6E63]">{content.ia.badgesDesc}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Flow Tab */}
        <TabsContent value="flow" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><GitMerge className="w-5 h-5" /> {content.flow.title}</CardTitle>
              <CardDescription>{content.flow.desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {content.flow.steps.map((s: any, i: number) => (
                <FlowStep key={i} step={s.step} title={s.title} desc={s.desc} />
              ))}
              <Separator className="my-4" />
              <div className="space-y-2">
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Branches</AlertTitle>
                  <AlertDescription className="space-y-1 text-xs">
                    <p>• {content.flow.branches.error}</p>
                    <p>• {content.flow.branches.rewardA}</p>
                    <p>• {content.flow.branches.rewardB}</p>
                  </AlertDescription>
                </Alert>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Milestone Tab */}
        <TabsContent value="milestone" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Trophy className="w-5 h-5" /> {content.milestone.title}</CardTitle>
              <CardDescription>{content.milestone.desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-[#FFF8F0] p-3 rounded-lg border border-[#F5D7B1]">
                <h4 className="font-bold text-sm mb-1 text-[#D96D49]">{content.milestone.triggerTitle}</h4>
                <p className="text-xs text-[#8D6E63]">{content.milestone.triggerDesc}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {content.milestone.levels.map((lvl: any, i: number) => (
                  <div key={i} className="bg-[#FDF8F6] p-3 rounded-lg border border-[#E6D0C3] flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#D96D49] rounded-full flex items-center justify-center text-white font-bold">{lvl.count}</div>
                    <div>
                      <div className="font-bold text-sm">{lvl.label}</div>
                      <div className="text-xs text-[#8D6E63]">{lvl.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Persona Tab */}
        <TabsContent value="persona" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><User className="w-5 h-5" /> {content.persona.title}</CardTitle>
              <CardDescription>{content.persona.desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {content.persona.sections.map((section: any, i: number) => (
                <div key={i} className="space-y-2">
                  <h4 className="font-bold text-sm text-[#5D4037]">{section.title}</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {section.badges.map((badge: any, j: number) => (
                      <div key={j} className="bg-[#FDF8F6] p-2 rounded border border-[#E6D0C3] flex items-center justify-between">
                        <span className="text-xs font-medium">{badge.name}</span>
                        <Badge variant="outline" className="text-[10px]">{badge.rule}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integration Tab */}
        <TabsContent value="integration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Zap className="w-5 h-5" /> {content.integration.title}</CardTitle>
              <CardDescription>{content.integration.desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {content.integration.points.map((point: any, i: number) => (
                <div key={i} className="bg-[#FDF8F6] p-3 rounded-lg border border-[#E6D0C3]">
                  <h4 className="font-bold text-sm mb-1">{point.title}</h4>
                  <p className="text-xs text-[#8D6E63]">{point.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Part B Content
function PartBContent({ content }: { content: any }) {
  return (
    <div className="space-y-5">
      <SectionHeader title={content.title} desc={content.desc} />
      
      <Tabs defaultValue="ia" className="w-full">
        <TabsList className="bg-[#F5EBE0] w-full grid grid-cols-4">
          {content.tabs.map((tab: string, idx: number) => (
            <TabsTrigger key={idx} value={['ia', 'collection', 'collabs', 'social'][idx]} className="data-[state=active]:bg-white">
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Heavy IA Tab */}
        <TabsContent value="ia" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Layers className="w-5 h-5" /> {content.ia.title}</CardTitle>
              <CardDescription>{content.ia.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {content.ia.modules.map((mod: string, i: number) => (
                  <div key={i} className="bg-[#FDF8F6] p-3 rounded-lg border border-[#E6D0C3] text-center font-medium text-sm">
                    {mod}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* World Cuisines Tab */}
        <TabsContent value="collection" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Globe className="w-5 h-5" /> {content.collection.title}</CardTitle>
              <CardDescription>{content.collection.desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="bg-[#FFF8F0] p-3 rounded border border-[#F5D7B1]">
                <p className="text-xs font-medium text-[#5D4037]">{content.collection.structure}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FDF8F6] p-3 rounded border border-[#E6D0C3]">
                  <div className="w-12 h-12 bg-gray-200 rounded mb-2 flex items-center justify-center">
                    <Lock className="w-5 h-5 text-gray-500" />
                  </div>
                  <p className="text-xs text-[#8D6E63]">{content.collection.cardUnseen}</p>
                </div>
                <div className="bg-[#FDF8F6] p-3 rounded border border-[#E6D0C3]">
                  <div className="w-12 h-12 bg-blue-100 rounded mb-2 flex items-center justify-center text-2xl">
                    🇯🇵
                  </div>
                  <p className="text-xs text-[#8D6E63]">{content.collection.cardSeen}</p>
                </div>
              </div>
              <Alert>
                <HelpCircle className="h-4 w-4" />
                <AlertTitle className="text-sm">Rule</AlertTitle>
                <AlertDescription className="text-xs">{content.collection.cuisineRule}</AlertDescription>
              </Alert>
              <Alert className="bg-[#FFF8F0] border-[#F5D7B1]">
                <Lightbulb className="h-4 w-4 text-[#D96D49]" />
                <AlertTitle className="text-sm text-[#D96D49]">Design Note</AlertTitle>
                <AlertDescription className="text-xs text-[#8D6E63]">{content.collection.note}</AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        {/* City Drops Tab */}
        <TabsContent value="collabs" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><MapIcon className="w-5 h-5" /> {content.collabs.title}</CardTitle>
              <CardDescription>{content.collabs.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h3 className="font-bold text-lg mb-1">{content.collabs.demo.title}</h3>
                <p className="text-sm text-[#8D6E63] mb-3">{content.collabs.demo.sub}</p>
                <div className="bg-white/60 p-2 rounded text-xs mb-2">
                  <span className="font-medium">{content.collabs.demo.progress}</span>: 3/10
                </div>
                <Button size="sm" className="w-full bg-[#D96D49] hover:bg-[#C25C3A]">{content.collabs.demo.cta}</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Safe Social Tab */}
        <TabsContent value="social" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Users className="w-5 h-5" /> {content.social.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {content.social.principles.map((p: any, i: number) => (
                  <Alert key={i}>
                    <CheckCircle2 className="h-4 w-4" />
                    <AlertTitle className="text-sm">{p.title}</AlertTitle>
                    <AlertDescription className="text-xs">{p.desc}</AlertDescription>
                  </Alert>
                ))}
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="bg-[#FDF8F6] p-3 rounded border border-[#E6D0C3]">
                  <h4 className="font-bold text-sm mb-1">{content.social.identity.title}</h4>
                  <p className="text-xs text-[#8D6E63] mb-2">{content.social.identity.desc}</p>
                  <div className="flex gap-2">
                    {content.social.identity.examples.map((ex: string, i: number) => (
                      <Badge key={i} variant="secondary" className="text-xs">{ex}</Badge>
                    ))}
                  </div>
                </div>

                <div className="bg-[#FDF8F6] p-3 rounded border border-[#E6D0C3]">
                  <h4 className="font-bold text-sm mb-1">{content.social.community.title}</h4>
                  <p className="text-xs text-[#8D6E63] mb-1"><strong>Entry:</strong> {content.social.community.entry}</p>
                  <p className="text-xs text-[#8D6E63] mb-1"><strong>Content:</strong> {content.social.community.content}</p>
                  <p className="text-xs text-[#8D6E63]"><strong>Goal:</strong> {content.social.community.goal}</p>
                </div>

                <div className="bg-[#FDF8F6] p-3 rounded border border-[#E6D0C3]">
                  <h4 className="font-bold text-sm mb-1">{content.social.interaction.title}</h4>
                  <div className="flex gap-1 mb-2">
                    {content.social.interaction.methods.map((m: string, i: number) => (
                      <Badge key={i} variant="outline" className="text-[10px]">{m}</Badge>
                    ))}
                  </div>
                  <p className="text-xs text-[#8D6E63]">{content.social.interaction.anti}</p>
                </div>

                <div className="bg-[#FDF8F6] p-3 rounded border border-[#E6D0C3]">
                  <h4 className="font-bold text-sm mb-1">{content.social.privacy.title}</h4>
                  <ul className="text-xs text-[#8D6E63] space-y-0.5">
                    {content.social.privacy.points.map((p: string, i: number) => (
                      <li key={i}>• {p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Part C Content
function PartCContent({ content }: { content: any }) {
  return (
    <div className="space-y-5">
      <SectionHeader title={content.title} desc={content.desc} />
      
      <Tabs defaultValue="magnets" className="w-full">
        <TabsList className="bg-[#F5EBE0] w-full grid grid-cols-3">
          {content.tabs.map((tab: string, idx: number) => (
            <TabsTrigger key={idx} value={['magnets', 'flow', 'antiGaming'][idx]} className="data-[state=active]:bg-white">
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Magnets Tab */}
        <TabsContent value="magnets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Gift className="w-5 h-5" /> {content.magnets.title}</CardTitle>
              <CardDescription>{content.magnets.desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {content.magnets.states.map((state: any, i: number) => (
                  <div key={i} className="bg-[#FDF8F6] p-3 rounded border border-[#E6D0C3]">
                    <h4 className="font-bold text-sm mb-1">{state.state}</h4>
                    <p className="text-xs text-[#8D6E63]">{state.desc}</p>
                  </div>
                ))}
              </div>
              <Alert className="bg-blue-50 border-blue-200">
                <Store className="h-4 w-4 text-blue-600" />
                <AlertTitle className="text-sm text-blue-900">Feature</AlertTitle>
                <AlertDescription className="text-xs text-blue-700">{content.magnets.view}</AlertDescription>
              </Alert>
              <Alert className="bg-[#FFF8F0] border-[#F5D7B1]">
                <Lightbulb className="h-4 w-4 text-[#D96D49]" />
                <AlertTitle className="text-sm text-[#D96D49]">Design Note</AlertTitle>
                <AlertDescription className="text-xs text-[#8D6E63]">{content.magnets.note}</AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Flow Tab */}
        <TabsContent value="flow" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Ticket className="w-5 h-5" /> {content.flow.title}</CardTitle>
              <CardDescription>{content.flow.desc}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                {content.flow.steps.map((step: string, i: number) => (
                  <div key={i} className="flex gap-2 items-start">
                    <div className="w-5 h-5 rounded-full bg-[#D96D49] text-white flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-sm text-[#5D4037] flex-1">{step}</p>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="bg-[#FDF8F6] p-3 rounded border border-[#E6D0C3]">
                <p className="text-xs text-[#8D6E63]"><strong>Merchant:</strong> {content.flow.merchant}</p>
              </div>
              <div className="bg-[#FFF8F0] p-3 rounded border border-[#F5D7B1]">
                <p className="text-xs text-[#8D6E63]"><strong>Community:</strong> {content.flow.community}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Anti-Gaming Tab */}
        <TabsContent value="antiGaming" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><ShieldCheck className="w-5 h-5" /> {content.antiGaming.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle className="text-sm">Risk</AlertTitle>
                <AlertDescription className="text-xs">{content.antiGaming.risk}</AlertDescription>
              </Alert>
              <Alert>
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle className="text-sm">Solution</AlertTitle>
                <AlertDescription className="text-xs">{content.antiGaming.solution}</AlertDescription>
              </Alert>
              <div className="bg-[#FDF8F6] p-3 rounded border border-[#E6D0C3]">
                <p className="text-xs text-[#8D6E63] mb-2"><strong>Voting:</strong> {content.antiGaming.voting}</p>
                <p className="text-xs text-[#8D6E63]"><strong>Focus:</strong> {content.antiGaming.focus}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Main Component
interface DesignFlowsSpecProps {
  lang: 'en' | 'zh';
}

export function DesignFlowsSpec({ lang }: DesignFlowsSpecProps) {
  const [activeTab, setActiveTab] = useState('partA');
  const t = CONTENT[lang === 'zh' ? 'cn' : 'en'];

  return (
    <div className="min-h-screen bg-[#FDF8F6] font-sans text-[#5D4037] pb-20">
      
      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        
        {/* Tab Navigation */}
        <div className="flex gap-2 bg-white p-1.5 rounded-lg border border-[#E6D0C3] shadow-sm w-full">
          {[
            { key: 'partA', label: t.nav.partA },
            { key: 'partB', label: t.nav.partB },
            { key: 'partC', label: t.nav.partC },
            { key: 'strategy', label: t.nav.strategy }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 px-4 py-3 rounded-md text-sm font-semibold transition-all ${
                activeTab === tab.key
                  ? 'bg-[#D96D49] text-white shadow-md'
                  : 'bg-transparent text-[#8D6E63] hover:bg-[#F5EBE0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'partA' && <PartAContent content={t.partA} />}
            {activeTab === 'partB' && <PartBContent content={t.partB} />}
            {activeTab === 'partC' && <PartCContent content={t.partC} />}
            {activeTab === 'strategy' && (
              lang === 'zh' ? <StrategyContentCN content={t.strategy} SectionHeader={SectionHeader} /> : <StrategyContentEN content={t.strategy} SectionHeader={SectionHeader} />
            )}
          </motion.div>
        </AnimatePresence>

      </main>
    </div>
  );
}