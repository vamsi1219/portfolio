import React from 'react';
import {
  MapPin,
  Search,
  UserCheck,
  GraduationCap,
  Users,
  TrendingUp,
  CalendarClock,
  ImagePlus,
  Filter,
} from 'lucide-react';
import { ProjectScreenshot } from '../../types';

interface ProjectMockupProps {
  screenshot: ProjectScreenshot;
  alt: string;
  compact?: boolean;
}

export const ProjectMockup: React.FC<ProjectMockupProps> = ({
  screenshot,
  alt,
  compact = false,
}) => {
  if (screenshot.imageUrl) {
    return (
      <img
        src={screenshot.imageUrl}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  }

  switch (screenshot.mockupVariant) {
    case 'teacherconnect-discovery':
    case 'teacherconnect-profile':
    case 'teacherconnect-registration':
      return (
        <div
          aria-label={alt}
          className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0B0F19] to-[#161B2E] flex items-center justify-center ${
            compact ? 'p-4' : 'p-6 sm:p-10'
          }`}
        >
          <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#A3E635]/10 blur-2xl" />
          <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-[#8B5CF6]/15 blur-2xl" />

          {/* Dual Mobile Screens Showcase */}
          <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-5 w-full max-w-md">
            {/* Primary Mobile Screen */}
            <div className="w-48 sm:w-56 rounded-[24px] border border-[#273244] bg-[#111827]/95 p-3 shadow-2xl backdrop-blur">
              <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-[#273244]" />
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[10px] font-semibold text-[#A3E635] tracking-wide uppercase">
                  TeacherConnect
                </span>
                <span className="rounded-full bg-[#A3E635]/10 px-2 py-0.5 text-[9px] text-[#A3E635]">
                  {screenshot.mockupVariant === 'teacherconnect-registration'
                    ? 'Onboarding'
                    : 'Nearby'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 rounded-lg border border-[#273244] bg-[#0B0F19] px-2.5 py-1.5 mb-2.5">
                <Search className="h-3 w-3 text-[#9CA3AF]" />
                <span className="text-[10px] text-[#9CA3AF]">
                  Search subject or location...
                </span>
              </div>

              {screenshot.mockupVariant === 'teacherconnect-registration' ? (
                <div className="space-y-2">
                  <div className="rounded-lg border border-[#273244] bg-[#0B0F19]/80 p-2">
                    <div className="text-[9px] text-[#9CA3AF]">Educator Profile</div>
                    <div className="mt-1 h-2 w-24 rounded bg-[#273244]" />
                  </div>
                  <div className="rounded-lg border border-[#273244] bg-[#0B0F19]/80 p-2">
                    <div className="text-[9px] text-[#9CA3AF]">Subjects & Location</div>
                    <div className="mt-1 flex gap-1">
                      <span className="rounded bg-[#8B5CF6]/20 px-1.5 py-0.5 text-[8px] text-[#C4B5FD]">
                        Math
                      </span>
                      <span className="rounded bg-[#A3E635]/15 px-1.5 py-0.5 text-[8px] text-[#A3E635]">
                        Science
                      </span>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#A3E635] py-1.5 text-center text-[10px] font-semibold text-[#0B0F19]">
                    Complete Registration
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {[
                    { tag: 'Mathematics', loc: 'Location-based' },
                    { tag: 'Computer Science', loc: 'Verified Profile' },
                  ].map((card, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[#273244] bg-[#0B0F19]/90 p-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#8B5CF6]/20 text-[#C4B5FD]">
                          <GraduationCap className="h-3.5 w-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="h-2 w-20 rounded bg-[#F9FAFB]/80 mb-1" />
                          <div className="flex items-center gap-1 text-[9px] text-[#9CA3AF]">
                            <MapPin className="h-2.5 w-2.5 text-[#A3E635]" />
                            <span>{card.loc}</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="rounded bg-[#1F2937] px-1.5 py-0.5 text-[8px] text-[#D1D5DB]">
                          {card.tag}
                        </span>
                        <span className="text-[9px] font-medium text-[#A3E635]">
                          View Profile →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Secondary Floating Screen */}
            {!compact && (
              <div className="hidden sm:block w-44 rounded-[22px] border border-[#273244] bg-[#111827]/85 p-3 shadow-xl backdrop-blur translate-y-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A3E635]/15 text-[#A3E635]">
                    <UserCheck className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-[#F9FAFB]">
                      Student & Teacher
                    </div>
                    <div className="text-[9px] text-[#9CA3AF]">Dual Profiles</div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between rounded-lg bg-[#0B0F19] px-2 py-1.5 text-[9px] text-[#9CA3AF]">
                    <span>Subject Filter</span>
                    <Filter className="h-2.5 w-2.5 text-[#A3E635]" />
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#0B0F19] px-2 py-1.5 text-[9px] text-[#9CA3AF]">
                    <span>Location Match</span>
                    <MapPin className="h-2.5 w-2.5 text-[#8B5CF6]" />
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#0B0F19] px-2 py-1.5 text-[9px] text-[#9CA3AF]">
                    <span>REST API Sync</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      );

    case 'crm-dashboard':
    case 'crm-leads':
    case 'crm-analytics':
      return (
        <div
          aria-label={alt}
          className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0B0F19] to-[#171530] flex items-center justify-center ${
            compact ? 'p-4' : 'p-6 sm:p-8'
          }`}
        >
          <div className="absolute -top-12 -left-12 h-40 w-40 rounded-full bg-[#8B5CF6]/15 blur-2xl" />
          <div className="w-full max-w-lg rounded-xl border border-[#273244] bg-[#111827]/95 p-3.5 shadow-2xl backdrop-blur">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between border-b border-[#273244] pb-2.5 mb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#EF4444]/70" />
                <span className="h-2 w-2 rounded-full bg-[#F59E0B]/70" />
                <span className="h-2 w-2 rounded-full bg-[#A3E635]/70" />
                <span className="ml-2 text-[10px] font-mono text-[#9CA3AF]">
                  crm-workspace /{' '}
                  {screenshot.mockupVariant === 'crm-leads'
                    ? 'leads'
                    : screenshot.mockupVariant === 'crm-analytics'
                      ? 'analytics'
                      : 'dashboard'}
                </span>
              </div>
              <span className="rounded bg-[#8B5CF6]/15 px-2 py-0.5 text-[9px] font-medium text-[#C4B5FD]">
                REST API
              </span>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { label: 'Customers', icon: Users, color: 'text-[#A3E635]' },
                { label: 'Lead Pipeline', icon: TrendingUp, color: 'text-[#8B5CF6]' },
                { label: 'Follow-ups', icon: CalendarClock, color: 'text-[#38BDF8]' },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#273244] bg-[#0B0F19] p-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] text-[#9CA3AF]">{stat.label}</span>
                      <Icon className={`h-3 w-3 ${stat.color}`} />
                    </div>
                    <div className="mt-1.5 h-2 w-12 rounded bg-[#273244]" />
                  </div>
                );
              })}
            </div>

            {/* Chart + Table */}
            <div className="grid grid-cols-5 gap-2.5">
              <div className="col-span-3 rounded-lg border border-[#273244] bg-[#0B0F19] p-2.5 space-y-2">
                <div className="flex items-center justify-between text-[9px] text-[#9CA3AF]">
                  <span>Customer Directory</span>
                  <span>Status</span>
                </div>
                {[1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between border-t border-[#1F2937] pt-1.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#A3E635]/70" />
                      <span className="h-2 w-20 rounded bg-[#273244]" />
                    </div>
                    <span className="rounded bg-[#A3E635]/10 px-1.5 py-0.5 text-[8px] text-[#A3E635]">
                      Active
                    </span>
                  </div>
                ))}
              </div>
              <div className="col-span-2 rounded-lg border border-[#273244] bg-[#0B0F19] p-2.5 flex flex-col justify-between">
                <span className="text-[9px] text-[#9CA3AF]">Analytics</span>
                <div className="flex items-end gap-1.5 h-14 pt-2">
                  <div className="flex-1 rounded-t bg-[#273244] h-[45%]" />
                  <div className="flex-1 rounded-t bg-[#8B5CF6]/60 h-[75%]" />
                  <div className="flex-1 rounded-t bg-[#A3E635]/80 h-[90%]" />
                  <div className="flex-1 rounded-t bg-[#8B5CF6]/40 h-[60%]" />
                  <div className="flex-1 rounded-t bg-[#A3E635]/50 h-[70%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'homider-placeholder':
    default:
      return (
        <div
          aria-label={alt}
          className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#0B0F19] to-[#111827] flex flex-col items-center justify-center p-6 text-center"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-[#273244] bg-[#111827] text-[#A3E635] mb-3">
            <ImagePlus className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-[#F9FAFB]">
            Homider — Configurable Preview
          </p>
          <p className="mt-1 max-w-xs text-xs text-[#9CA3AF]">
            Add screenshots and project details in{' '}
            <code className="text-[#A3E635]">src/data/projects.ts</code>
          </p>
        </div>
      );
  }
};
