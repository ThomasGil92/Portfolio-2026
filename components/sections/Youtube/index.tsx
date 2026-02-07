"use client";

import { useYoutubeVideos } from "@/src/application/query/useYoutubeQuery";
import { Card } from "@/components/ui/card";
import { Loader2, ExternalLink, Youtube, Play } from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { VideoModal } from "./VideoModal";
import type { YouTubeVideo } from "@/src/domain/entities/youtube";

export function YoutubeSection() {
  const { data: videos, isPending, isError, error } = useYoutubeVideos();
  const shouldReduceMotion = useReducedMotion();
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
        delayChildren: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 300, damping: 24 },
    },
  };

  const channelId = process.env.NEXT_PUBLIC_CHANNEL_ID;

  if (isPending) {
    return (
      <section className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
        <div className="flex justify-center items-center py-16">
          <Loader2 className="animate-spin mr-2 h-6 w-6 text-red-500" />
          <span className="text-muted-foreground">Loading latest videos…</span>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
        <div className="text-center py-16">
          <p className="text-red-500">
            Failed to load videos: {error?.message}
          </p>
        </div>
      </section>
    );
  }

  if (!videos || videos.length === 0) {
    return (
      <section className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
        <div className="text-center py-16">
          <p className="text-muted-foreground">No videos found.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-500 text-sm font-medium mb-4">
          <Youtube className="w-4 h-4" />
          Latest Videos
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Watch & Learn
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Tutorials, tips, and insights from my YouTube channel. 
          Subscribe to stay updated with the latest content.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {videos.map((video) => (
          <motion.div key={video.id} variants={itemVariants}>
            <VideoCard video={video} onSelect={setSelectedVideo} />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        className="text-center mt-12"
      >
        <a
          href={`https://www.youtube.com/channel/${channelId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors cursor-pointer"
        >
          Visit My Channel
          <ExternalLink className="w-4 h-4" />
        </a>
      </motion.div>

      <AnimatePresence>
        {selectedVideo && (
          <VideoModal
            video={selectedVideo}
            onClose={() => setSelectedVideo(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface VideoCardProps {
  video: YouTubeVideo;
  onSelect: (video: YouTubeVideo) => void;
}

function VideoCard({ video, onSelect }: VideoCardProps) {
  const formattedDate = new Date(video.publishedAt).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
    }
  );

  return (
    <Card
      onClick={() => onSelect(video)}
      className="group relative flex flex-col h-full overflow-hidden transition-all duration-200 hover:shadow-lg hover:shadow-red-500/10 border-border hover:border-red-500/50 cursor-pointer"
    >
      <div className="absolute inset-0 bg-linear-to-br from-red-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />

      <div className="relative aspect-video overflow-hidden">
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-200 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center"
          >
            <Play className="w-8 h-8 text-white fill-white ml-1" />
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 p-5 flex flex-col flex-1">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-red-500 transition-colors">
          {video.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
          {video.description}
        </p>
        <div className="flex items-center justify-between pt-4 mt-auto border-t border-border">
          <span className="text-xs text-muted-foreground">{formattedDate}</span>
          <div className="flex items-center gap-1 text-red-500">
            <Youtube className="w-4 h-4" />
            <span className="text-xs font-medium">Watch</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
