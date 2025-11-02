"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState("5");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [style, setStyle] = useState("realistic");
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsGenerating(false);
            setProgress(0);
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  };

  const exampleVideos = [
    {
      title: "Ocean Sunset",
      prompt: "A serene ocean sunset with waves gently crashing on the shore",
      thumbnail: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    {
      title: "City Night",
      prompt: "Futuristic city at night with neon lights and flying cars",
      thumbnail: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    },
    {
      title: "Forest Path",
      prompt: "A mystical forest path with sunlight filtering through trees",
      thumbnail: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    },
    {
      title: "Space Journey",
      prompt: "A journey through space with colorful nebulas and stars",
      thumbnail: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    },
  ];

  const features = [
    {
      title: "Text-to-Video",
      description: "Transform any text description into a high-quality video with our advanced AI models.",
    },
    {
      title: "Multiple Styles",
      description: "Choose from realistic, cinematic, animated, or artistic styles to match your vision.",
    },
    {
      title: "Custom Duration",
      description: "Generate videos from 3 to 60 seconds, perfect for any platform or use case.",
    },
    {
      title: "High Resolution",
      description: "Create videos in stunning 4K quality with smooth 60fps playback.",
    },
    {
      title: "Fast Generation",
      description: "Get your videos in minutes, not hours. Our optimized AI processes requests quickly.",
    },
    {
      title: "Commercial Use",
      description: "Full rights to use generated videos for personal or commercial projects.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-white">Sora 2</h1>
            </div>
            <div className="flex items-center gap-4">
              <a href="#generate" className="text-sm text-gray-300 hover:text-white transition-colors">
                Generate
              </a>
              <a href="#examples" className="text-sm text-gray-300 hover:text-white transition-colors">
                Examples
              </a>
              <a href="#features" className="text-sm text-gray-300 hover:text-white transition-colors">
                Features
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-5xl font-bold text-white sm:text-6xl lg:text-7xl">
            Create Stunning Videos
            <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              With AI Magic
            </span>
          </h2>
          <p className="mt-6 text-xl text-gray-300 sm:text-2xl">
            Transform your ideas into professional videos in seconds. No editing skills required.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a
              href="#generate"
              className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 text-lg font-semibold text-white transition-transform hover:scale-105"
            >
              Start Creating
            </a>
            <a
              href="#examples"
              className="rounded-full border-2 border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              View Examples
            </a>
          </div>
        </div>
      </section>

      {/* Video Generation Interface */}
      <section id="generate" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
            <h3 className="mb-6 text-3xl font-bold text-white">Generate Your Video</h3>
            
            <div className="space-y-6">
              {/* Prompt Input */}
              <div>
                <label htmlFor="prompt" className="mb-2 block text-sm font-medium text-gray-300">
                  Describe your video
                </label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="A majestic eagle soaring over snow-capped mountains at sunrise..."
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  rows={4}
                />
              </div>

              {/* Parameters Grid */}
              <div className="grid gap-6 sm:grid-cols-3">
                {/* Duration */}
                <div>
                  <label htmlFor="duration" className="mb-2 block text-sm font-medium text-gray-300">
                    Duration
                  </label>
                  <select
                    id="duration"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  >
                    <option value="3">3 seconds</option>
                    <option value="5">5 seconds</option>
                    <option value="10">10 seconds</option>
                    <option value="15">15 seconds</option>
                    <option value="30">30 seconds</option>
                    <option value="60">60 seconds</option>
                  </select>
                </div>

                {/* Aspect Ratio */}
                <div>
                  <label htmlFor="aspectRatio" className="mb-2 block text-sm font-medium text-gray-300">
                    Aspect Ratio
                  </label>
                  <select
                    id="aspectRatio"
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  >
                    <option value="16:9">16:9 (Landscape)</option>
                    <option value="9:16">9:16 (Portrait)</option>
                    <option value="1:1">1:1 (Square)</option>
                    <option value="4:3">4:3 (Classic)</option>
                  </select>
                </div>

                {/* Style */}
                <div>
                  <label htmlFor="style" className="mb-2 block text-sm font-medium text-gray-300">
                    Style
                  </label>
                  <select
                    id="style"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  >
                    <option value="realistic">Realistic</option>
                    <option value="cinematic">Cinematic</option>
                    <option value="animated">Animated</option>
                    <option value="artistic">Artistic</option>
                  </select>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4 text-lg font-semibold text-white transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
              >
                {isGenerating ? "Generating..." : "Generate Video"}
              </button>

              {/* Progress Bar */}
              {isGenerating && (
                <div className="space-y-2">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-center text-sm text-gray-400">
                    Processing your video... {progress}%
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Examples Gallery */}
      <section id="examples" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h3 className="text-4xl font-bold text-white">Example Generations</h3>
            <p className="mt-4 text-xl text-gray-300">
              See what others have created with Sora 2
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {exampleVideos.map((video, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all hover:scale-105 hover:border-white/20"
              >
                <div
                  className="aspect-video w-full"
                  style={{ background: video.thumbnail }}
                />
                <div className="p-4">
                  <h4 className="mb-2 text-lg font-semibold text-white">{video.title}</h4>
                  <p className="text-sm text-gray-400">{video.prompt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h3 className="text-4xl font-bold text-white">Powerful Features</h3>
            <p className="mt-4 text-xl text-gray-300">
              Everything you need to create amazing videos
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10"
              >
                <h4 className="mb-3 text-xl font-semibold text-white">{feature.title}</h4>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/20 px-4 py-8 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-gray-400">
            © 2025 Sora 2. Powered by advanced AI technology.
          </p>
        </div>
      </footer>
    </div>
  );
}
