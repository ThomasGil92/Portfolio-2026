"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { YouTubeVideo } from "@/src/domain/entities/youtube";

interface VideoModalProps {
  video: YouTubeVideo;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 z-50 cursor-pointer"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="fixed inset-4 md:inset-10 lg:inset-20 z-50 flex items-center justify-center pointer-events-none"
      >
        <div className="relative w-full max-w-5xl bg-card rounded-xl overflow-hidden shadow-2xl pointer-events-auto">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors cursor-pointer"
            aria-label="Close video"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          <div className="aspect-video w-full">
            <iframe
              src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>

          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">{video.title}</h3>
            <p className="text-muted-foreground text-sm line-clamp-3">
              {video.description}
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
}
