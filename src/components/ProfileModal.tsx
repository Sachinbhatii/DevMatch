import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  X,
  MapPin,
  Briefcase,
  GitBranch,
  Star,
  GitCommit,
  Code2,
  Heart,
  Github,
} from 'lucide-react'

export default function ProfileModal({
  profile,
  onClose,
}: {
  profile: any
  onClose: () => void
}) {
  const techStack = profile.techStack || []
  const interests = profile.interests || []
  const badges = profile.badges || []
  const topLanguages = profile.topLanguages || []

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="relative h-48 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-800/80 flex items-center justify-center hover:bg-slate-700"
          >
            <X className="h-5 w-5 text-slate-300" />
          </button>
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 p-1">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
              {profile.user?.avatar ? (
                <img
                  src={profile.user.avatar}
                  alt={profile.displayName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Code2 className="h-10 w-10 text-slate-600" />
              )}
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Name & Basic Info */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold">
              {profile.displayName || profile.user?.name}
            </h2>
            <div className="flex items-center justify-center gap-3 text-sm text-slate-400 mt-2">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {profile.location}
              </span>
              <span className="flex items-center gap-1">
                <Briefcase className="h-4 w-4" />
                {profile.yearsOfExperience} years
              </span>
              {profile.age && <span>{profile.age} yrs old</span>}
            </div>
          </div>

          {/* Bio */}
          <p className="text-slate-300 mb-6 leading-relaxed">{profile.bio}</p>

          {/* GitHub Stats */}
          <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Github className="h-5 w-5 text-slate-300" />
              <span className="font-semibold">@{profile.githubUsername || 'developer'}</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-lg font-bold text-pink-400">{profile.githubRepos || 0}</p>
                <p className="text-xs text-slate-500 flex items-center justify-center gap-1">
                  <GitBranch className="h-3 w-3" /> Repos
                </p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-yellow-400">{profile.githubStars || 0}</p>
                <p className="text-xs text-slate-500 flex items-center justify-center gap-1">
                  <Star className="h-3 w-3" /> Stars
                </p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-green-400">{profile.githubContributions || 0}</p>
                <p className="text-xs text-slate-500 flex items-center justify-center gap-1">
                  <GitCommit className="h-3 w-3" /> Commits
                </p>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech: string) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="bg-slate-800 text-pink-400 border-slate-700"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Languages */}
          {topLanguages.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                Top Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {topLanguages.map((lang: string) => (
                  <Badge
                    key={lang}
                    variant="outline"
                    className="border-violet-500/30 text-violet-400"
                  >
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Interests */}
          {interests.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest: string) => (
                  <Badge
                    key={interest}
                    variant="outline"
                    className="border-slate-600 text-slate-300"
                  >
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Badges */}
          {badges.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">
                Badges
              </h3>
              <div className="flex flex-wrap gap-2">
                {badges.map((badge: string) => (
                  <Badge
                    key={badge}
                    className="bg-gradient-to-r from-pink-500/10 to-violet-500/10 text-pink-400 border-pink-500/20"
                  >
                    {badge}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Looking For */}
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
            <Heart className="h-4 w-4 text-pink-500" />
            Looking for: <span className="text-slate-200 capitalize">{profile.lookingFor}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              className="flex-1 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white"
              onClick={onClose}
            >
              <Heart className="h-4 w-4 mr-2" />
              Like
            </Button>
            <Button
              variant="outline"
              className="flex-1 border-slate-700 text-slate-300"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
