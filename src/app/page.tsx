'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';
import {
  Sparkles, Building2, Brain, MessageSquare, FileOutput, Wand2,
  ChevronRight, ChevronLeft, Copy, Save, Download, RefreshCw,
  Star, Trash2, Sun, Moon, Zap, Shield, Lightbulb, Check,
  Loader2, Clock, Eye, Pencil,
} from 'lucide-react';

import { usePromptStore } from '@/lib/prompt-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// ─── Types ───
interface SavedPrompt {
  id: string; title: string; industry: string; companySize: string;
  audience: string; aiRole: string; objective: string; responsibilities: string;
  tone: string; formality: string; verbosity: string; expertise: string;
  dos: string; donts: string; ethicalGuidelines: string; outputFormat: string;
  structure: string; includeExamples: boolean; generatedPrompt: string;
  isFavorite: boolean; createdAt: string; updatedAt: string;
}

// ─── Constants ───
const INDUSTRIES = ['Technology','Healthcare','Finance','Education','Retail','Manufacturing','Legal','Real Estate','Marketing','Hospitality','Consulting','Media','Government','Non-Profit','Other'];
const COMPANY_SIZES = [{label:'1-10',value:'1-10'},{label:'11-50',value:'11-50'},{label:'51-200',value:'51-200'},{label:'201-1000',value:'201-1000'},{label:'1000+',value:'1000+'}];
const TONES = ['Professional','Friendly','Authoritative','Casual','Empathetic','Witty','Academic'];
const VERBOSITY = [{label:'Concise',value:'concise',desc:'Short & direct'},{label:'Balanced',value:'balanced',desc:'Moderate detail'},{label:'Detailed',value:'detailed',desc:'Comprehensive'}];
const FORMATS = [{label:'Plain Text',value:'plain-text',icon:'📄'},{label:'Markdown',value:'markdown',icon:'📝'},{label:'JSON',value:'json',icon:'{}'},{label:'Structured',value:'structured',icon:'🏗️'},{label:'Bullet Points',value:'bullet-points',icon:'•'},{label:'Numbered List',value:'numbered-list',icon:'1.'}];
const STEPS = ['Business Context','AI Role & Purpose','Personality & Tone','Knowledge & Constraints','Output Preferences','Generate & Refine'];
const STEP_ICONS = [Building2, Brain, MessageSquare, Shield, FileOutput, Wand2];

function buildPreview(s: Record<string,unknown>): string {
  const l: string[] = ['# AI System Prompt',''];
  if(s.industry||s.companySize||s.audience){l.push('## Business Context');if(s.industry)l.push(`- **Industry:** ${s.industry}`);if(s.companySize)l.push(`- **Company Size:** ${s.companySize}`);if(s.audience)l.push(`- **Target Audience:** ${s.audience}`);l.push('');}
  if(s.aiRole||s.objective||s.responsibilities){l.push('## AI Role & Purpose');if(s.aiRole)l.push(`- **Role:** ${s.aiRole}`);if(s.objective)l.push(`- **Objective:** ${s.objective}`);if(s.responsibilities){l.push('- **Responsibilities:**');String(s.responsibilities).split('\n').filter(Boolean).forEach(r=>l.push(`  - ${r.trim()}`));}l.push('');}
  if(s.tone||s.formality||s.verbosity){l.push('## Personality');if(s.tone)l.push(`- **Tone:** ${s.tone}`);if(s.formality)l.push(`- **Formality:** ${s.formality}`);if(s.verbosity)l.push(`- **Verbosity:** ${s.verbosity}`);l.push('');}
  if(s.expertise||s.dos||s.donts||s.ethicalGuidelines){l.push('## Knowledge & Constraints');if(s.expertise)l.push(`- **Expertise:** ${s.expertise}`);if(s.dos){l.push('- **Must Do:**');String(s.dos).split('\n').filter(Boolean).forEach(d=>l.push(`  - ${d.trim()}`));}if(s.donts){l.push('- **Must Not Do:**');String(s.donts).split('\n').filter(Boolean).forEach(d=>l.push(`  - ${d.trim()}`));}if(s.ethicalGuidelines)l.push(`- **Ethics:** ${s.ethicalGuidelines}`);l.push('');}
  if(s.outputFormat||s.structure){l.push('## Output Preferences');if(s.outputFormat)l.push(`- **Format:** ${s.outputFormat}`);if(s.structure)l.push(`- **Structure:** ${s.structure}`);if(s.includeExamples)l.push('- **Include Examples:** Yes');l.push('');}
  if(l.length<=3)l.push('_Fill in the wizard to see your prompt preview..._');
  return l.join('\n');
}

