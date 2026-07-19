"use client";

import { useState } from "react";
import { NavBar } from "@/app/ui/NavBar";
import { LanguageToggle } from "@/app/ui/LanguageToggle";
import { UploadZone } from "@/app/ui/UploadZone";
import { Button } from "@/app/ui/Button";
import { InsightCard } from "@/app/ui/InsightCard";
import { QuestionItem } from "@/app/ui/QuestionItem";
import { TrustCard } from "@/app/ui/TrustCard";
import homeData from "@/data/home.json";
import { Typography } from "@/app/ui/Typography";
import { Footer } from "@/app/ui/Footer";

// react icons.
import { IoWarningOutline } from "react-icons/io5";
import { LuNewspaper } from "react-icons/lu";
import { TbReportAnalytics } from "react-icons/tb";
import { ReportHeader } from "@/app/ui/ReportHeader";
import { AnalysisProgress } from "@/app/ui/loading/AnalysisProgress";

export default function Home() {
  const [language, setLanguage] = useState("en");
  const [status, setStatus] = useState("idle");

  const handleUpload = () => {
    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
    }, 2000);
  };

  const handleQuestionClick = (questionText) => {
    alert(`Preparing detailed explanation for: "${questionText}"`);
  };

  const { nav, hero, uploadCard, results, questions, trust, footer, analysisProgress } = homeData;

  return (
    <div className="antialiased bg-surface overflow-x-hidden">
      {/* TopNavBar */}
      <NavBar
        brand={nav.brand}
        links={nav.links}
        signInLabel={nav.signInLabel}
      />

      {/* Main Column */}
      <main className="pt-xxl pb-xl px-gutter max-w-[800px] mx-auto">
        {/* Hero Section */}
        <section className="mt-xxl mb-xl text-center flex flex-col gap-md items-center">
          <Typography
            variant="display-lg"
            className="text-primary tracking-tight mx-auto"
          >
            {hero.title}
          </Typography>
          <Typography
            variant="body-lg"
            className="font-body-lg text-body-lg text-on-surface-variant max-w-[500px]"
          >
            {hero.description}
          </Typography>
          <Typography
            variant="label-sm"
            className="font-label-sm text-label-sm text-outline px-md py-xs bg-surface-container-low rounded-full border border-outline-variant uppercase tracking-widest"
          >
            {hero.disclaimer}
          </Typography>
        </section>

        {/* Centered Upload Card */}
        <section className="mb-xxl">
          <div className="bg-surface-container-low rounded-md border border-outline-variant p-lg shadow-sm">
            <div className="flex justify-between items-center mb-md">
              <div className="flex items-center gap-sm">
                <span className="font-label-md text-label-md text-on-surface">
                  {/* {uploadCard.title}*/}
                  <LuNewspaper size={22} />
                </span>
                <Typography
                  variant="body-lg"
                  className="material-symbols-outlined text-primary"
                >
                  Upload Report
                </Typography>
              </div>

              {/* Language Toggle */}
              <LanguageToggle
                value={language}
                onChange={setLanguage}
                options={uploadCard.languages}
              />
            </div>

            {/* Drag & Drop Area */}
            <UploadZone
              dropText={uploadCard.dropText}
              dropSubtext={uploadCard.dropSubtext}
              onUpload={handleUpload}
            />

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-md">
              <Button
                variant="primary"
                size="lg"
                icon={<TbReportAnalytics size={24} />}
                onClick={handleUpload}
                className="flex-grow py-md"
              >
                {uploadCard.primaryAction}
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={handleUpload}
                className="flex-grow py-md"
              >
                {uploadCard.secondaryAction}
              </Button>
            </div>
          </div>
        </section>

        {status === "loading" && <AnalysisProgress {...analysisProgress} />}

        {status === "success" && (
          <>
            {/* Result Preview Section (Demo State) */}
            <section className="border-t border-outline-variant pt-xxl">
              <ReportHeader {...homeData.reportHeader} />
              <div className="flex items-center justify-between mb-lg">
                <Typography
                  variant="headline-md"
                  className="font-headline-md text-headline-md text-primary"
                >
                  {results.sectionTitle}
                </Typography>
                <div className="flex items-center gap-xs text-amber-400 bg-amber-400/10 px-md py-1 rounded-full border border-amber-400/20">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider font-bold">
                    {/* {results.statusBadge}*/}
                    <IoWarningOutline size={22} />
                  </span>
                  <Typography
                    variant="body-sm"
                    className="material-symbols-outlined uppercase"
                  >
                    Consult soon
                  </Typography>
                </div>
              </div>

              {/* Insights List */}
              <div className="flex flex-col gap-md">
                {results.items.map((item) => (
                  <InsightCard
                    key={item.id}
                    name={item.name}
                    value={item.value}
                    unit={item.unit}
                    status={item.status}
                  >
                    {item.descriptions[language]}
                  </InsightCard>
                ))}
              </div>

              {/* Questions Module */}
              <div className="mt-xl">
                <Typography className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-md">
                  {questions.title}
                </Typography>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                  {questions.items.map((q) => (
                    <QuestionItem
                      key={q.id}
                      question={q.text}
                      onClick={() => handleQuestionClick(q.text)}
                    />
                  ))}
                </div>
              </div>
            </section>

          </>
        )}
            {/* Trust Points Bento */}
            <section className="mt-xxl grid grid-cols-1 md:grid-cols-3 gap-md">
              {trust.map((item) => (
                <TrustCard
                  key={item.title}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </section>
      </main>

      {/* Footer */}
      <Footer {...homeData.footer} />
    </div>
  );
}
