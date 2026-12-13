'use client'
import { Compass, GraduationCap, UsersRound } from 'lucide-react'
import styles from './Governance.module.css'
import type { EoaProgram } from '@/lib/eoa'
export function EoaGovernance({
  ar,
  program,
}: {
  ar: boolean
  program: EoaProgram | null
}) {
  const roles = [
    [
      Compass, 'chair',
      'الرئيس والمساءلة',
      'Chair & accountability',
      'قيادة البرنامج، المدربون، الشراكات والرقابة المالية.',
      'Program leadership, coaches, alliances and financial oversight.',
    ],
    [
      GraduationCap, 'learning',
      'رئيس التعلم',
      'Learning lead',
      'تنسيق أيام التعلم والمدرب وجودة التعلم.',
      'Learning Day scheduling, trainer coordination and learning quality.',
    ],
    [
      UsersRound, 'membership',
      'الاستقطاب والعضوية والتواصل',
      'Recruitment, membership & communication',
      'الاستقطاب والتهيئة والاحتفاظ بالمشاركين والتواصل.',
      'Recruitment, onboarding, participant retention and communication.',
    ],
  ] as const
  return (
    <section className={styles.board} id="eoa-board" aria-labelledby="accelerator-board-title">
      <h2 id="accelerator-board-title">{ar ? 'مجلس مسرّعة EO الرياض' : 'EO Riyadh Accelerator Board'}</h2>
      <p>
        {ar
          ? 'مجلس البرنامج مسؤول عن تشغيل المسرّعة تحت إشراف فرع EO الرياض. فريق التشغيل يدعم التنفيذ.'
          : 'The program board oversees Accelerator delivery under EO Riyadh. The operating team supports execution.'}
      </p>
      <div className={styles.roles}>
        {roles.map(([Icon, role, a, en, descA, descEn]) => {
          const member = program?.governance?.find((m) => m.role === role)
          const name = (ar ? member?.name_ar : member?.name_en)?.trim() ||
            (role === 'chair' ? (ar ? 'محمد السلمي' : 'Mohammed Alsolami') : '')
          return (
            <article key={role} data-role={role} className={styles.role}>
              <span className={styles.icon} aria-hidden="true"><Icon size={24} strokeWidth={1.9} /></span>
              <h3>{ar ? a : en}</h3>
              <strong data-pending={!name}>
                {name ? <bdi>{name}</bdi> : ar ? 'سيُعلن التعيين عند تأكيده' : 'Appointment to be announced when confirmed'}
              </strong>
              <p>{ar ? descA : descEn}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
