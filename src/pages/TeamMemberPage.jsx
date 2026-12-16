import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/teamAndCareers';
import { ElevateBusinessBanner } from '../components/CtaBanners';

export function TeamMemberPage() {
  const { id } = useParams();
  const member = TEAM_MEMBERS.find((m) => m.id === id) || TEAM_MEMBERS[0];

  return (
    <div>
      <section className="bg-slate-50 py-16 px-6 md:px-14">
        <div className="max-w-2xl mx-auto">
          <Link
            to="/about-us"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-emerald hover:text-brand-navy mb-8 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Meet Our Team</span>
          </Link>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 sm:p-12 text-center space-y-5">
            <div
              className={`w-28 h-28 mx-auto rounded-full ${member.avatarBg} text-white font-display font-bold text-3xl flex items-center justify-center shadow-xl border-4 border-brand-gold/40`}
            >
              {member.initials}
            </div>

            <div className="space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                {member.name}
              </h2>
              <h4 className="font-display text-sm sm:text-base font-semibold text-brand-emerald">
                {member.role}
              </h4>
              <p className="text-xs uppercase tracking-widest text-brand-goldDark font-semibold pt-1">
                {member.subtitle}
              </p>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-2">
              {member.bio}
            </p>
          </div>
        </div>
      </section>

      <ElevateBusinessBanner />
    </div>
  );
}
