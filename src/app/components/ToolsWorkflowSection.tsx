import React from 'react';

type Language = 'en' | 'zh';

interface ToolsWorkflowSectionProps {
  lang: Language;
}

export const ToolsWorkflowSection: React.FC<ToolsWorkflowSectionProps> = ({ lang }) => {
  const isZh = lang === 'zh';

  return (
    <div className="text-xs space-y-4">
      {/* Workflow Section */}
      <div className="bg-[#FFF0E5] p-3 rounded border border-[#E6D0C3]">
        <p className="font-bold mb-2">{isZh ? '我的工作流' : 'My Workflow'}</p>
        <p>
          {isZh 
            ? '我没有用"一句提示词解决一切"。通常我先把用户现象和自己的感受讲清楚，然后和 ChatGPT 多轮 brainstorm：先发散出可能的规律、机制与设计抓手；我再挑选有用的部分继续追问（加约束、补场景、要例子），把它逐步丰富并收敛成可执行的方案。'
            : 'I don\'t rely on "one prompt solves everything". Typically I first clearly describe user phenomena and my own observations, then brainstorm with ChatGPT across multiple rounds: first diverge to explore possible patterns, mechanisms, and design levers; then I select useful parts and drill deeper (add constraints, supply scenarios, ask for examples), gradually enriching and converging toward executable solutions.'
          }
        </p>
      </div>

      {/* Strategy Section */}
      <div>
        <p className="font-bold mb-2">{isZh ? '提示词策略' : 'Prompt Strategy'}</p>
        <ul className="list-disc pl-4 space-y-1">
          <li>
            <b>{isZh ? '从"描述现象"开始，而不是直接要方案' : 'Start with "describe phenomena", not "give me a solution"'}</b>
          </li>
          <li>
            <b>{isZh ? '每轮只追一个问题' : 'Each round focuses on one question'}</b>
            {isZh ? '（机制/风险/落地），用约束推动收敛' : ' (mechanism/risk/execution), use constraints to drive convergence'}
          </li>
        </ul>
      </div>

      {/* Division of Labor */}
      <div>
        <p className="font-bold mb-2">{isZh ? '人机分工' : 'Human-AI Division of Labor'}</p>
        <ul className="list-disc pl-4 space-y-1">
          <li>
            <b>{isZh ? 'AI 负责：' : 'AI handles: '}</b>
            {isZh ? '发散与解释机制' : 'Divergence and explaining mechanisms'}
          </li>
          <li>
            <b>{isZh ? 'Designer 负责：' : 'Designer handles: '}</b>
            {isZh ? '判断、取舍与统一风格' : 'Judgment, trade-offs, and unifying style'}
          </li>
        </ul>
      </div>

      {/* Example Prompts - Three Products */}
      <div className="pt-3 border-t border-[#E6D0C3]/50">
        <p className="font-bold mb-3">{isZh ? '示例提示词' : 'Example Prompts'}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Duolingo */}
          <div className="space-y-2 p-3 bg-white rounded border border-[#E6D0C3]/30">
            <p className="font-semibold text-[#D96D49]">Duolingo</p>
            <div className="space-y-2">
              <p>
                <b>{isZh ? '提示词 1 (疲劳)：' : 'Prompt 1 (Fatigue): '}</b>
                {isZh 
                  ? '"解释为什么长进度条（例如 2/10）和"不断移动的目标"式升级会降低动机和完成满足感。提出保留闭环感的 UX 模式（例如：阶段封顶、每步一奖杯、"已完成"痕迹），同时仍能支持持续进步。"'
                  : '"Explain why long progress bars (e.g., 2/10) and \'moving goalpost\' leveling can reduce motivation and completion satisfaction. Propose UX patterns that preserve closure (e.g., capped stages, trophy-per-step, \'completed\' traces) while still enabling progression."'
                }
              </p>
            </div>
          </div>

          {/* Keep */}
          <div className="space-y-2 p-3 bg-white rounded border border-[#E6D0C3]/30">
            <p className="font-semibold text-[#D96D49]">Keep</p>
            <div className="space-y-2">
              <p>
                <b>{isZh ? '提示词 1 (实体策略)：' : 'Prompt 1 (Physical Strategy): '}</b>
                {isZh
                  ? '"完善我的想法："数字徽章 → 可选的冰箱贴/实体收藏品"用于健身应用。确保符合伦理（无付费赢、无付费抽奖）。提出用户沟通方式和资格规则。"'
                  : '"Refine my idea: \'digital badge → optional fridge magnet/physical collectible\' for a fitness app. Make it ethical (no pay-to-win, no paid gacha). Propose user messaging and eligibility rules."'
                }
              </p>
            </div>
          </div>

          {/* Animal Restaurant */}
          <div className="space-y-2 p-3 bg-white rounded border border-[#E6D0C3]/30">
            <p className="font-semibold text-[#D96D49]">Animal Restaurant</p>
            <div className="space-y-2">
              <p>
                <b>{isZh ? '提示词 1 (UX 分析)：' : 'Prompt 1 (UX Analysis): '}</b>
                {isZh
                  ? '"分析动物餐厅的收藏图鉴 UX（剪影/未知槽位、分类、进度计数）。解释为什么即使挑战性低，它仍能留住用户。"'
                  : '"Analyze Animal Restaurant\'s collection book UX (silhouettes/unknown slots, categories, progress counts). Explain why it retains users even with low challenge."'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};