import { useState } from 'react';
import { ROLE_FIGURES } from '@/config/roleFigures';
import { ROLES } from '@/config/roles';
import { useGame } from '@/context/GameContext';
import { useTranslation } from '@/context/LanguageContext';
import { Team } from '@/types/game';
import { haptics } from '@/utils/haptics';
import Faction from '@/woodcut/Faction';
import RoleCut from '@/woodcut/RoleCut';
import Sheet from '@/woodcut/Sheet';

const FILTERS: { team: 'all' | Team; label: string }[] = [
  { team: 'all', label: 'modals.allRoles' },
  { team: 'good', label: 'modals.goodTeamFilter' },
  { team: 'evil', label: 'modals.evilTeamFilter' },
  { team: 'neutral', label: 'modals.neutralTeamFilter' }
];

const RULES = ['goal', 'night', 'day', 'voting', 'wins', 'roles'];

/** The rules, and every role with its picture. */
export default function RoleGuideModal({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const { room } = useGame();
  const [filter, setFilter] = useState<'all' | Team>('all');
  const [search, setSearch] = useState<string>('');

  const query = search.trim().toLowerCase();
  const roles = Object.values(ROLES).filter(role =>
    (filter === 'all' || role.team === filter) &&
    `${t(`roles.${role.id}.name`)} ${t(`roles.${role.id}.desc`)}`.toLowerCase().includes(query)
  );

  return (
    <Sheet title={t('modals.guideTitle')} onClose={onClose}>
      {/* In a game people come here to look up a role */}
      <details className="woodcut-details mb-5" open={!room}>
        <summary>{t('rules.title')}</summary>
        {RULES.map(rule => (
          <p key={rule}><strong>{t(`rules.${rule}Title`)}.</strong> {t(`rules.${rule}`)}</p>
        ))}
      </details>

      <div className="woodcut-guide">
        <div className="woodcut-guide-tools">
          <div className="woodcut-choices" role="group" aria-label={t('modals.guideTitle')}>
            {FILTERS.map(({ team, label }) => (
              <button
                key={team}
                type="button"
                aria-pressed={filter === team}
                onClick={() => {
                  haptics.tap();
                  setFilter(team);
                }}
              >
                {t(label)}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label={t('modals.searchRolesPlaceholder')}
            placeholder={t('modals.searchRolesPlaceholder')}
            className="woodcut-input"
          />
          <p className="woodcut-hint">{t('modals.roleFiguresHint')}</p>
        </div>
        <div>
          <ul className="woodcut-entries">
            {roles.map(role => (
              <li key={role.id}>
                <RoleCut role={role.id} />
                <div className="min-w-0">
                  <h3>{t(`roles.${role.id}.name`)}</h3>
                  <Faction team={role.team} />
                  <p>{t(`roles.${role.id}.desc`)}</p>
                  {role.hasNightAction && <p><strong>{t('modals.hasNightAction')}</strong></p>}
                  <p className="mt-2 text-base">{t('modals.roleFigures', ROLE_FIGURES[role.id])}</p>
                </div>
              </li>
            ))}
          </ul>
          {roles.length === 0 && <p role="status" className="woodcut-ask">{t('modals.noRolesFound')}</p>}
        </div>
      </div>
    </Sheet>
  );
}
