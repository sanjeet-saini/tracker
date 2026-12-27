import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, Github, RefreshCw } from 'lucide-react';

const DEFAULT_USER = 'sanjeet-saini';

export default function GithubIntegration() {
  const [username, setUsername] = useState(localStorage.getItem('tracker_github_user') || DEFAULT_USER);
  const [inputVal, setInputVal] = useState(username);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchGithubData = async (user) => {
    if (!user.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(user.trim())}/repos?sort=updated&per_page=5`
      );
      if (res.status === 404) {
        throw new Error(`GitHub user "${user}" was not found.`);
      }
      if (!res.ok) {
        throw new Error('GitHub API limit reached. Please try again in a few minutes.');
      }
      const data = await res.json();
      setRepos(data);
      localStorage.setItem('tracker_github_user', user.trim());
    } catch (err) {
      setRepos([]);
      setError(err.message || 'Could not load GitHub repositories.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubData(username);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    setUsername(inputVal.trim());
    fetchGithubData(inputVal.trim());
  };

  return (
    <div className="glass-card p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Github className="w-5 h-5 text-ink" aria-hidden="true" />
            <h3 className="font-semibold text-ink">GitHub Activity</h3>
          </div>
          <button
            onClick={() => fetchGithubData(username)}
            className="p-1.5 text-ink-soft hover:text-ink transition-colors"
            title="Refresh GitHub Data"
            aria-label="Refresh GitHub data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <form onSubmit={handleSearch} className="flex space-x-2 mb-4">
          <div className="relative min-w-0 flex-1">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-ink-soft" />
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              aria-label="GitHub username"
              placeholder="GitHub username..."
              className="h-11 w-full pl-10 pr-4 neu-inset min-w-0 rounded-xl text-sm text-ink placeholder:text-ink-soft"
            />
          </div>
          <button
            type="submit"
            className="neu-raised neu-button h-11 rounded-xl px-5 text-sm font-semibold text-ink"
          >
            Load
          </button>
        </form>

        {error && (
          <p className="neu-inset text-xs text-danger mb-3 p-3 rounded-xl">
            ⚠️ {error}
          </p>
        )}

        <div className="space-y-3 thin-scroll -mx-5 -mb-2 max-h-64 overflow-y-auto px-5 pt-2 pb-4">
          {loading && repos.length === 0 ? (
            <div className="text-center py-8 text-ink-soft text-sm">Loading repositories...</div>
          ) : error ? null : repos.length === 0 ? (
            <div className="text-center py-8 text-ink-soft text-sm">No repositories found for @{username}</div>
          ) : (
            repos.map(repo => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="neu-raised block p-3 rounded-xl group"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm text-ink group-hover:underline flex items-center space-x-1">
                    <span>{repo.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                  {repo.language && (
                    <span className="neu-inset rounded-md px-2 py-0.5 text-[11px] font-medium text-ink">
                      {repo.language}
                    </span>
                  )}
                </div>
                <p className="text-xs text-ink-soft line-clamp-1">
                  {repo.description || 'No description provided.'}
                </p>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
