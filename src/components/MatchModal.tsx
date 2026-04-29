import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Heart, MessageCircle, X } from 'lucide-react'

export default function MatchModal({
  user,
  onClose,
  onMessage,
}: {
  user: { userId: number; name: string; avatar: string }
  onClose: () => void
  onMessage: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 15 }}
        className="bg-slate-900 border border-pink-500/30 rounded-3xl p-8 max-w-sm w-full text-center relative"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-slate-300"
        >
          <X className="h-5 w-5" />
        </button>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 mx-auto mb-6 flex items-center justify-center"
        >
          <Heart className="h-10 w-10 text-white" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold mb-2 bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent"
        >
          It's a Match!
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-slate-400 mb-6"
        >
          You and {user.name} liked each other
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-3"
        >
          <Button
            className="flex-1 bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white"
            onClick={onMessage}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Say Hello
          </Button>
          <Button
            variant="outline"
            className="flex-1 border-slate-700 text-slate-300"
            onClick={onClose}
          >
            Keep Swiping
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
