export interface Member {
  name: string
  role: string
  initials: string
  gradient: string
}

export const team: Member[] = [
  { name: 'Saifeddine Bouafif', role: 'Creative Director', initials: 'SB', gradient: 'from-teal-300/60 to-cyan-500/30' },
  { name: 'Youssef Khelifi', role: 'Lead Developer', initials: 'YK', gradient: 'from-lime-300/60 to-emerald-500/30' },
  { name: 'Sara Mansouri', role: 'UI/UX Designer', initials: 'SM', gradient: 'from-rose-300/60 to-fuchsia-500/30' },
  { name: 'Karim Haddad', role: 'Brand Designer', initials: 'KH', gradient: 'from-amber-300/60 to-orange-500/30' },
]
