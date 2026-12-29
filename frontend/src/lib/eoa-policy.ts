// Public participant policy only. Internal finances never belong in this module.
export const eoaPolicy = {
  durationMonths: 24,
  annualFee: 4000,
  globalFee: 1750,
  localFee: 2250,
  sponsorShare: 2000,
  participantShare: 2000,
  groupMin: 4,
  groupMax: 6,
} as const
export function eoaIntakeAction(open: boolean | undefined, ar: boolean) {
  return open
    ? {
        href: '/eoa/apply',
        label: ar ? 'قدّم طلبك' : 'Apply to EO Accelerator',
      }
    : {
        href: '/eoa/contact',
        label: ar ? 'استفسر عن الدفعة القادمة' : 'Ask about the next intake',
      }
}
// The signed-out card on /eoa/apply. Its text must match its button: invite
// an account only when the account page accepts registrations (the same rule
// as Account.tsx), otherwise point to the team about the next intake.
export function eoaApplyAccountCard(
  program: { registration_open?: boolean; data_collection_open?: boolean } | null | undefined,
  ar: boolean,
) {
  return program?.registration_open ?? program?.data_collection_open
    ? {
        heading: ar ? 'ابدأ بحسابك' : 'Start with your account',
        body: ar
          ? 'أنشئ حساباً ووثّق بريدك قبل تجهيز الطلب.'
          : 'Create an account and verify your email before preparing an application.',
        href: '/eoa/account',
        label: ar ? 'إنشاء حساب أو الدخول' : 'Create account or sign in',
      }
    : {
        heading: ar ? 'التسجيل غير متاح حالياً' : 'Registration is not open yet',
        body: ar
          ? 'يمكنك استكشاف البرنامج أو التواصل مع الفريق حول الدفعة القادمة.'
          : 'Explore the program or contact the team about the next intake.',
        href: '/eoa/contact',
        label: ar ? 'استفسر عن الدفعة القادمة' : 'Ask about the next intake',
      }
}
// The lead and the general "applications are not open" notice on /eoa/apply.
// The lead promises draft saving only while drafts can be saved. The general
// notice appears only when nothing more specific already says the intake is
// closed: the signed-out "registration is not open" card, or the verified
// applicant's own draft notices.
export type EoaApplyViewer = 'loading' | 'signed-out' | 'unverified' | 'verified'
export function eoaApplyIntro(
  program: { applications_open?: boolean; registration_open?: boolean; data_collection_open?: boolean } | null | undefined,
  viewer: EoaApplyViewer,
  ar: boolean,
) {
  const draftsClosed = Boolean(program) && !program?.data_collection_open
  const lead = draftsClosed
    ? ar
      ? 'عند فتح الدفعة، يمكنك حفظ كل خطوة هنا واستكمال طلبك من أي جهاز.'
      : 'When an intake opens, you can save each step here and finish your application from any device.'
    : ar
      ? 'احفظ في كل خطوة، ثم عد لاستكمال طلبك من أي جهاز.'
      : 'Save each step and return to your application from any device.'
  const closed = Boolean(program) && !program?.applications_open
  const closedNotice =
    closed &&
    (viewer === 'unverified' ||
      (viewer === 'signed-out' && eoaApplyAccountCard(program, ar).href === '/eoa/account'))
  return { lead, closedNotice }
}
export function eoaDeliveryStage(paid: number) {
  return paid >= 15
    ? 'in_person'
    : paid >= 10
      ? 'virtual_trainer'
      : 'global_virtual'
}
