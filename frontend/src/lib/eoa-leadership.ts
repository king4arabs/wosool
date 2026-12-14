import roster from '@/data/eoa-board-2026-27.json'
import { publishedBoardMembers, type EoaBoardMember } from './eoa-board'

// Public snapshot of the owner-supplied 2026/27 board poster. Live editorial
// decisions, including a deliberately empty roster, take precedence.
export const referenceBoard = roster as EoaBoardMember[]
export function leadershipBoard(members?: EoaBoardMember[] | null) {
  return publishedBoardMembers(members ?? referenceBoard).map(member => {
    if (member.slug === 'mazin-alrukayani' || member.slug === 'abdelrahman-al-kuhaymi') {
      const profile = referenceBoard.find(entry => entry.slug === member.slug)
      if (profile && (!member.board_term || member.board_term === profile.board_term)) {
        return {
          ...member,
          company_name_en: member.company_name_en || profile.company_name_en,
          company_name_ar: member.company_name_ar || profile.company_name_ar,
          company_role_en: member.company_role_en || profile.company_role_en,
          company_role_ar: member.company_role_ar || profile.company_role_ar,
          company_url: member.company_url || profile.company_url,
          twitter_url: member.twitter_url || profile.twitter_url,
        }
      }
    }
    return member.slug === 'mohammed-alsolami' && member.position_en === 'Membership'
      ? { ...member, position_en: 'Membership & Accelerator Chair', position_ar: 'رئيس العضوية والمسرّعة' }
      : member
  })
}
