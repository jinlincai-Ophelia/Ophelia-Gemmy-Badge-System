import React from 'react';
import { CheckCircle2, Compass, Zap, AlertCircle, ShieldCheck, BrainCircuit, Bot, Sprout, BookOpen, Users, Gift } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

interface StrategyContentProps {
  content: any;
  SectionHeader?: React.ComponentType<{ title: string; subtitle?: string; desc: string }>;
}

// Default SectionHeader component if not provided
function DefaultSectionHeader({ title, desc, subtitle }: { title: string, desc: string, subtitle?: string }) {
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

export function StrategyContentCN({ content, SectionHeader = DefaultSectionHeader }: StrategyContentProps) {
  const getIcon = (iconName: string) => {
    const icons: any = { Sprout, BookOpen, Users, Gift };
    const Icon = icons[iconName] || Sprout;
    return <Icon className="w-5 h-5 text-white" />;
  };

  return (
    <div className="space-y-6">
      <SectionHeader title={content.title} subtitle={content.subtitle} desc="" />
      
      {/* Overview Section */}
      <Card className="border-2 border-[#D96D49] bg-white">
        <CardHeader>
          <CardTitle className="text-xl text-[#5D4037] flex items-center gap-2">
            <Compass className="w-6 h-6 text-[#D96D49]" />
            {content.overview.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-[#5D4037] leading-relaxed">{content.overview.desc}</p>
          <div className="bg-[#FFF8F0] p-4 rounded-lg border border-[#E6D0C3]">
            <p className="text-sm font-medium text-[#D96D49] leading-relaxed">{content.overview.flow}</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {content.overview.principles.map((principle: string, i: number) => (
              <div key={i} className="bg-[#FDF8F6] p-3 rounded-lg border border-[#E6D0C3] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D96D49] flex-shrink-0" />
                <span className="text-xs text-[#5D4037]">{principle}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Roadmap - Four Stages */}
      <div className="space-y-4">
        {content.roadmap.map((stage: any, i: number) => (
          <Card key={i} className="border-l-4 border-l-[#D96D49] hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-[#D96D49] rounded-lg">
                  {getIcon(stage.icon)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg text-[#5D4037]">
                      {stage.stage} — {stage.name}
                    </CardTitle>
                    <Badge variant="outline" className="text-xs">{stage.part}</Badge>
                  </div>
                </div>
              </div>
              <CardDescription className="text-sm font-medium text-[#5D4037] ml-14">{stage.goal}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 ml-14">
              {/* Mechanisms */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#5D4037] flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#D96D49]" />
                  Core Mechanisms
                </h4>
                {stage.mechanisms.map((mech: any, j: number) => (
                  <div key={j} className="bg-[#FDF8F6] p-3 rounded-lg border border-[#E6D0C3]">
                    <h5 className="text-sm font-bold text-[#5D4037] mb-1">{mech.title}</h5>
                    <p className="text-xs text-[#8D6E63] leading-relaxed whitespace-pre-line">{mech.desc}</p>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Trade-offs */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#5D4037] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  Trade-offs
                </h4>
                {stage.tradeoffs.map((tradeoff: any, j: number) => (
                  <div key={j} className="bg-amber-50 p-3 rounded-lg border border-amber-200">
                    <h5 className="text-sm font-bold text-amber-900 mb-1">{tradeoff.title}</h5>
                    <p className="text-xs text-amber-800 leading-relaxed">{tradeoff.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-6" />

      {/* Guardrails */}
      <Card className="border-2 border-blue-300 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2 text-blue-900">
            <ShieldCheck className="w-5 h-5" />
            {content.guardrails.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {content.guardrails.items.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-sm text-blue-800">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* AI Integration */}
      <Card className="border-2 border-purple-300 bg-purple-50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2 text-purple-900">
            <BrainCircuit className="w-5 h-5" />
            {content.ai.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {content.ai.items.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-sm text-purple-800">
                <Bot className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

// English version uses the same layout
export function StrategyContentEN({ content, SectionHeader = DefaultSectionHeader }: StrategyContentProps) {
  const getIcon = (iconName: string) => {
    const icons: any = { Sprout, BookOpen, Users, Gift };
    const Icon = icons[iconName] || Sprout;
    return <Icon className="w-5 h-5 text-white" />;
  };

  return (
    <div className="space-y-6">
      <SectionHeader title={content.title} subtitle={content.subtitle} desc="" />
      
      {/* Overview Section */}
      <Card className="border-2 border-[#D96D49] bg-white">
        <CardHeader>
          <CardTitle className="text-xl text-[#5D4037] flex items-center gap-2">
            <Compass className="w-6 h-6 text-[#D96D49]" />
            {content.overview.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-[#5D4037] leading-relaxed">{content.overview.desc}</p>
          <div className="bg-[#FFF8F0] p-4 rounded-lg border border-[#E6D0C3]">
            <p className="text-sm font-medium text-[#D96D49] leading-relaxed">{content.overview.flow}</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {content.overview.principles.map((principle: string, i: number) => (
              <div key={i} className="bg-[#FDF8F6] p-3 rounded-lg border border-[#E6D0C3] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#D96D49] flex-shrink-0" />
                <span className="text-xs text-[#5D4037]">{principle}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Roadmap - Four Stages */}
      <div className="space-y-4">
        {content.roadmap.map((stage: any, i: number) => (
          <Card key={i} className="border-l-4 border-l-[#D96D49] hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-[#D96D49] rounded-lg">
                  {getIcon(stage.icon)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg text-[#5D4037]">
                      {stage.stage} — {stage.name}
                    </CardTitle>
                    <Badge variant="outline" className="text-xs">{stage.part}</Badge>
                  </div>
                </div>
              </div>
              <CardDescription className="text-sm font-medium text-[#5D4037] ml-14">{stage.goal}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 ml-14">
              {/* Mechanisms */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#5D4037] flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#D96D49]" />
                  Core Mechanisms
                </h4>
                {stage.mechanisms.map((mech: any, j: number) => (
                  <div key={j} className="bg-[#FDF8F6] p-3 rounded-lg border border-[#E6D0C3]">
                    <h5 className="text-sm font-bold text-[#5D4037] mb-1">{mech.title}</h5>
                    <p className="text-xs text-[#8D6E63] leading-relaxed whitespace-pre-line">{mech.desc}</p>
                  </div>
                ))}
              </div>

              <Separator />

              {/* Trade-offs */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#5D4037] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                  Trade-offs
                </h4>
                {stage.tradeoffs.map((tradeoff: any, j: number) => (
                  <div key={j} className="bg-amber-50 p-3 rounded-lg border border-amber-200">
                    <h5 className="text-sm font-bold text-amber-900 mb-1">{tradeoff.title}</h5>
                    <p className="text-xs text-amber-800 leading-relaxed">{tradeoff.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-6" />

      {/* Guardrails */}
      <Card className="border-2 border-blue-300 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2 text-blue-900">
            <ShieldCheck className="w-5 h-5" />
            {content.guardrails.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {content.guardrails.items.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-sm text-blue-800">
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* AI Integration */}
      <Card className="border-2 border-purple-300 bg-purple-50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2 text-purple-900">
            <BrainCircuit className="w-5 h-5" />
            {content.ai.title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {content.ai.items.map((item: string, i: number) => (
              <li key={i} className="flex items-start gap-2 text-sm text-purple-800">
                <Bot className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}