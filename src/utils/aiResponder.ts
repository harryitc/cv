import type { CVProfile, Locale } from '../types/cv';

export interface TerminalResponse {
  answer: string;
  sectionAnchor?: string;
  sectionLabel?: string;
}

export function generateAiCvResponse(
  query: string,
  profile: CVProfile,
  locale: Locale,
): TerminalResponse {
  const q = query.trim().toLowerCase();

  // 1. Skills / Tech Stack
  if (
    q.includes('/skills') ||
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('kỹ năng') ||
    q.includes('công nghệ') ||
    q.includes('ngôn ngữ') ||
    q.includes('ai')
  ) {
    const groups = profile.skillGroups
      .map(
        (g) =>
          `• [${g.category[locale]}]: ${g.items
            .map((i) => i.name)
            .slice(0, 4)
            .join(', ')}`,
      )
      .join('\n');

    return {
      answer:
        locale === 'vi'
          ? `Ma trận công nghệ trọng tâm của ${profile.identity.fullName.vi}:\n${groups}`
          : `Core technical capabilities of ${profile.identity.fullName.en}:\n${groups}`,
      sectionAnchor: '#skills',
      sectionLabel: locale === 'vi' ? 'Xem toàn bộ Kỹ năng' : 'Jump to Skills Matrix',
    };
  }

  // 2. Experience
  if (
    q.includes('/experience') ||
    q.includes('exp') ||
    q.includes('work') ||
    q.includes('kinh nghiệm') ||
    q.includes('làm việc') ||
    q.includes('công ty')
  ) {
    const expSummary = profile.experiences
      .map((e) => `• ${e.period[locale]} — ${e.role[locale]} @ ${e.company[locale]}`)
      .join('\n');

    return {
      answer:
        locale === 'vi'
          ? `Lịch sử công tác & vai trò kỹ thuật:\n${expSummary}`
          : `Career execution timeline:\n${expSummary}`,
      sectionAnchor: '#experience',
      sectionLabel: locale === 'vi' ? 'Xem chi tiết Kinh nghiệm' : 'Jump to Experience',
    };
  }

  // 3. Projects
  if (
    q.includes('/projects') ||
    q.includes('project') ||
    q.includes('dự án') ||
    q.includes('sản phẩm') ||
    q.includes('portfolio')
  ) {
    const projSummary = profile.projects
      .map((p) => `• [${p.code}] ${p.name} (${p.status}) — ${p.tagline[locale]}`)
      .join('\n');

    return {
      answer:
        locale === 'vi'
          ? `Các hệ thống & dự án tiêu biểu đã triển khai:\n${projSummary}`
          : `Featured systems & deployed projects:\n${projSummary}`,
      sectionAnchor: '#projects',
      sectionLabel: locale === 'vi' ? 'Mở khu vực Dự án' : 'Inspect Projects',
    };
  }

  // 4. Education & Certifications
  if (
    q.includes('/education') ||
    q.includes('edu') ||
    q.includes('cert') ||
    q.includes('học vấn') ||
    q.includes('trường') ||
    q.includes('chứng chỉ') ||
    q.includes('bằng cấp')
  ) {
    const eduSummary = profile.education
      .map((e) => `• ${e.degree[locale]} — ${e.institution[locale]} (${e.period})`)
      .join('\n');
    return {
      answer:
        locale === 'vi'
          ? `Nền tảng đào tạo & chứng chỉ:\n${eduSummary}`
          : `Academic background & credentials:\n${eduSummary}`,
      sectionAnchor: '#education',
      sectionLabel: locale === 'vi' ? 'Xem Học vấn & Chứng chỉ' : 'View Education',
    };
  }

  // 5. Contact / Hire
  if (
    q.includes('/contact') ||
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('hire') ||
    q.includes('liên hệ') ||
    q.includes('tuyển') ||
    q.includes('mail')
  ) {
    return {
      answer:
        locale === 'vi'
          ? `Trạng thái: ${profile.identity.availabilityBadge.vi}\n• Email: ${profile.identity.email}\n• Khu vực: ${profile.identity.location.vi}\n• Website: https://${profile.systemMeta.domain}`
          : `Status: ${profile.identity.availabilityBadge.en}\n• Email: ${profile.identity.email}\n• Location: ${profile.identity.location.en}\n• Domain: https://${profile.systemMeta.domain}`,
      sectionAnchor: '#contact',
      sectionLabel: locale === 'vi' ? 'Tới mục Liên hệ' : 'Open Contact Uplink',
    };
  }

  // Default / Overview (/summary or general questions)
  const focusList = profile.identity.focusAreas.map((f) => `• ${f[locale]}`).join('\n');
  return {
    answer:
      locale === 'vi'
        ? `${profile.identity.fullName.vi} — ${profile.identity.headline.vi}.\n${profile.identity.summary.vi}\n\nTrọng tâm chuyên môn:\n${focusList}\n\nGợi ý lệnh: /skills, /experience, /projects, /education, /contact`
        : `${profile.identity.fullName.en} — ${profile.identity.headline.en}.\n${profile.identity.summary.en}\n\nCore focus areas:\n${focusList}\n\nTry commands: /skills, /experience, /projects, /education, /contact`,
    sectionAnchor: '#about',
    sectionLabel: locale === 'vi' ? 'Xem Tổng quan' : 'View Overview',
  };
}
