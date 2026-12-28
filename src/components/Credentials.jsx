import React, { useState } from 'react';
import { ArrowUpRight, FileText, Image as ImageIcon, Plus, X } from 'lucide-react';
import { competitionsData, credentialsData, personalData } from '../data/content';

export default function Credentials() {
  const [tab, setTab] = useState('competitions');
  const [openId, setOpenId] = useState(competitionsData.items[0]?.id || null);
  const [lightbox, setLightbox] = useState(null);

  const tabs = [
    { id: 'competitions', label: `Competitions (${competitionsData.items.length})` },
    { id: 'certificates', label: `Certificates (${credentialsData.certificates.length})` },
    { id: 'awards', label: `Awards (${credentialsData.awards.length})` },
  ];

  const handleTabChange = (nextTab) => {
    setTab(nextTab);
    if (nextTab === 'competitions') setOpenId(competitionsData.items[0]?.id || null);
    if (nextTab === 'certificates') setOpenId(credentialsData.certificates[0]?.id || null);
    if (nextTab === 'awards') setOpenId(credentialsData.awards[0]?.id || null);
  };

  const rows =
    tab === 'competitions'
      ? competitionsData.items.map((item) => ({
          id: item.id,
          title: item.title,
          meta: `${item.date} · ${item.badge}`,
          subtitle: `${item.organization} · ${item.role}`,
          description: item.description,
          bullets: item.achievements,
          image: item.image,
          pdfUrl: null,
          verifyUrl: item.linkUrl,
        }))
      : tab === 'certificates'
      ? credentialsData.certificates.map((cert) => ({
          id: cert.id,
          title: cert.title,
          meta: `${cert.issueDate} · ${cert.issuerShort}`,
          subtitle: `Credential ID: ${cert.credentialId}`,
          description: cert.description,
          bullets: [],
          image: cert.image,
          pdfUrl: cert.pdfUrl,
          verifyUrl: cert.verifyUrl,
        }))
      : credentialsData.awards.map((award) => ({
          id: award.id,
          title: award.title,
          meta: `${award.date} · ${award.rankBadge}`,
          subtitle: award.organization,
          description: award.description,
          bullets: award.achievements,
          image: null,
          pdfUrl: null,
          verifyUrl: null,
        }));

  return (
    <section id="credentials" className="bg-[#F1F1E7] text-[#161815]">
      <div className="manna-container py-20 sm:py-28 space-y-12">
        {/* Header */}
        <div className="pb-6 border-b border-[#D5D4C2] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="manna-eyebrow text-[#70726B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#70726B]" />
              <span>Competitions, Certificates &amp; Awards</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#161815]">
              Verified Credentials &amp; Honors.
            </h2>
          </div>

          {/* Clean Monochrome Tab Bar */}
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleTabChange(t.id)}
                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                  tab === t.id
                    ? 'bg-[#161815] text-[#F1F1E7] border-[#161815]'
                    : 'bg-transparent text-[#5C5E58] border-[#D5D4C2] hover:border-[#161815] hover:text-[#161815]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Manna's 65/35 FAQ Accordion + Recognition Sidebar */}
        <div className="grid grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Accordion */}
          <div className="col-span-12 lg:col-span-8 divide-y divide-[#D5D4C2] border-t border-b border-[#D5D4C2]">
            {rows.map((row) => {
              const isOpen = openId === row.id;
              return (
                <div key={row.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : row.id)}
                    className="w-full flex items-start justify-between gap-4 text-left group"
                  >
                    <div className="space-y-1">
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#70726B]">
                        {row.meta}
                      </div>
                      <h3 className="text-base sm:text-lg font-medium text-[#161815] group-hover:text-[#5C5E58] transition-colors">
                        {row.title}
                      </h3>
                    </div>
                    <Plus
                      className={`w-5 h-5 shrink-0 mt-1 text-[#70726B] transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-[#161815]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="pt-4 pr-6 space-y-4">
                      <div className="font-mono text-xs text-[#5C5E58]">
                        {row.subtitle}
                      </div>
                      <p className="text-sm text-[#5C5E58] leading-relaxed">
                        {row.description}
                      </p>

                      {row.bullets && row.bullets.length > 0 && (
                        <ul className="space-y-1.5">
                          {row.bullets.map((b, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-[#5C5E58]"
                            >
                              <span className="font-mono text-xs text-[#161815]">•</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {(row.image || row.pdfUrl || row.verifyUrl) && (
                        <div className="flex flex-wrap items-center gap-5 pt-2 font-mono text-xs uppercase tracking-wider text-[#161815]">
                          {row.image && (
                            <button
                              type="button"
                              onClick={() =>
                                setLightbox({ src: row.image, title: row.title })
                              }
                              className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-[#5C5E58]"
                            >
                              <ImageIcon className="w-3.5 h-3.5" />
                              <span>View Preview</span>
                            </button>
                          )}
                          {row.pdfUrl && (
                            <a
                              href={row.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-[#5C5E58]"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>Open PDF</span>
                            </a>
                          )}
                          {row.verifyUrl && (
                            <a
                              href={row.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[#5C5E58]"
                            >
                              <span>Verify</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Recognition Highlight Column */}
          <aside className="col-span-12 lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="manna-eyebrow text-[#70726B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#70726B]" />
              <span>Key Distinctions</span>
            </div>

            <blockquote className="text-lg font-medium leading-snug text-[#161815]">
              “E-Gen Competition Program 2025 participant, Techo Digital Talent Scholar,
              and Top 1% Dean&apos;s List at RUPP with IELTS Band 7.0 (C1).”
            </blockquote>

            <div className="flex items-center gap-3.5 pt-2">
              <img
                src={personalData.profilePhoto}
                alt={personalData.profilePhotoAlt}
                className="w-11 h-11 rounded-full object-cover object-top border border-[#D5D4C2]"
              />
              <div>
                <div className="text-sm font-semibold text-[#161815]">
                  {personalData.name}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[#70726B]">
                  AI Engineering · RUPP
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Certificate / Competition Preview Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#161815]/85 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="max-w-3xl w-full bg-[#F1F1E7] border border-[#D5D4C2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#D5D4C2]">
              <span className="font-mono text-xs uppercase tracking-wider text-[#161815] truncate">
                {lightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close preview"
                className="p-1 text-[#161815] hover:opacity-70"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-[#E7E7DB]">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
