import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSkillStore } from '../store/useSkillStore';
import { axiosInstance } from '../lib/axios';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Target, TrendingDown, ArrowRight, Play, History, XCircle, CheckCircle } from 'lucide-react';
import { cn } from '../lib/utils';

const SkillDetailPage = () => {
  const { skillId } = useParams();
  const navigate = useNavigate();
  const {
    allSkills,
    fetchAllSkills,
    fetchRegisteredSkills,
    registeredSkills,
    registerSkill,
    withdrawSkill,
  } = useSkillStore();

  const skill = allSkills.find((s) => s._id === skillId);
  const regSkill = registeredSkills.find(
    (s) => s.skill.toString() === skillId && s.status === 'registered'
  );

  const [testHistory, setTestHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState('beginner');

  useEffect(() => {
    fetchAllSkills();
    fetchRegisteredSkills();
  }, []);

  const fetchTestHistory = async () => {
    setLoadingHistory(true);
    try {
      const res = await axiosInstance.get(`/user/skill/${skillId}/testHistory`);
      setTestHistory(res.data.attempts || []);
      setShowHistory(true);
    } catch (err) {
      console.error("Failed to fetch test history:", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  if (!skill) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading skill...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-1">{skill.name}</h1>
                {regSkill && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-700">
                    Level: {regSkill.level}
                  </span>
                )}
              </div>
            </div>
            {regSkill && (
              <button
                onClick={() => withdrawSkill(skillId)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium flex items-center gap-2"
              >
                <XCircle className="h-4 w-4" />
                Withdraw
              </button>
            )}
          </div>

          <p className="text-gray-600 text-lg leading-relaxed">{skill.description}</p>
        </motion.div>

        {/* Action Section */}
        {regSkill ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-6"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/test/${skillId}`)}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                <Play className="h-5 w-5" />
                Take Test
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (!showHistory) fetchTestHistory();
                  else setShowHistory(!showHistory);
                }}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
              >
                <History className="h-5 w-5" />
                {showHistory ? 'Hide History' : 'View History'}
              </motion.button>
            </div>

            {/* Test History */}
            {showHistory && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Test History</h3>
                {loadingHistory ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary-600 border-t-transparent mx-auto mb-2"></div>
                    <p className="text-gray-600">Loading test history...</p>
                  </div>
                ) : testHistory.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <History className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                    <p>No tests taken yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {testHistory.map((attempt) => (
                      <motion.div
                        key={attempt._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <Clock className="h-4 w-4 text-gray-400" />
                              <span className="text-sm text-gray-600">
                                {new Date(attempt.takenAt).toLocaleString()}
                              </span>
                              <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                                {attempt.level}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 mb-2">
                              <div className="flex items-center gap-1">
                                <Target className="h-4 w-4 text-green-500" />
                                <span className="font-semibold text-green-600">{attempt.score}%</span>
                              </div>
                            </div>
                            {attempt.weakTopics && attempt.weakTopics.length > 0 && (
                              <div className="flex items-start gap-2 mt-2">
                                <TrendingDown className="h-4 w-4 text-orange-500 mt-0.5" />
                                <div className="flex flex-wrap gap-1">
                                  {attempt.weakTopics.map((topic, idx) => (
                                    <span
                                      key={idx}
                                      className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-700"
                                    >
                                      {topic}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                          <button
                            onClick={() => navigate(`/attempt/${attempt._id}`, { state: { attemptId: attempt._id } })}
                            className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                          >
                            View Details
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center"
          >
            <div className="max-w-md mx-auto">
              <p className="text-gray-600 mb-6">Register to this skill to start testing.</p>
              <div className="space-y-4">
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => registerSkill({ skillId, level: selectedLevel })}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                >
                  <CheckCircle className="h-5 w-5" />
                  Register for this Skill
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SkillDetailPage;
