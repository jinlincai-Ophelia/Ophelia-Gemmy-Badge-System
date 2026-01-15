import React from 'react';

type Language = 'en' | 'zh';

interface AIAssistedInsightsSectionProps {
  lang: Language;
}

export const AIAssistedInsightsSection: React.FC<AIAssistedInsightsSectionProps> = ({ lang }) => {
  const isZh = lang === 'zh';

  return (
    <div className="space-y-4 text-sm">
      {/* Section 1: Fatigue Mitigation */}
      <div>
        {isZh ? (
          <p className="font-bold mb-2">1) 缓解疲劳：从"追逐"切换为"可预期的收获"</p>
        ) : (
          <p className="font-bold mb-2">1) Fatigue Mitigation: From "Perpetual Chase" to "Expectable Rewards"</p>
        )}
        
        <div className="space-y-3 mt-3">
          {/* Designer Observation */}
          <div>
            {isZh ? (
              <>
                <p className="font-semibold text-xs mb-1">Designer 观察（现象/感受）</p>
                <p className="text-xs">用户拿到奖励后很快又被拉回长进度条/更高门槛，体验像无止境追逐，容易疲劳甚至放弃。</p>
              </>
            ) : (
              <>
                <p className="font-semibold text-xs mb-1">Designer Observation (Phenomena/Feelings)</p>
                <p className="text-xs">Users get rewards, then quickly face long progress bars/higher thresholds — feels like perpetual chase, leading to fatigue or dropout.</p>
              </>
            )}
          </div>

          {/* AI补齐 */}
          <div>
            {isZh ? (
              <>
                <p className="font-semibold text-xs mb-1">AI 补齐（规律/机制）</p>
                <p className="text-xs">这是典型的奖励节奏断层：短促正反馈结束后立刻暴露长周期劳动，会让动机从"想继续"变成"好远好累"。</p>
                <p className="text-xs">解决关键不是"让奖励更多"，而是让回报节奏更密、更可预期，避免用户被系统牵着跑。</p>
              </>
            ) : (
              <>
                <p className="font-semibold text-xs mb-1">AI补齐 (Patterns/Mechanisms)</p>
                <p className="text-xs">This is reward rhythm fracture: short positive feedback immediately exposes long-cycle labor, shifting motivation from "want to continue" to "too far, too tired". Solution isn't "more rewards" but denser, more predictable rhythm.</p>
              </>
            )}
          </div>

          {/* Actionable Lever */}
          <div className="bg-[#FFF0E5] p-2 rounded border border-[#E6D0C3]">
            {isZh ? (
              <>
                <p className="font-semibold text-xs mb-1">可落地抓手</p>
                <p className="text-xs"><b>每步一奖杯：</b>把长进度拆成可见的微里程碑（每 1–2 步就有一个小确认），让用户始终处在"我在前进"的反馈回路里。</p>
              </>
            ) : (
              <>
                <p className="font-semibold text-xs mb-1">Actionable Lever</p>
                <p className="text-xs"><b>Trophy-per-step:</b> Break long progress into visible micro-milestones (confirmation every 1–2 steps), keeping users in "I'm progressing" feedback loop.</p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Section 2: Visual Hierarchy Grammar */}
      <div className="pt-3 border-t border-[#E6D0C3]">
        {isZh ? (
          <p className="font-bold mb-2">2) 层级视觉语法：让"升级"能被 0.2 秒读懂</p>
        ) : (
          <p className="font-bold mb-2">2) Visual Hierarchy Grammar: Make "Level-up" Readable in 0.2s</p>
        )}
        
        <div className="space-y-3 mt-3">
          {/* Designer Observation */}
          <div>
            {isZh ? (
              <>
                <p className="font-semibold text-xs mb-1">Designer 观察（现象/感受）</p>
                <p className="text-xs">不同级别的成就/徽章，如果视觉效果几乎一样，只有数字变了，用户会觉得"升级没什么感觉"，不够爽，也不够值得继续。</p>
              </>
            ) : (
              <>
                <p className="font-semibold text-xs mb-1">Designer Observation (Phenomena/Feelings)</p>
                <p className="text-xs">If different achievement levels look almost identical (only numbers change), users feel "leveling up doesn't matter" — not satisfying, not worth continuing.</p>
              </>
            )}
          </div>

          {/* AI 补齐 */}
          <div>
            {isZh ? (
              <>
                <p className="font-semibold text-xs mb-1">AI 补齐（规律/机制）</p>
                <p className="text-xs mb-1">这是<b>可感知进步（perceived progress）</b>的问题：</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li>用户需要用"0.2 秒就能读懂"的视觉线索确认——我确实变强了 / 我进入了一个更高的层级。</li>
                  <li>如果层级差异只体现在数值上，奖励会被当作"系统记账"；而当层级差异体现在形态、材质、动态、稀缺性上，奖励才会被感知为"身份升级"。</li>
                </ul>
                <p className="text-xs mt-2"><b>核心原则：</b>层级越高，视觉差异越"结构化"，而不是越"花哨"。</p>
              </>
            ) : (
              <>
                <p className="font-semibold text-xs mb-1">AI 补齐 (Patterns/Mechanisms)</p>
                <p className="text-xs mb-1">This is a <b>perceived progress</b> problem:</p>
                <ul className="list-disc pl-4 space-y-1 text-xs">
                  <li>Users need visual cues readable in 0.2s to confirm "I got stronger / I entered a higher tier".</li>
                  <li>If differences are only numeric, rewards feel like "system bookkeeping"; when differences show in form, material, motion, scarcity — rewards become "identity upgrades".</li>
                </ul>
                <p className="text-xs mt-2"><b>Core principle:</b> Higher tiers = more structured visual differences, not flashier.</p>
              </>
            )}
          </div>

          {/* Actionable Levers */}
          <div className="bg-[#FFF0E5] p-2 rounded border border-[#E6D0C3]">
            {isZh ? (
              <>
                <p className="font-semibold text-xs mb-2">可落地抓手（从低到高的"层级视觉语法"）</p>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-semibold">① 轮廓/形态变化</p>
                    <ul className="list-disc pl-4 text-xs space-y-0.5">
                      <li>Lv1: 基础圆章</li>
                      <li>Lv2: 外框加一层（双层边框/压印）</li>
                      <li>Lv3: 出现徽章"顶饰/角标"（小皇冠、叶冠、丝带）</li>
                      <li>Lv4: 变成盾牌/勋章结构</li>
                    </ul>
                    <p className="text-xs mt-1">→ 形态改变比换颜色更能让用户瞬间觉得"升级了"</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold">② 材质语义（从纸 → 金属 → 珐琅）</p>
                    <ul className="list-disc pl-4 text-xs space-y-0.5">
                      <li>低级：纸张/贴纸感（轻阴影）</li>
                      <li>中级：搪瓷/珐琅感（更厚、更干净的高光）</li>
                      <li>高级：金属压印/浮雕感</li>
                    </ul>
                    <p className="text-xs mt-1">→ 用材质讲"含金量"</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold">③ 稀缺标记</p>
                    <ul className="list-disc pl-4 text-xs space-y-0.5">
                      <li>小刻印（Roman numeral / 星标数量）</li>
                      <li>小铭牌（比如 "II / III" 在底部刻字）</li>
                      <li>进阶版图腾</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold">④ 动效节奏</p>
                    <ul className="list-disc pl-4 text-xs space-y-0.5">
                      <li>升级弹窗：短促但有重量的"落印/盖章"动效</li>
                      <li>列表常态：静态、克制</li>
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <>
                <p className="font-semibold text-xs mb-2">Actionable Levers: Visual Grammar from Low to High Tiers</p>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-semibold">① Silhouette/Form Evolution</p>
                    <ul className="list-disc pl-4 text-xs space-y-0.5">
                      <li>Lv1: Basic circle</li>
                      <li>Lv2: Add outer layer (double border/emboss)</li>
                      <li>Lv3: Badge ornaments appear (crown, laurel, ribbon)</li>
                      <li>Lv4: Transform to shield/medal structure</li>
                    </ul>
                    <p className="text-xs mt-1">→ Form changes &gt; color changes for instant "leveled up" feeling</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold">② Material Semantics (Paper → Metal → Enamel)</p>
                    <ul className="list-disc pl-4 text-xs space-y-0.5">
                      <li>Low: Paper/sticker (light shadow)</li>
                      <li>Mid: Enamel (thicker, cleaner highlights)</li>
                      <li>High: Metal emboss/relief</li>
                    </ul>
                    <p className="text-xs mt-1">→ Use material to convey "value"</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold">③ Scarcity Markers</p>
                    <ul className="list-disc pl-4 text-xs space-y-0.5">
                      <li>Small engravings (Roman numerals / star count)</li>
                      <li>Mini nameplate (e.g., "II / III" engraved at bottom)</li>
                      <li>Advanced totem</li>
                    </ul>
                  </div>

                  <div>
                    <p className="text-xs font-semibold">④ Motion Rhythm</p>
                    <ul className="list-disc pl-4 text-xs space-y-0.5">
                      <li>Level-up popup: Short but weighty "stamp" motion</li>
                      <li>List default: Static, restrained</li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};