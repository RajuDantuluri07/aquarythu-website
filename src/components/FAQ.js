"use client";
import { useState } from 'react';

import { L } from './LangProvider';

const TE = {"What is AquaRythu?": ["AquaRythu అంటే ఏమిటి?", "AquaRythu భారతదేశంలోని రొయ్యల రైతుల కోసం రూపొందించిన రొయ్యల ఫార్మ్ నిర్వహణ సాఫ్ట్‌వేర్. ఇది కాగితపు లాగ్ బుక్ స్థానంలో ప్రతి చెరువు ఫీడ్, ట్రే చెక్‌లు, నీటి నాణ్యత, శాంప్లింగ్, ఖర్చులు, హార్వెస్ట్‌ల డిజిటల్ రికార్డులను ఉంచుతుంది, ఆ డేటాతో స్మార్ట్ ఫీడ్ సూచనలు ఇస్తుంది."], "Which shrimp species does AquaRythu support?": ["AquaRythu ఏ రొయ్యల జాతికి మద్దతు ఇస్తుంది?", "ప్రస్తుతం AquaRythu పసిఫిక్ వైట్ ష్రింప్ (లిటోపెనేయస్ వనామీ)కి మద్దతు ఇస్తుంది. దీని ఫీడ్ ప్లాన్లు, పెరుగుదల ట్రాకింగ్, FCR లెక్కలు వనామీ సాగు కోసం రూపొందించబడ్డాయి."], "Is AquaRythu free to use?": ["AquaRythu ఉచితంగా వాడవచ్చా?", "అవును, app.aquarythu.comలో ఉచితంగా ప్రారంభించవచ్చు. 1 ఫార్మ్, 2 చెరువులకు రోజువారీ చెరువు రికార్డులు, స్మార్ట్ ఫీడ్ ఉచితం. చెల్లింపు ప్లాన్లలో సప్లిమెంట్లు, క్రాప్ రిపోర్ట్‌లు, లాభ విశ్లేషణ ఉంటాయి: క్రాప్ పాస్ పంటకు ₹99, PRO సంవత్సరానికి ₹299, ఎంటర్‌ప్రైజ్ సంవత్సరానికి ₹999."], "What is the difference between blind feeding and Smart Feed?": ["బ్లైండ్ ఫీడింగ్‌కు, స్మార్ట్ ఫీడ్‌కు తేడా ఏమిటి?", "ట్రే రీడింగ్‌లు నమ్మదగినవి కాకముందు, కల్చర్ మొదటి రోజుల కోసం ఇచ్చే స్థిర ఫీడ్ ప్లాన్ బ్లైండ్ ఫీడింగ్: నర్సరీ సీడ్‌కు DOC 1–10, హేచరీ సీడ్‌కు DOC 1–30. ఆ తర్వాత స్మార్ట్ ఫీడ్ ట్రే పరిశీలనలు, DOC, అంచనా బయోమాస్, ఇటీవలి ఫీడింగ్ చరిత్ర ఆధారంగా ప్రతిరోజూ ఫీడ్‌ను సర్దుబాటు చేస్తుంది."], "How does AquaRythu calculate FCR?": ["AquaRythu FCR ఎలా లెక్కిస్తుంది?", "FCR (ఫీడ్ కన్వర్షన్ రేషియో) అంటే మొత్తం వేసిన ఫీడ్‌ను ఉత్పత్తి అయిన రొయ్యల బయోమాస్‌తో భాగించడం. మీరు నమోదు చేసిన ఫీడ్ రౌండ్లు, శాంప్లింగ్ డేటా (సగటు శరీర బరువు, సర్వైవల్) నుంచి AquaRythu దీన్ని ఆటోమేటిక్‌గా లెక్కిస్తుంది, కాబట్టి పంట సమయంలో, హార్వెస్ట్ సమయంలో ప్రతి చెరువు FCR చూడవచ్చు."], "Does the AquaRythu app work offline?": ["AquaRythu యాప్ ఆఫ్‌లైన్‌లో పనిచేస్తుందా?", "అవును. ఇంటర్నెట్ లేకపోయినా చెరువు దగ్గర ఫీడ్ రౌండ్లు, ట్రే చెక్‌లు, శాంప్లింగ్ నమోదు చేయవచ్చు. రికార్డులు ఫోన్‌లో సేవ్ అవుతాయి, కనెక్షన్ వచ్చాక ఆటోమేటిక్‌గా సింక్ అవుతాయి."], "Which languages does AquaRythu support?": ["AquaRythu ఏ భాషలకు మద్దతు ఇస్తుంది?", "AquaRythu 8 భాషల్లో లభ్యం: ఇంగ్లీష్, తెలుగు, హిందీ, తమిళం, బెంగాలీ, గుజరాతీ, మలయాళం, ఒడియా."], "Can my farm team use AquaRythu?": ["నా ఫార్మ్ టీమ్ AquaRythu వాడవచ్చా?", "అవును. ఫార్మ్ యజమానులు సూపర్‌వైజర్లను, కార్మికులను ఇమెయిల్ ద్వారా ఆహ్వానించవచ్చు, ప్రతి ఒక్కరికి పాత్ర ఆధారిత అనుమతులు ఉంటాయి. కార్మికులను వారికి కేటాయించిన చెరువులకే పరిమితం చేయవచ్చు, ఆర్థిక సమాచారం యజమానికి మాత్రమే కనిపిస్తుంది."], "Can I manage multiple farms and ponds?": ["నేను అనేక ఫార్మ్‌లు, చెరువులు నిర్వహించవచ్చా?", "అవును. అనేక ఫార్మ్‌లను, ప్రతి ఫార్మ్‌లో అనేక చెరువులను చేర్చి, ప్రతి చెరువు పంటను విడిగా ట్రాక్ చేయవచ్చు. చేర్చగలిగే ఫార్మ్‌లు, చెరువుల సంఖ్య మీ ప్లాన్‌పై ఆధారపడి ఉంటుంది."], "Which devices does AquaRythu run on?": ["AquaRythu ఏ పరికరాల్లో పనిచేస్తుంది?", "AquaRythu Google Playలో ఆండ్రాయిడ్ యాప్‌గా, ఫోన్, టాబ్లెట్, కంప్యూటర్ బ్రౌజర్‌లో app.aquarythu.comలో వెబ్ యాప్‌గా లభిస్తుంది."]};

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  // Answer-engine friendly: each answer opens with a direct one-sentence
  // answer and stands on its own without the question. Keep every claim true
  // for the live product; prices here must match /pricing and the app (app_config pricing).
  const faqs = [
    {
      question: "What is AquaRythu?",
      answer: "AquaRythu is shrimp farm management software for shrimp farmers in India. It replaces the paper farm log book with digital records of feed, tray checks, water quality, sampling, expenses and harvests for every pond, and uses that data to give Smart Feed recommendations."
    },
    {
      question: "Which shrimp species does AquaRythu support?",
      answer: "AquaRythu currently supports Pacific white shrimp (Litopenaeus vannamei). Its feed plans, growth tracking and FCR calculations are built for Vannamei culture."
    },
    {
      question: "Is AquaRythu free to use?",
      answer: "Yes, you can start free at app.aquarythu.com. Daily pond records and Smart Feed are free for 1 farm and 2 ponds. Paid plans add supplements, crop reports and profit analytics: Crop Pass ₹99 per crop, PRO ₹299 per year and Enterprise ₹999 per year."
    },
    {
      question: "What is the difference between blind feeding and Smart Feed?",
      answer: "Blind feeding is a fixed feed plan for the early days of culture, before tray readings are reliable: DOC 1–10 for nursery-raised seed and DOC 1–30 for hatchery seed. After that, Smart Feed adjusts each day's feed using tray observations, days of culture (DOC), estimated biomass and recent feeding history."
    },
    {
      question: "How does AquaRythu calculate FCR?",
      answer: "FCR (feed conversion ratio) is the total feed given divided by the shrimp biomass produced. AquaRythu calculates it automatically from your logged feed rounds and sampling data (average body weight and survival), so you can see FCR for each pond during the crop and at harvest."
    },
    {
      question: "Does the AquaRythu app work offline?",
      answer: "Yes. You can record feed rounds, tray checks and sampling at the pond without internet. Records are saved on the phone and sync automatically when the connection returns."
    },
    {
      question: "Which languages does AquaRythu support?",
      answer: "AquaRythu is available in 8 languages: English, Telugu, Hindi, Tamil, Bengali, Gujarati, Malayalam and Odia."
    },
    {
      question: "Can my farm team use AquaRythu?",
      answer: "Yes. Farm owners can invite supervisors and workers by email, and each person gets role-based access. Workers can be limited to the ponds they are assigned to, and financial information stays restricted to the owner."
    },
    {
      question: "Can I manage multiple farms and ponds?",
      answer: "Yes. You can add several farms, each with multiple ponds, and track every pond's crop separately. The number of farms and ponds you can add depends on your plan."
    },
    {
      question: "Which devices does AquaRythu run on?",
      answer: "AquaRythu is available as an Android app on Google Play and as a web app at app.aquarythu.com in any phone, tablet or computer browser."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="faq-section section" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container">
        <div className="faq-header">
          <h2><L en="Frequently Asked Questions" te="తరచుగా అడిగే ప్రశ్నలు" /></h2>
          <p><L en="Answers to common questions about AquaRythu shrimp farm management software." te="AquaRythu రొయ్యల ఫార్మ్ నిర్వహణ సాఫ్ట్‌వేర్ గురించి సాధారణ ప్రశ్నలకు సమాధానాలు." /></p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
            >
              <h3 className="faq-heading">
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => toggleFAQ(index)}
                >
                  <span><L en={faq.question} te={TE[faq.question][0]} /></span>
                  <span className="faq-icon" aria-hidden="true">{openIndex === index ? '−' : '+'}</span>
                </button>
              </h3>
              <div
                id={`faq-answer-${index}`}
                className="faq-answer-wrapper"
                style={{ maxHeight: openIndex === index ? '600px' : '0' }}
              >
                <div className="faq-answer">
                  <L en={faq.answer} te={TE[faq.question][1]} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .faq-section {
          background-color: var(--color-bg-deep);
          padding: 60px 0;
        }

        .faq-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .faq-header h2 {
          font-family: var(--font-main);
          font-size: 42px;
          line-height: 1.15;
          font-weight: 600;
          letter-spacing: -1px;
          color: #0B1B33;
          margin-bottom: 16px;
        }

        .faq-header p {
          font-family: var(--font-main);
          font-size: 16px;
          line-height: 26px;
          font-weight: 400;
          color: #52647A;
        }

        .faq-list {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          background-color: #ffffff;
          border: 1px solid var(--color-border);
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .faq-item:hover {
          border-color: var(--color-primary);
        }

        .faq-item.active {
          border-color: var(--color-primary);
          box-shadow: 0 4px 20px rgba(1, 127, 227, 0.1);
        }

        .faq-heading {
          margin: 0;
          font-size: inherit;
        }

        .faq-question {
          font-family: inherit;
          width: 100%;
          text-align: left;
          padding: 24px;
          background: none;
          border: none;
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--color-text-main);
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .faq-icon {
          font-size: 1.5rem;
          color: var(--color-primary);
          transition: transform 0.3s ease;
        }

        .faq-answer-wrapper {
          transition: max-height 0.3s ease-in-out;
        }

        .faq-answer {
          padding: 0 24px 24px;
          color: var(--color-text-muted);
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
}
