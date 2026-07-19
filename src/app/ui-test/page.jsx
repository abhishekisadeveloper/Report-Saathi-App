"use client";

import { useState } from "react";
import { Typography } from "@/app/ui/Typography";

export default function Home() {
  const [searchVal, setSearchVal] = useState("");
  const [selectedResult, setSelectedResult] = useState("all");

  const colors = [
    { name: "Canvas Base", hex: "#0A0A0A", desc: "Main page background", variable: "bg-canvas-base" },
    { name: "Canvas Card", hex: "#1A1A1A", desc: "Surface for cards and layout blocks", variable: "bg-canvas-card" },
    { name: "Canvas Overlay", hex: "#242424", desc: "Modals, tooltips, interactive overlays", variable: "bg-canvas-overlay" },
    { name: "Border Subtle", hex: "#2A2A2A", desc: "Hairlines and outline separators", variable: "border-border-subtle" },
    { name: "Text Offwhite", hex: "#EDEDED", desc: "Primary title and body text", variable: "text-text-offwhite" },
    { name: "Text Muted Gray", hex: "#A1A1A1", desc: "Secondary text and captions", variable: "text-text-muted-gray" },
    
    // Status colors
    { name: "Status Success", hex: "#10B981", desc: "Normal medical results", variable: "bg-status-success" },
    { name: "Status Warning", hex: "#F59E0B", desc: "Borderline medical results", variable: "bg-status-warning" },
    { name: "Status Critical", hex: "#EF4444", desc: "Needs Attention or Critical results", variable: "bg-status-critical" },
  ];

  const m3Colors = [
    { name: "Primary", hex: "#ffffff", on: "#2f3131", var: "bg-primary" },
    { name: "Secondary", hex: "#c7c6c6", on: "#2f3131", var: "bg-secondary" },
    { name: "Tertiary", hex: "#ffffff", on: "#003824", var: "bg-tertiary" },
    { name: "Surface", hex: "#131313", on: "#e5e2e1", var: "bg-surface" },
    { name: "Surface Dim", hex: "#131313", on: "#e5e2e1", var: "bg-surface-dim" },
    { name: "Surface Bright", hex: "#3a3939", on: "#e5e2e1", var: "bg-surface-bright" },
    { name: "Surface Container", hex: "#201f1f", on: "#e5e2e1", var: "bg-surface-container" },
    { name: "Surface Container High", hex: "#2a2a2a", on: "#e5e2e1", var: "bg-surface-container-high" },
    { name: "Outline", hex: "#8e9192", on: "#0e0e0e", var: "bg-outline" },
    { name: "Error", hex: "#ffb4ab", on: "#690005", var: "bg-error" },
  ];

  const reportItems = [
    { name: "Hemoglobin (Hb)", value: "11.2 g/dL", status: "attention", range: "12.0 - 16.0 g/dL", desc: "Slightly low. This indicates mild anemia, which might contribute to feeling tired or fatigued. Focus on iron-rich foods." },
    { name: "Thyroid Stimulating Hormone (TSH)", value: "4.8 mIU/L", status: "borderline", range: "0.4 - 4.5 mIU/L", desc: "Upper border of normal. Suggests early stage sluggish thyroid activity. Worth tracking in 3 months." },
    { name: "Vitamin D3 (25-OH)", value: "18.5 ng/mL", status: "attention", range: "30.0 - 100.0 ng/mL", desc: "Deficient. Can impact bone density, immune strength, and muscle health. Supplementation is recommended." },
    { name: "White Blood Cells (WBC)", value: "6,400 /µL", status: "normal", range: "4,000 - 11,000 /µL", desc: "Perfectly normal. Indicates a stable immune system ready to fight off standard infections." },
    { name: "Platelet Count", value: "250,000 /µL", status: "normal", range: "150,000 - 450,000 /µL", desc: "Healthy level. Essential for proper blood clotting and wound recovery." },
  ];

  return (
    <div className="flex-1 bg-canvas-base min-h-screen text-text-offwhite font-inter selection:bg-text-offwhite selection:text-canvas-base pb-32">
      
      {/* HEADER SECTION */}
      <header className="border-b border-border-subtle py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-status-success animate-pulse" />
              <Typography variant="label-sm" color="text-muted-gray" className="uppercase tracking-widest">
                Design System Showcase
              </Typography>
            </div>
            <Typography variant="display-lg" className="mt-1 font-semibold tracking-tight text-white">
              ReportSaathi
            </Typography>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded bg-canvas-overlay border border-border-subtle text-xs text-text-muted-gray font-mono">
              Tailwind CSS v4
            </span>
            <span className="px-3 py-1 rounded bg-canvas-overlay border border-border-subtle text-xs text-text-muted-gray font-mono">
              Next.js 16
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 mt-16 space-y-24">
        
        {/* DESIGN PERSPECTIVE BRIEF */}
        <section className="bg-canvas-card border border-border-subtle rounded-lg p-8 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 opacity-[0.03] text-9xl font-bold select-none pointer-events-none pr-8 pb-4">
            Brief
          </div>
          <div className="max-w-3xl">
            <Typography variant="headline-md" className="text-white mb-4">
              Calm, Authoritative & Empathetic
            </Typography>
            <Typography variant="body-lg" color="text-muted-gray" className="mb-6 leading-relaxed">
              Designed for a medical context, ReportSaathi prioritizes clarity and peace of mind over visual noise. 
              The aesthetic is a fusion of modern minimalism and a knowledge-first interface. It uses deep charcoal canvases, tonal layering, and precise typography to put health insights at the center.
            </Typography>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-border-subtle/50">
              <div>
                <Typography variant="label-sm" className="uppercase tracking-wider text-white block mb-1">
                  Primary Canvas
                </Typography>
                <Typography variant="body-md" color="text-muted-gray">
                  Deep base canvas (#0A0A0A) & cards (#1A1A1A) to reduce reading strain.
                </Typography>
              </div>
              <div>
                <Typography variant="label-sm" className="uppercase tracking-wider text-white block mb-1">
                  Legibility First
                </Typography>
                <Typography variant="body-md" color="text-muted-gray">
                  Inter typography with generous line heights and tracking setups.
                </Typography>
              </div>
              <div>
                <Typography variant="label-sm" className="uppercase tracking-wider text-white block mb-1">
                  Functional Colors
                </Typography>
                <Typography variant="body-md" color="text-muted-gray">
                  Success, Warning, and Critical tones reserved strictly for health metrics.
                </Typography>
              </div>
            </div>
          </div>
        </section>

        {/* 1. TYPOGRAPHY SHOWCASE */}
        <section className="space-y-6">
          <div className="border-b border-border-subtle pb-4">
            <Typography variant="headline-lg" className="text-white">
              01. Typography
            </Typography>
            <Typography variant="body-md" color="text-muted-gray">
              Utilizing the Inter typeface, specifically engineered for clarity in medical reports.
            </Typography>
          </div>

          <div className="bg-canvas-card border border-border-subtle rounded-lg divide-y divide-border-subtle overflow-hidden">
            
            {/* display-lg */}
            <div className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <Typography variant="display-lg" className="text-white">
                  Report Explanation
                </Typography>
              </div>
              <div className="text-left lg:text-right font-mono text-xs text-text-muted-gray whitespace-nowrap bg-canvas-base/50 p-3 rounded border border-border-subtle/50">
                <div>Variant: display-lg</div>
                <div>Size: 48px / LH: 56px</div>
                <div>Weight: SemiBold (600)</div>
              </div>
            </div>

            {/* headline-lg */}
            <div className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <Typography variant="headline-lg" className="text-white">
                  Complete Blood Count Summary
                </Typography>
              </div>
              <div className="text-left lg:text-right font-mono text-xs text-text-muted-gray whitespace-nowrap bg-canvas-base/50 p-3 rounded border border-border-subtle/50">
                <div>Variant: headline-lg</div>
                <div>Size: 32px (28px mob) / LH: 40px</div>
                <div>Weight: SemiBold (600)</div>
              </div>
            </div>

            {/* headline-md */}
            <div className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <Typography variant="headline-md" className="text-white">
                  Key Findings to Focus On
                </Typography>
              </div>
              <div className="text-left lg:text-right font-mono text-xs text-text-muted-gray whitespace-nowrap bg-canvas-base/50 p-3 rounded border border-border-subtle/50">
                <div>Variant: headline-md</div>
                <div>Size: 24px / LH: 32px</div>
                <div>Weight: Medium (500)</div>
              </div>
            </div>

            {/* body-lg */}
            <div className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <Typography variant="body-lg" className="text-text-offwhite leading-relaxed">
                  Your hemoglobin level is slightly below the reference range. While this indicates mild anemia, it is quite common and manageable. Incorporating iron-rich foods into your diet is a good next step.
                </Typography>
              </div>
              <div className="text-left lg:text-right font-mono text-xs text-text-muted-gray whitespace-nowrap bg-canvas-base/50 p-3 rounded border border-border-subtle/50 h-fit">
                <div>Variant: body-lg</div>
                <div>Size: 18px / LH: 28px</div>
                <div>Weight: Regular (400)</div>
              </div>
            </div>

            {/* body-md */}
            <div className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <Typography variant="body-md" className="text-text-muted-gray leading-relaxed">
                  This test measures the amount of thyroid stimulating hormone in your blood. High values usually mean your thyroid gland is working harder than usual, suggesting a sluggish performance.
                </Typography>
              </div>
              <div className="text-left lg:text-right font-mono text-xs text-text-muted-gray whitespace-nowrap bg-canvas-base/50 p-3 rounded border border-border-subtle/50 h-fit">
                <div>Variant: body-md</div>
                <div>Size: 16px / LH: 24px</div>
                <div>Weight: Regular (400)</div>
              </div>
            </div>

            {/* label-md */}
            <div className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <Typography variant="label-md" className="text-white uppercase tracking-wider">
                  Normal Range Reference
                </Typography>
              </div>
              <div className="text-left lg:text-right font-mono text-xs text-text-muted-gray whitespace-nowrap bg-canvas-base/50 p-3 rounded border border-border-subtle/50">
                <div>Variant: label-md</div>
                <div>Size: 14px / LH: 20px</div>
                <div>Weight: Medium (500) / Track: 0.01em</div>
              </div>
            </div>

            {/* label-sm */}
            <div className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <Typography variant="label-sm" className="text-text-muted-gray uppercase tracking-widest font-semibold">
                  NEEDS ATTENTION
                </Typography>
              </div>
              <div className="text-left lg:text-right font-mono text-xs text-text-muted-gray whitespace-nowrap bg-canvas-base/50 p-3 rounded border border-border-subtle/50">
                <div>Variant: label-sm</div>
                <div>Size: 12px / LH: 16px</div>
                <div>Weight: SemiBold (600) / Track: 0.03em</div>
              </div>
            </div>

          </div>
        </section>

        {/* 2. COLOR PALETTE SWATCHES */}
        <section className="space-y-8">
          <div className="border-b border-border-subtle pb-4">
            <Typography variant="headline-lg" className="text-white">
              02. Color Palette & Tonal Layering
            </Typography>
            <Typography variant="body-md" color="text-muted-gray">
              A premium, low-contrast system designed around Deep Charcoal levels to maintain professional authority and ease eye strain.
            </Typography>
          </div>

          <div className="space-y-6">
            <Typography variant="headline-md" className="text-white">
              ReportSaathi Canvas Elements & Accent Colors
            </Typography>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {colors.map((c) => (
                <div key={c.name} className="bg-canvas-card border border-border-subtle rounded-lg p-6 flex flex-col justify-between h-40">
                  <div className="flex justify-between items-start">
                    <div>
                      <Typography variant="body-lg" className="text-white font-medium">
                        {c.name}
                      </Typography>
                      <Typography variant="label-sm" color="text-muted-gray" className="font-mono mt-1 block">
                        {c.hex}
                      </Typography>
                    </div>
                    <div className={`h-8 w-8 rounded ${c.variable} border border-border-subtle/50`} />
                  </div>
                  <Typography variant="body-md" color="text-muted-gray" className="text-sm mt-4">
                    {c.desc}
                  </Typography>
                </div>
              ))}
            </div>
          </div>

          {/* M3 Material Tokens Mapping */}
          <div className="space-y-6">
            <Typography variant="headline-md" className="text-white">
              Material Design 3 (M3) Token Maps
            </Typography>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {m3Colors.map((c) => (
                <div key={c.name} className="bg-canvas-card border border-border-subtle rounded-lg p-4 flex flex-col justify-between h-28">
                  <div className="flex justify-between items-start gap-2">
                    <Typography variant="label-sm" className="font-semibold text-white leading-tight">
                      {c.name}
                    </Typography>
                    <div className={`h-5 w-5 rounded ${c.var} border border-border-subtle/50 flex-shrink-0`} />
                  </div>
                  <div className="font-mono text-[11px] text-text-muted-gray">
                    {c.hex}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE COMPONENTS */}
        <section className="space-y-8">
          <div className="border-b border-border-subtle pb-4">
            <Typography variant="headline-lg" className="text-white">
              03. Components
            </Typography>
            <Typography variant="body-md" color="text-muted-gray">
              Clean buttons, focus-states for search boxes, report summaries, and data-categorization chips.
            </Typography>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Buttons & Input */}
            <div className="bg-canvas-card border border-border-subtle rounded-lg p-8 space-y-8">
              {/* Buttons */}
              <div className="space-y-4">
                <Typography variant="label-md" className="text-white uppercase tracking-wider block">
                  Buttons
                </Typography>
                <div className="flex flex-wrap gap-4">
                  <button className="px-5 py-2.5 rounded bg-[#EDEDED] text-[#0A0A0A] font-semibold text-sm hover:bg-[#FFFFFF] transition-all cursor-pointer">
                    Primary Button
                  </button>
                  <button className="px-5 py-2.5 rounded border border-border-subtle bg-transparent text-text-offwhite font-medium text-sm hover:bg-[#1C1B1B] hover:border-text-muted-gray transition-all cursor-pointer">
                    Secondary Ghost
                  </button>
                  <button className="px-5 py-2.5 rounded bg-transparent text-text-muted-gray font-medium text-sm hover:text-white transition-all cursor-pointer">
                    Tertiary Text
                  </button>
                </div>
              </div>

              {/* Search input styles */}
              <div className="space-y-4">
                <Typography variant="label-md" className="text-white uppercase tracking-wider block">
                  Search Hero & Standard Input
                </Typography>
                <div className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder="Search reports or symptoms... (Active focus demo)" 
                      value={searchVal}
                      onChange={(e) => setSearchVal(e.target.value)}
                      className="w-full bg-[#1A1A1A] border border-border-subtle rounded px-4 py-3.5 text-text-offwhite text-sm placeholder:text-text-muted-gray focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                    />
                    <span className="text-[11px] text-text-muted-gray mt-1 block">
                      Search input uses a slight white outline-ring glow upon focus.
                    </span>
                  </div>
                </div>
              </div>

              {/* Insight Chips */}
              <div className="space-y-4">
                <Typography variant="label-md" className="text-white uppercase tracking-wider block">
                  Insight Chips
                </Typography>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-[#242424] border border-border-subtle text-text-muted-gray text-xs font-medium cursor-pointer hover:text-white transition-colors">
                    Blood Work
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-[#242424] border border-border-subtle text-text-muted-gray text-xs font-medium cursor-pointer hover:text-white transition-colors">
                    Radiology
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-[#242424] border border-border-subtle text-text-muted-gray text-xs font-medium cursor-pointer hover:text-white transition-colors">
                    Thyroid Profile
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-[#242424] border border-border-subtle text-text-muted-gray text-xs font-medium cursor-pointer hover:text-white transition-colors">
                    Lipid Panel
                  </span>
                </div>
              </div>
            </div>

            {/* Cards & Elevation Layers */}
            <div className="bg-canvas-card border border-border-subtle rounded-lg p-8 space-y-8">
              
              {/* Report Summary Card mock */}
              <div className="space-y-4">
                <Typography variant="label-md" className="text-white uppercase tracking-wider block">
                  Elevation / Layer 1 (Surface #1A1A1A, Padding 24px)
                </Typography>
                <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded p-6">
                  <div className="flex justify-between items-start border-b border-border-subtle pb-3 mb-3">
                    <div>
                      <Typography variant="headline-md" className="text-white">
                        Complete Blood Count
                      </Typography>
                      <Typography variant="body-md" color="text-muted-gray" className="text-xs">
                        Dr. Lal PathLabs • Dec 14, 2026
                      </Typography>
                    </div>
                    <span className="px-2 py-1 rounded bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20 text-[10px] uppercase font-bold tracking-widest">
                      2 issues found
                    </span>
                  </div>
                  <Typography variant="body-md" color="text-muted-gray" className="leading-relaxed">
                    Overall report indicates mild deficiency in iron levels (Hemoglobin) and low Vitamin D3. Other elements like WBC and platelet counts are within target range.
                  </Typography>
                </div>
              </div>

              {/* Float Overlays */}
              <div className="space-y-4">
                <Typography variant="label-md" className="text-white uppercase tracking-wider block">
                  Layer 2 (Overlays / Modals #242424)
                </Typography>
                <div className="bg-[#242424] border border-border-subtle rounded p-5 relative">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-status-warning" />
                    <Typography variant="label-sm" className="text-white font-semibold uppercase">
                      Thyroid Sluggishness Definition
                    </Typography>
                  </div>
                  <Typography variant="body-md" color="text-muted-gray" className="text-sm leading-relaxed">
                    A TSH level above 4.5 mIU/L means your pituitary gland is releasing more hormones than usual to stimulate the thyroid, suggesting the thyroid gland is functioning slightly below normal speed.
                  </Typography>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 4. REAL PRODUCT MOCKUP: MEDICAL REPORT EXPLANATION */}
        <section className="space-y-6">
          <div className="border-b border-border-subtle pb-4">
            <Typography variant="headline-lg" className="text-white">
              04. Live Application Mockup: Calm Medical Companion
            </Typography>
            <Typography variant="body-md" color="text-muted-gray">
              Demonstrating how the design system layout capped at 800px vertical column, status indicators, and clean rows look in an actual application scenario.
            </Typography>
          </div>

          {/* Centered search-first and reading layout */}
          <div className="max-w-[800px] mx-auto space-y-8 mt-8">
            
            {/* Narrative explanation summary */}
            <div className="bg-canvas-card border border-border-subtle rounded-lg p-8 space-y-6">
              
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle/50 pb-4">
                <div>
                  <Typography variant="label-sm" color="text-muted-gray" className="uppercase tracking-widest font-semibold">
                    Analysis Result
                  </Typography>
                  <Typography variant="headline-md" className="text-white mt-1">
                    Your Report Explained in Simple Words
                  </Typography>
                </div>
                
                {/* Result filtering controls */}
                <div className="flex rounded-md bg-canvas-base p-1 border border-border-subtle">
                  <button 
                    onClick={() => setSelectedResult("all")}
                    className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${selectedResult === "all" ? "bg-[#242424] text-white" : "text-text-muted-gray hover:text-white"}`}
                  >
                    All Items
                  </button>
                  <button 
                    onClick={() => setSelectedResult("attention")}
                    className={`px-3 py-1 text-xs rounded transition-all cursor-pointer ${selectedResult === "attention" ? "bg-[#242424] text-white" : "text-text-muted-gray hover:text-white"}`}
                  >
                    Attention ({reportItems.filter(x => x.status !== 'normal').length})
                  </button>
                </div>
              </div>

              {/* Narrative Summary paragraph */}
              <div className="space-y-4">
                <Typography variant="body-lg" className="text-text-offwhite leading-relaxed">
                  Overall, your blood report suggests that you are in good general health, with your immune system and clotting factors working perfectly. 
                </Typography>
                <Typography variant="body-lg" className="text-text-offwhite leading-relaxed">
                  However, we found <strong className="text-white">two items</strong> that require some attention: you have a slight deficiency in iron levels (mild anemia) and your Vitamin D3 levels are lower than optimal. Your thyroid indicator is at the borderline limit and is worth monitoring.
                </Typography>
              </div>

              {/* Safety medical disclaimer */}
              <div className="p-4 bg-canvas-base border-l-2 border-status-warning rounded bg-opacity-40">
                <Typography variant="label-sm" className="text-status-warning font-semibold block mb-1">
                  MEDICAL DISCLAIMER
                </Typography>
                <Typography variant="body-md" color="text-muted-gray" className="text-xs leading-relaxed">
                  ReportSaathi is an AI summary tool for informational purposes only. It does not replace clinical consultation, prescription diagnosis, or official advice from healthcare professionals.
                </Typography>
              </div>
            </div>

            {/* List of blood work results with left border status indicators */}
            <div className="bg-canvas-card border border-border-subtle rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-border-subtle bg-canvas-base/30">
                <Typography variant="label-sm" className="text-white font-semibold tracking-wider">
                  INDIVIDUAL TEST VALUES
                </Typography>
              </div>

              <div className="divide-y divide-border-subtle">
                {reportItems
                  .filter(item => selectedResult === "all" || item.status !== "normal")
                  .map((item) => {
                    const isNormal = item.status === "normal";
                    const isBorderline = item.status === "borderline";
                    const statusColor = isNormal 
                      ? "border-status-success" 
                      : isBorderline 
                        ? "border-status-warning" 
                        : "border-status-critical";

                    const badgeBg = isNormal 
                      ? "bg-status-success/10 text-status-success border-status-success/20" 
                      : isBorderline 
                        ? "bg-status-warning/10 text-status-warning border-status-warning/20" 
                        : "bg-status-critical/10 text-status-critical border-status-critical/20";

                    return (
                      <div key={item.name} className={`p-6 border-l-4 ${statusColor} transition-all hover:bg-canvas-overlay/40`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <div>
                            <Typography variant="headline-md" className="text-white text-lg font-medium">
                              {item.name}
                            </Typography>
                            <span className="text-[11px] text-text-muted-gray block mt-0.5">
                              Reference: {item.range}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <Typography variant="headline-md" className="text-white text-base font-semibold">
                              {item.value}
                            </Typography>
                            <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border ${badgeBg}`}>
                              {item.status === 'normal' ? 'Normal' : item.status === 'borderline' ? 'Borderline' : 'Needs Attention'}
                            </span>
                          </div>
                        </div>
                        
                        <Typography variant="body-md" color="text-muted-gray" className="text-sm leading-relaxed mt-3">
                          {item.desc}
                        </Typography>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Preparation / Specialist Card mock */}
            <div className="bg-canvas-card border border-border-subtle rounded-lg p-6">
              <Typography variant="label-sm" color="text-muted-gray" className="uppercase tracking-widest font-semibold block mb-4">
                Recommended Specialist
              </Typography>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <Typography variant="headline-md" className="text-white text-lg">
                    General Physician / Endocrinologist
                  </Typography>
                  <Typography variant="body-md" color="text-muted-gray" className="text-sm mt-1">
                    Based on low Vitamin D3 and TSH levels, consult a General Physician first or an Endocrinologist for thyroid-specific insights.
                  </Typography>
                </div>
                <button className="px-4 py-2 text-xs rounded bg-white text-[#0A0A0A] font-semibold hover:bg-zinc-200 transition-colors whitespace-nowrap cursor-pointer">
                  Find Doctor
                </button>
              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
}
