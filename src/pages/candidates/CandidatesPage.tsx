import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Users } from 'lucide-react';
import { useCandidateStore } from '../../stores/candidateStore';

export default function CandidatesPage() {
  const { candidates, fetchCandidates, isLoading } = useCandidateStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCandidates();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Candidates</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your candidate pipeline</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search candidates..."
          className="w-full pl-12 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 divide-y divide-gray-200 dark:divide-gray-700">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            Loading candidates...
          </div>
        ) : candidates.length === 0 ? (
          <div className="p-8 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No candidates found</p>
          </div>
        ) : (
          candidates.map((candidate) => (
            <div
              key={candidate.id}
              onClick={() => navigate(`/candidates/${candidate.id}`)}
              className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {candidate.firstName} {candidate.lastName}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {candidate.email} • {candidate.phone}
                  </p>
                  {candidate.score && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                      Score: <span className="font-semibold">{candidate.score}%</span>
                    </p>
                  )}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                  candidate.status === 'new'
                    ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400'
                    : candidate.status === 'hired'
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400'
                    : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400'
                }`}>
                  {candidate.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