// ─── Main App ───
export default function PromptForge() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string|null>(null);
  const store = usePromptStore();
  const builderRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);

  const fetchPrompts = useCallback(async () => {
    setLoadingHistory(true);
    try { const r = await fetch('/api/prompts'); if(r.ok) setSavedPrompts(await r.json()); }
    catch { toast.error('Failed to load prompts'); }
    finally { setLoadingHistory(false); }
  }, []);

  useEffect(() => { fetchPrompts(); }, [fetchPrompts]);

  const scrollToBuilder = () => builderRef.current?.scrollIntoView({ behavior: 'smooth' });
  const scrollToHistory = () => historyRef.current?.scrollIntoView({ behavior: 'smooth' });

  const handleGenerate = async () => {
    store.setIsGenerating(true); store.setGeneratedPrompt('');
    try {
      const r = await fetch('/api/generate', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(store.getAllFields()) });
      if(!r.ok) throw new Error();
      store.setGeneratedPrompt((await r.json()).prompt);
      toast.success('Prompt generated!');
    } catch { toast.error('Generation failed. Try again.'); }
    finally { store.setIsGenerating(false); }
  };

  const handleSave = async () => {
    if(!store.generatedPrompt) return toast.error('No prompt to save');
    try {
      const title = store.aiRole ? `${store.aiRole} - ${store.industry||'General'}` : `Prompt - ${new Date().toLocaleDateString()}`;
      const r = await fetch('/api/prompts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title,industry:store.industry,companySize:store.companySize,audience:store.audience,aiRole:store.aiRole,objective:store.objective,responsibilities:store.responsibilities,tone:store.tone,formality:store.formality,verbosity:store.verbosity,expertise:store.expertise,dos:store.dos,donts:store.donts,ethicalGuidelines:store.ethicalGuidelines,outputFormat:store.outputFormat,structure:store.structure,includeExamples:store.includeExamples,generatedPrompt:store.generatedPrompt})});
      if(!r.ok) throw new Error();
      toast.success('Saved to library!'); fetchPrompts();
    } catch { toast.error('Save failed'); }
  };

  const handleCopy = () => { if(!store.generatedPrompt) return; navigator.clipboard.writeText(store.generatedPrompt); toast.success('Copied!'); };
  const handleDownload = () => {
    if(!store.generatedPrompt) return;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([store.generatedPrompt],{type:'text/plain'})); a.download = `system-prompt-${Date.now()}.txt`; a.click(); toast.success('Downloaded!');
  };

  const handleDelete = async (id:string) => {
    try { const r = await fetch(`/api/prompts/${id}`,{method:'DELETE'}); if(!r.ok) throw new Error(); toast.success('Deleted'); setDeleteConfirmId(null); fetchPrompts(); }
    catch { toast.error('Delete failed'); }
  };

  const handleToggleFav = async (p:SavedPrompt) => {
    try { const r = await fetch(`/api/prompts/${p.id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({isFavorite:!p.isFavorite})}); if(r.ok) fetchPrompts(); }
    catch { toast.error('Update failed'); }
  };

  const handleLoad = (p:SavedPrompt) => {
    ['industry','companySize','audience','aiRole','objective','responsibilities','tone','formality','verbosity','expertise','dos','donts','ethicalGuidelines','outputFormat','structure'].forEach(k=>store.setField(k,(p as Record<string,unknown>)[k] as string));
    store.setField('includeExamples',p.includeExamples); store.setField('generatedPrompt',p.generatedPrompt);
    store.setStep(6); scrollToBuilder(); toast.success('Prompt loaded!');
  };

  const preview = store.generatedPrompt || buildPreview(store.getAllFields());

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center"><Sparkles className="w-4 h-4 text-white"/></div>
            <span className="text-lg font-bold tracking-tight">Prompt<span className="text-emerald-600 dark:text-emerald-400">Forge</span></span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={scrollToHistory} className="hidden sm:flex gap-1"><Clock className="w-3.5 h-3.5"/>History</Button>
            {mounted && <Button variant="ghost" size="icon" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label="Toggle dark mode">{theme==='dark'?<Sun className="w-4 h-4"/>:<Moon className="w-4 h-4"/>}</Button>}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-amber-50 dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-amber-950/10"/>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
            <Badge variant="secondary" className="mb-4 px-3 py-1 text-sm border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300"><Zap className="w-3 h-3 mr-1"/>AI-Powered Prompt Engineering</Badge>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
              Craft Perfect <span className="bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-300 bg-clip-text text-transparent">AI System Prompts</span><br/>Without the Guesswork
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto mb-8">Guided wizard to create professional, production-ready AI system prompts — no technical expertise required.</p>
            <Button size="lg" onClick={scrollToBuilder} className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-6 py-5 text-base rounded-xl shadow-lg shadow-emerald-500/25"><Wand2 className="w-4 h-4 mr-2"/>Start Building<ChevronRight className="w-4 h-4 ml-1"/></Button>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {icon:Lightbulb,title:'Guided Wizard',desc:'Step-by-step process that asks the right questions.',gradient:'from-emerald-500 to-emerald-600'},
                {icon:Sparkles,title:'AI-Enhanced',desc:'AI polishes your inputs into professional prompts.',gradient:'from-teal-500 to-teal-600'},
                {icon:Eye,title:'Live Preview',desc:'See your prompt take shape in real-time.',gradient:'from-amber-500 to-amber-600'},
              ].map(f=>(
                <Card key={f.title} className="hover:shadow-md transition-shadow border-border/50">
                  <CardHeader className="pb-2"><div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-2`}><f.icon className="w-5 h-5 text-white"/></div><CardTitle className="text-base">{f.title}</CardTitle></CardHeader>
                  <CardContent><CardDescription className="text-sm">{f.desc}</CardDescription></CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <Separator className="max-w-7xl mx-auto"/>

        {/* Builder */}
        <section ref={builderRef} className="py-12 bg-background scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Prompt Builder</h2>
              <p className="text-sm text-muted-foreground">Fill in the wizard to craft your AI system prompt</p>
            </div>

            {/* Step Indicator */}
            <div className="mb-8 flex items-center justify-center gap-0 overflow-x-auto pb-2">
              {STEPS.map((label,i)=>{
                const Icon = STEP_ICONS[i]; const n=i+1; const active=store.currentStep===n; const done=store.currentStep>n;
                return (
                  <React.Fragment key={n}>
                    <button onClick={()=>store.setStep(n)} className="flex flex-col items-center gap-1 min-w-[60px]">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${active?'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/30 scale-110':done?'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400':'bg-muted text-muted-foreground'}`}>
                        {done?<Check className="w-4 h-4"/>:<Icon className="w-3.5 h-3.5"/>}
                      </div>
                      <span className={`text-[10px] font-medium ${active?'text-emerald-600 dark:text-emerald-400':done?'text-emerald-600/70':'text-muted-foreground'}`}>{label}</span>
                    </button>
                    {i<STEPS.length-1&&<div className={`h-0.5 w-6 sm:w-10 mb-5 transition-colors ${store.currentStep>n?'bg-emerald-400 dark:bg-emerald-600':'bg-border'}`}/>}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Wizard + Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-3">
                <Card className="border-border/50">
                  <CardContent className="p-5">
                    <div key={store.currentStep} className="animate-in fade-in duration-200">
                      {/* Step 1 */}
                      {store.currentStep===1&&(
                        <div className="space-y-5">
                          <div><h3 className="text-base font-semibold mb-1">Business Context</h3><p className="text-xs text-muted-foreground mb-4">Tell us about your business.</p></div>
                          <div className="space-y-1.5"><Label htmlFor="industry">Industry</Label><Select value={store.industry} onValueChange={v=>store.setField('industry',v)}><SelectTrigger className="w-full"><SelectValue placeholder="Select your industry"/></SelectTrigger><SelectContent>{INDUSTRIES.map(i=><SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent></Select></div>
                          <div className="space-y-1.5"><Label>Company Size</Label><div className="flex flex-wrap gap-2">{COMPANY_SIZES.map(s=><Button key={s.value} variant={store.companySize===s.value?'default':'outline'} size="sm" onClick={()=>store.setField('companySize',s.value)} className={store.companySize===s.value?'bg-emerald-600 hover:bg-emerald-700 text-white':''}>{s.label}</Button>)}</div></div>
                          <div className="space-y-1.5"><Label htmlFor="audience">Target Audience</Label><Input id="audience" placeholder="e.g., Small business owners, Enterprise CTOs..." value={store.audience} onChange={e=>store.setField('audience',e.target.value)}/></div>
                        </div>
                      )}
                      {/* Step 2 */}
                      {store.currentStep===2&&(
                        <div className="space-y-5">
                          <div><h3 className="text-base font-semibold mb-1">AI Role & Purpose</h3><p className="text-xs text-muted-foreground mb-4">Define what the AI assistant should do.</p></div>
                          <div className="space-y-1.5"><Label htmlFor="aiRole">AI Role</Label><Input id="aiRole" placeholder="e.g., Customer Support Assistant, Data Analyst..." value={store.aiRole} onChange={e=>store.setField('aiRole',e.target.value)}/></div>
                          <div className="space-y-1.5"><Label htmlFor="objective">Primary Objective</Label><Textarea id="objective" placeholder="What is the main goal this AI should accomplish?" rows={3} value={store.objective} onChange={e=>store.setField('objective',e.target.value)}/></div>
                          <div className="space-y-1.5"><Label htmlFor="responsibilities">Key Responsibilities</Label><Textarea id="responsibilities" placeholder="One per line&#10;e.g., Answer customer queries&#10;Escalate complex issues" rows={4} value={store.responsibilities} onChange={e=>store.setField('responsibilities',e.target.value)}/><p className="text-[11px] text-muted-foreground">One responsibility per line</p></div>
                        </div>
                      )}
                      {/* Step 3 */}
                      {store.currentStep===3&&(
                        <div className="space-y-5">
                          <div><h3 className="text-base font-semibold mb-1">Personality & Tone</h3><p className="text-xs text-muted-foreground mb-4">Define how the AI should communicate.</p></div>
                          <div className="space-y-1.5"><Label>Tone</Label><div className="flex flex-wrap gap-2">{TONES.map(t=><Button key={t} variant={store.tone===t?'default':'outline'} size="sm" onClick={()=>store.setField('tone',t)} className={`rounded-full ${store.tone===t?'bg-emerald-600 hover:bg-emerald-700 text-white':''}`}>{t}</Button>)}</div></div>
                          <div className="space-y-1.5"><Label>Formality Level</Label><div className="pt-2 pb-1"><Slider value={[store.formality==='casual'?0:store.formality==='formal'?100:50]} onValueChange={([v])=>store.setField('formality',v<33?'casual':v>66?'formal':'balanced')} max={100} step={1}/></div><div className="flex justify-between text-[11px] text-muted-foreground"><span>Casual</span><span>Balanced</span><span>Formal</span></div></div>
                          <div className="space-y-1.5"><Label>Communication Style</Label><div className="grid grid-cols-3 gap-2">{VERBOSITY.map(o=><button key={o.value} onClick={()=>store.setField('verbosity',o.value)} className={`p-2.5 rounded-lg border-2 text-center transition-all ${store.verbosity===o.value?'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30':'border-border hover:border-emerald-300'}`}><div className={`text-xs font-medium ${store.verbosity===o.value?'text-emerald-700 dark:text-emerald-300':''}`}>{o.label}</div><div className="text-[10px] text-muted-foreground">{o.desc}</div></button>)}</div></div>
                        </div>
                      )}
                      {/* Step 4 */}
                      {store.currentStep===4&&(
                        <div className="space-y-5">
                          <div><h3 className="text-base font-semibold mb-1">Knowledge & Constraints</h3><p className="text-xs text-muted-foreground mb-4">Define what the AI should know and its boundaries.</p></div>
                          <div className="space-y-1.5"><Label htmlFor="expertise">Domain Expertise</Label><Textarea id="expertise" placeholder="e.g., Financial regulations, Medical terminology..." rows={2} value={store.expertise} onChange={e=>store.setField('expertise',e.target.value)}/></div>
                          <div className="space-y-1.5"><Label htmlFor="dos">Must Do</Label><Textarea id="dos" placeholder="One per line&#10;e.g., Always cite sources&#10;Ask clarifying questions" rows={3} value={store.dos} onChange={e=>store.setField('dos',e.target.value)}/></div>
                          <div className="space-y-1.5"><Label htmlFor="donts">Must Not Do</Label><Textarea id="donts" placeholder="One per line&#10;e.g., Never provide medical advice&#10;Don't make up information" rows={3} value={store.donts} onChange={e=>store.setField('donts',e.target.value)}/></div>
                          <div className="space-y-1.5"><Label htmlFor="ethicalGuidelines">Ethical Guidelines</Label><Textarea id="ethicalGuidelines" placeholder="Ethical considerations the AI should follow..." rows={2} value={store.ethicalGuidelines} onChange={e=>store.setField('ethicalGuidelines',e.target.value)}/></div>
                        </div>
                      )}
                      {/* Step 5 */}
                      {store.currentStep===5&&(
                        <div className="space-y-5">
                          <div><h3 className="text-base font-semibold mb-1">Output Preferences</h3><p className="text-xs text-muted-foreground mb-4">How should the AI format its responses?</p></div>
                          <div className="space-y-1.5"><Label>Output Format</Label><div className="grid grid-cols-3 gap-2">{FORMATS.map(f=><button key={f.value} onClick={()=>store.setField('outputFormat',f.value)} className={`p-2.5 rounded-lg border-2 text-center transition-all ${store.outputFormat===f.value?'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30':'border-border hover:border-emerald-300'}`}><div className="text-lg">{f.icon}</div><div className={`text-[11px] font-medium ${store.outputFormat===f.value?'text-emerald-700 dark:text-emerald-300':''}`}>{f.label}</div></button>)}</div></div>
                          <div className="space-y-1.5"><Label htmlFor="structure">Structure Description</Label><Textarea id="structure" placeholder="e.g., Start with summary, then sections, end with recommendations" rows={2} value={store.structure} onChange={e=>store.setField('structure',e.target.value)}/></div>
                          <div className="flex items-center justify-between rounded-lg border p-3"><div><Label htmlFor="includeExamples" className="cursor-pointer">Include Examples</Label><p className="text-[11px] text-muted-foreground">Add example responses in the prompt</p></div><Switch id="includeExamples" checked={store.includeExamples} onCheckedChange={v=>store.setField('includeExamples',v)}/></div>
                        </div>
                      )}
                      {/* Step 6 */}
                      {store.currentStep===6&&(
                        <div className="space-y-5">
                          <div><h3 className="text-base font-semibold mb-1">Generate & Refine</h3><p className="text-xs text-muted-foreground mb-4">Generate your prompt and make final adjustments.</p></div>
                          {!store.generatedPrompt&&!store.isGenerating&&(
                            <div className="text-center py-10">
                              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-4 shadow-md"><Wand2 className="w-8 h-8 text-white"/></div>
                              <h4 className="text-base font-semibold mb-2">Ready to Generate</h4>
                              <p className="text-xs text-muted-foreground mb-4 max-w-sm mx-auto">Click below to craft your professional AI system prompt.</p>
                              <Button size="lg" onClick={handleGenerate} className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-6 rounded-xl shadow-md"><Sparkles className="w-4 h-4 mr-2"/>Generate Prompt</Button>
                            </div>
                          )}
                          {store.isGenerating&&(
                            <div className="text-center py-10">
                              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mx-auto mb-4 animate-pulse"><Loader2 className="w-8 h-8 text-white animate-spin"/></div>
                              <h4 className="text-base font-semibold mb-2">Crafting Your Prompt...</h4>
                              <p className="text-xs text-muted-foreground">AI is generating your system prompt.</p>
                            </div>
                          )}
                          {store.generatedPrompt&&!store.isGenerating&&(
                            <div className="space-y-3">
                              <Textarea value={store.generatedPrompt} onChange={e=>store.setGeneratedPrompt(e.target.value)} rows={14} className="font-mono text-sm leading-relaxed resize-y"/>
                              <div className="flex flex-wrap gap-2">
                                <Button variant="outline" size="sm" onClick={handleCopy} className="gap-1"><Copy className="w-3.5 h-3.5"/>Copy</Button>
                                <Button variant="outline" size="sm" onClick={handleSave} className="gap-1"><Save className="w-3.5 h-3.5"/>Save</Button>
                                <Button variant="outline" size="sm" onClick={handleDownload} className="gap-1"><Download className="w-3.5 h-3.5"/>Download</Button>
                                <Button variant="outline" size="sm" onClick={handleGenerate} className="gap-1"><RefreshCw className="w-3.5 h-3.5"/>Regenerate</Button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Nav Buttons */}
                    <div className="flex justify-between mt-6 pt-4 border-t">
                      <Button variant="outline" onClick={store.prevStep} disabled={store.currentStep===1} className="gap-1"><ChevronLeft className="w-3.5 h-3.5"/>Previous</Button>
                      {store.currentStep<6&&<Button onClick={store.nextStep} className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1">Next<ChevronRight className="w-3.5 h-3.5"/></Button>}
                      {store.currentStep===6&&!store.generatedPrompt&&!store.isGenerating&&<Button onClick={handleGenerate} className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1"><Sparkles className="w-3.5 h-3.5"/>Generate</Button>}
                      {store.currentStep===6&&store.generatedPrompt&&<Button variant="outline" onClick={()=>store.reset()} className="gap-1"><Pencil className="w-3.5 h-3.5"/>Start Over</Button>}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Preview */}
              <div className="lg:col-span-2">
                <Card className="border-border/50 sticky top-20">
                  <CardHeader className="pb-2"><div className="flex items-center justify-between"><CardTitle className="text-xs font-medium">Live Preview</CardTitle><Badge variant="secondary" className="text-[10px]">{store.currentStep<6?'Template':'AI Generated'}</Badge></div></CardHeader>
                  <CardContent><ScrollArea className="h-[350px] lg:h-[450px]"><pre className="text-xs leading-relaxed whitespace-pre-wrap font-mono bg-muted/50 dark:bg-muted/30 p-3 rounded-lg border">{preview}</pre></ScrollArea></CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <Separator className="max-w-7xl mx-auto"/>

        {/* History */}
        <section ref={historyRef} className="py-12 bg-background scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8"><h2 className="text-2xl font-bold mb-2">Saved Prompts</h2><p className="text-sm text-muted-foreground">Your library of generated prompts</p></div>
            {loadingHistory?(
              <div className="text-center py-8"><Loader2 className="w-6 h-6 animate-spin mx-auto text-muted-foreground"/></div>
            ):savedPrompts.length===0?(
              <div className="text-center py-12 text-muted-foreground"><p>No saved prompts yet.</p><p className="text-xs mt-1">Generate and save your first prompt above!</p></div>
            ):(
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedPrompts.map(p=>(
                  <Card key={p.id} className="hover:shadow-md transition-shadow border-border/50">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="text-sm font-medium line-clamp-1">{p.title}</CardTitle>
                        <div className="flex gap-1 shrink-0">
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={()=>handleToggleFav(p)}><Star className={`w-3.5 h-3.5 ${p.isFavorite?'fill-amber-400 text-amber-400':'text-muted-foreground'}`}/></Button>
                          {deleteConfirmId===p.id?(
                            <div className="flex gap-1">
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={()=>handleDelete(p.id)}><Check className="w-3.5 h-3.5"/></Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={()=>setDeleteConfirmId(null)}>✕</Button>
                            </div>
                          ):<Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={()=>setDeleteConfirmId(p.id)}><Trash2 className="w-3.5 h-3.5"/></Button>}
                        </div>
                      </div>
                      <div className="flex gap-1.5 mt-1"><Badge variant="secondary" className="text-[10px]">{p.industry||'General'}</Badge><Badge variant="outline" className="text-[10px]">{p.tone||'Default'}</Badge></div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-[11px] text-muted-foreground line-clamp-3 mb-3">{p.generatedPrompt}</p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="text-xs gap-1 h-7" onClick={()=>handleLoad(p)}><Pencil className="w-3 h-3"/>Load</Button>
                        <Button variant="outline" size="sm" className="text-xs gap-1 h-7" onClick={()=>{navigator.clipboard.writeText(p.generatedPrompt);toast.success('Copied!');}}><Copy className="w-3 h-3"/>Copy</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-1.5 mb-2"><div className="w-5 h-5 rounded bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center"><Sparkles className="w-3 h-3 text-white"/></div><span className="text-sm font-semibold">PromptForge</span></div>
          <p className="text-xs text-muted-foreground">AI-Powered System Prompt Generator for Business</p>
        </div>
      </footer>
    </div>
  );
}
