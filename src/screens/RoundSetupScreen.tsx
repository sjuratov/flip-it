import { useState } from 'react';
import type { DifficultySelection, RoundConfig } from '../types';
import { categories as allCategories } from '../data/categories';
import { getRoundPhrases } from '../data/roundPhrases';
import './SetupScreen.css';

const DIFFICULTY_OPTIONS: Array<{
  value: DifficultySelection;
  label: string;
  description: string;
}> = [
  {
    value: 'family',
    label: 'Family Fun',
    description: 'Easy, kid-friendly phrases everyone knows.',
  },
  {
    value: 'brain-burn',
    label: 'Brain Burn',
    description: 'Harder phrases for adults and confident players.',
  },
  {
    value: 'genius',
    label: 'Genius Mode',
    description: 'Obscure, clever, and expert-level clues.',
  },
  {
    value: 'chaos',
    label: 'Chaos Mix',
    description: 'A funny random mix from all difficulty levels.',
  },
];

interface RoundSetupScreenProps {
  teamName: string;
  roundNumber: number;
  totalRounds: number;
  initialConfig: RoundConfig | null;
  seenPhraseKeys: readonly string[];
  onStartRound: (config: RoundConfig) => void;
  onResetMatch: () => void;
}

export function RoundSetupScreen({
  teamName,
  roundNumber,
  totalRounds,
  initialConfig,
  seenPhraseKeys,
  onStartRound,
  onResetMatch,
}: RoundSetupScreenProps) {
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<Set<string>>(
    () => new Set(initialConfig?.categoryIds ?? []),
  );
  const [difficulty, setDifficulty] = useState<DifficultySelection>(
    initialConfig?.difficulty ?? 'chaos',
  );
  const [search, setSearch] = useState('');

  const toggleCategory = (id: string) => {
    setSelectedCategoryIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const config: RoundConfig = { categoryIds: [...selectedCategoryIds], difficulty };
  const visibleCategories = allCategories.filter(({ name }) =>
    name.toLowerCase().includes(search.trim().toLowerCase()),
  );
  const available = getRoundPhrases(allCategories, config, seenPhraseKeys).length;

  return (
    <div className="setup-screen">
      <div className="setup-header">
        <button className="btn btn-text" onClick={onResetMatch}>
          Reset Match
        </button>
        <h2>Round Setup</h2>
      </div>

      <section className="setup-section setup-callout">
        <h3>Next Up</h3>
        <p className="round-setup-team">{teamName}</p>
        <p className="setup-hint">
          Round {roundNumber} of {totalRounds}. Pick categories and difficulty
          for this team&apos;s turn.
        </p>
      </section>

      <section className="setup-section">
        <h3>Difficulty</h3>
        <div className="difficulty-grid">
          {DIFFICULTY_OPTIONS.map((option) => (
            <button
              type="button"
              key={option.value}
              className={`difficulty-card ${difficulty === option.value ? 'selected' : ''}`}
              onClick={() => setDifficulty(option.value)}
              aria-pressed={difficulty === option.value}
            >
              <span className="difficulty-name">
                {option.label}{difficulty === option.value && <span aria-hidden="true"> ✓</span>}
              </span>
              <span className="difficulty-description">
                {option.description}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="setup-section">
        <label className="category-search">
          Find a category
          <input
            className="team-name-input"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <div className="category-grid">
          {visibleCategories.map((category) => (
            <button
              type="button"
              key={category.id}
              className={`category-card ${selectedCategoryIds.has(category.id) ? 'selected' : ''}`}
              onClick={() => toggleCategory(category.id)}
              aria-pressed={selectedCategoryIds.has(category.id)}
            >
              <span className="category-icon" aria-hidden="true">{category.icon}</span>
              <span className="category-name">{category.name}</span>
              {selectedCategoryIds.has(category.id) && (
                <span className="category-check" aria-hidden="true">✓</span>
              )}
            </button>
          ))}
        </div>
        {!visibleCategories.length && <p className="setup-hint" role="status">No categories match your search.</p>}
      </section>

      <div className="round-setup-actions">
        <p className="setup-hint" role="status">
          {available > 0 ? `${selectedCategoryIds.size} selected · ${available} new ${available === 1 ? 'phrase' : 'phrases'}`
            : selectedCategoryIds.size === 0 ? 'Choose at least one category.'
              : 'No new phrases left. Choose another category or difficulty.'}
        </p>
        <button
          className="btn btn-primary btn-large"
          disabled={available === 0}
          onClick={() => onStartRound(config)}
        >
          Start Round
        </button>
      </div>
    </div>
  );
}

