"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Code2,
  Search,
  Home,
  ImageIcon,
  Video,
  Music,
  Palette,
  Type,
  Star,
  Settings,
  Chrome,
  Download,
  Heart,
  ExternalLink,
  ThumbsUp,
  MessageSquare,
  Eye,
} from "lucide-react"
import { useState } from "react"

export default function Page() {
  const [activePage, setActivePage] = useState("dashboard")

  const resources = [
    // Free Themes
    {
      id: 1,
      name: "Tailwind UI",
      description: "Beautiful UI components built with Tailwind CSS",
      category: "Free Themes",
      url: "https://tailwindui.com",
      image: "/tailwind-ui-components.png",
      downloads: "45.2k",
      likes: 1250,
      reviews: 89,
      rating: 4.9,
      tags: ["React", "Vue", "HTML"],
      featured: true,
    },
    {
      id: 2,
      name: "Bootstrap Themes",
      description: "Free Bootstrap templates and themes",
      category: "Free Themes",
      url: "https://startbootstrap.com",
      image: "/bootstrap-themes.png",
      downloads: "32.1k",
      likes: 890,
      reviews: 67,
      rating: 4.7,
      tags: ["Bootstrap", "HTML", "CSS"],
    },
    {
      id: 3,
      name: "HTML5 UP",
      description: "Responsive HTML5 and CSS3 site templates",
      category: "Free Themes",
      url: "https://html5up.net",
      image: "/html5-templates.png",
      downloads: "28.5k",
      likes: 756,
      reviews: 45,
      rating: 4.8,
      tags: ["HTML5", "CSS3", "Responsive"],
    },
    {
      id: 13,
      name: "Creative Tim",
      description: "Premium and free Bootstrap themes",
      category: "Free Themes",
      url: "https://creative-tim.com",
      image: "/creative-bootstrap-themes.png",
      downloads: "67.8k",
      likes: 1456,
      reviews: 123,
      rating: 4.6,
      tags: ["Bootstrap", "Material", "Premium"],
    },
    {
      id: 14,
      name: "ThemeForest Free",
      description: "Free website templates and themes",
      category: "Free Themes",
      url: "https://themeforest.net/free",
      image: "/themeforest-free-templates.png",
      downloads: "89.3k",
      likes: 2134,
      reviews: 178,
      rating: 4.5,
      tags: ["WordPress", "HTML", "React"],
    },
    // Images & Graphics
    {
      id: 4,
      name: "Unsplash",
      description: "High-quality free photos for your projects",
      category: "Images & Graphics",
      url: "https://unsplash.com",
      image: "/unsplash-photos.png",
      downloads: "120.3k",
      likes: 2340,
      reviews: 156,
      rating: 4.9,
      tags: ["Photos", "Free", "HD"],
      featured: true,
    },
    {
      id: 5,
      name: "Pexels",
      description: "Free stock photos and videos",
      category: "Images & Graphics",
      url: "https://pexels.com",
      image: "/pexels-stock-photos.png",
      downloads: "98.7k",
      likes: 1890,
      reviews: 134,
      rating: 4.8,
      tags: ["Stock Photos", "Videos", "Free"],
    },
    {
      id: 6,
      name: "Freepik",
      description: "Free vectors, photos, and PSD files",
      category: "Images & Graphics",
      url: "https://freepik.com",
      image: "/freepik-vectors.png",
      downloads: "87.2k",
      likes: 1567,
      reviews: 98,
      rating: 4.6,
      tags: ["Vectors", "PSD", "Graphics"],
    },
    {
      id: 15,
      name: "Pixabay",
      description: "Free images, vectors, and illustrations",
      category: "Images & Graphics",
      url: "https://pixabay.com",
      image: "/pixabay-free-images.png",
      downloads: "156.7k",
      likes: 3245,
      reviews: 234,
      rating: 4.7,
      tags: ["Images", "Vectors", "Illustrations"],
    },
    {
      id: 16,
      name: "Undraw",
      description: "Open-source illustrations for any idea",
      category: "Images & Graphics",
      url: "https://undraw.co",
      image: "/undraw-illustrations.png",
      downloads: "78.9k",
      likes: 1876,
      reviews: 145,
      rating: 4.8,
      tags: ["Illustrations", "SVG", "Open Source"],
    },
    // Videos & Animations
    {
      id: 17,
      name: "Mixkit",
      description: "Free stock video clips and music",
      category: "Videos & Animations",
      url: "https://mixkit.co",
      image: "/mixkit-video-clips.png",
      downloads: "45.6k",
      likes: 987,
      reviews: 67,
      rating: 4.6,
      tags: ["Video", "Music", "Stock"],
    },
    {
      id: 18,
      name: "Videvo",
      description: "Free HD stock footage and motion graphics",
      category: "Videos & Animations",
      url: "https://videvo.net",
      image: "/videvo-stock-footage.png",
      downloads: "67.3k",
      likes: 1234,
      reviews: 89,
      rating: 4.7,
      tags: ["HD Video", "Motion Graphics", "Free"],
    },
    {
      id: 19,
      name: "LottieFiles",
      description: "Free animations for web and mobile",
      category: "Videos & Animations",
      url: "https://lottiefiles.com",
      image: "/lottie-animations.png",
      downloads: "89.1k",
      likes: 2156,
      reviews: 178,
      rating: 4.9,
      tags: ["Lottie", "Animations", "JSON"],
      featured: true,
    },
    // Audio & Sound Effects
    {
      id: 20,
      name: "Freesound",
      description: "Free audio clips and sound effects",
      category: "Audio & Sound Effects",
      url: "https://freesound.org",
      image: "/freesound-audio-clips.png",
      downloads: "34.5k",
      likes: 678,
      reviews: 45,
      rating: 4.5,
      tags: ["Audio", "Sound Effects", "Free"],
    },
    {
      id: 21,
      name: "Zapsplat",
      description: "Free sound effects and music",
      category: "Audio & Sound Effects",
      url: "https://zapsplat.com",
      image: "/zapsplat-sound-effects.png",
      downloads: "56.7k",
      likes: 1123,
      reviews: 78,
      rating: 4.6,
      tags: ["Sound Effects", "Music", "Royalty Free"],
    },
    {
      id: 22,
      name: "YouTube Audio Library",
      description: "Free music and sound effects from YouTube",
      category: "Audio & Sound Effects",
      url: "https://youtube.com/audiolibrary",
      image: "/youtube-audio-library.png",
      downloads: "123.4k",
      likes: 2567,
      reviews: 189,
      rating: 4.8,
      tags: ["YouTube", "Royalty Free", "Music"],
    },
    // Chrome Extensions
    {
      id: 7,
      name: "React Developer Tools",
      description: "Debug React components in Chrome DevTools",
      category: "Chrome Extensions",
      url: "https://chrome.google.com/webstore/detail/react-developer-tools",
      image: "/react-developer-tools.png",
      downloads: "156.8k",
      likes: 3240,
      reviews: 234,
      rating: 4.9,
      tags: ["React", "Debug", "DevTools"],
      featured: true,
    },
    {
      id: 8,
      name: "Vue.js devtools",
      description: "Browser DevTools extension for debugging Vue.js",
      category: "Chrome Extensions",
      url: "https://chrome.google.com/webstore/detail/vuejs-devtools",
      image: "/vue-devtools.png",
      downloads: "89.4k",
      likes: 1876,
      reviews: 145,
      rating: 4.8,
      tags: ["Vue", "Debug", "DevTools"],
    },
    {
      id: 23,
      name: "ColorZilla",
      description: "Advanced eyedropper and color picker",
      category: "Chrome Extensions",
      url: "https://chrome.google.com/webstore/detail/colorzilla",
      image: "/colorzilla-color-picker.png",
      downloads: "234.5k",
      likes: 4567,
      reviews: 345,
      rating: 4.7,
      tags: ["Color Picker", "Design", "CSS"],
    },
    {
      id: 24,
      name: "Wappalyzer",
      description: "Identify web technologies",
      category: "Chrome Extensions",
      url: "https://chrome.google.com/webstore/detail/wappalyzer",
      image: "/wappalyzer-technology-detector.png",
      downloads: "178.9k",
      likes: 3456,
      reviews: 267,
      rating: 4.6,
      tags: ["Technology", "Analysis", "Web"],
    },
    // Font Libraries
    {
      id: 9,
      name: "Google Fonts",
      description: "Free web fonts for your designs",
      category: "Font Libraries",
      url: "https://fonts.google.com",
      image: "/google-fonts.png",
      downloads: "234.5k",
      likes: 4560,
      reviews: 345,
      rating: 4.9,
      tags: ["Web Fonts", "Typography", "Free"],
      featured: true,
    },
    {
      id: 10,
      name: "Font Squirrel",
      description: "Free fonts for commercial use",
      category: "Font Libraries",
      url: "https://fontsquirrel.com",
      image: "/font-squirrel.png",
      downloads: "67.3k",
      likes: 1234,
      reviews: 89,
      rating: 4.7,
      tags: ["Commercial", "Free", "Typography"],
    },
    {
      id: 25,
      name: "DaFont",
      description: "Free fonts for download",
      category: "Font Libraries",
      url: "https://dafont.com",
      image: "/dafont-free-fonts.png",
      downloads: "145.6k",
      likes: 2789,
      reviews: 198,
      rating: 4.5,
      tags: ["Free Fonts", "Download", "Typography"],
    },
    {
      id: 26,
      name: "Adobe Fonts",
      description: "Thousands of fonts from Adobe",
      category: "Font Libraries",
      url: "https://fonts.adobe.com",
      image: "/adobe-fonts-typography.png",
      downloads: "89.7k",
      likes: 1567,
      reviews: 123,
      rating: 4.8,
      tags: ["Adobe", "Premium", "Web Fonts"],
    },
    // Icon Collections
    {
      id: 11,
      name: "Heroicons",
      description: "Beautiful hand-crafted SVG icons",
      category: "Icon Collections",
      url: "https://heroicons.com",
      image: "/heroicons-svg.png",
      downloads: "145.7k",
      likes: 2890,
      reviews: 178,
      rating: 5.0,
      tags: ["SVG", "Icons", "Tailwind"],
      featured: true,
    },
    {
      id: 12,
      name: "Feather Icons",
      description: "Simply beautiful open source icons",
      category: "Icon Collections",
      url: "https://feathericons.com",
      image: "/feather-icons.png",
      downloads: "98.2k",
      likes: 2145,
      reviews: 134,
      rating: 4.9,
      tags: ["SVG", "Open Source", "Minimal"],
    },
    {
      id: 27,
      name: "Font Awesome",
      description: "The web's most popular icon set",
      category: "Icon Collections",
      url: "https://fontawesome.com",
      image: "/font-awesome-icons.png",
      downloads: "567.8k",
      likes: 8934,
      reviews: 567,
      rating: 4.8,
      tags: ["Icons", "Web Fonts", "Popular"],
    },
    {
      id: 28,
      name: "Lucide",
      description: "Beautiful & consistent icon toolkit",
      category: "Icon Collections",
      url: "https://lucide.dev",
      image: "/placeholder.svg?height=200&width=300",
      downloads: "78.9k",
      likes: 1456,
      reviews: 89,
      rating: 4.9,
      tags: ["SVG", "React", "Vue"],
    },
  ]

  const getResourcesByCategory = (category: string) => {
    return resources.filter((resource) => resource.category === category)
  }

  const renderResourceList = (title: string, category: string) => (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {title}
          </h1>
          <p className="text-gray-400">Discover the best {title.toLowerCase()} for your projects</p>
        </div>
        <Button className="gap-2 bg-purple-600 hover:bg-purple-700">
          <Download className="h-4 w-4" />
          Download All
        </Button>
      </div>

      <Card className="p-6 bg-black/20 border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">All {title}</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-white/20 hover:bg-white/5 bg-transparent">
              Filter
            </Button>
            <Button variant="outline" size="sm" className="border-white/20 hover:bg-white/5 bg-transparent">
              Sort by Popular
            </Button>
          </div>
        </div>

        <div className="grid gap-4">
          {getResourcesByCategory(category).map((resource) => (
            <div
              key={resource.id}
              className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                <img
                  src={resource.image || "/placeholder.svg"}
                  alt={resource.name}
                  className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-white group-hover:text-purple-300 transition-colors">
                        {resource.name}
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">{resource.description}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0 ml-4">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-300">{resource.rating}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {resource.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="bg-purple-500/20 text-purple-300 text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        {resource.downloads}
                      </span>
                      <span>{resource.category}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost" className="gap-1 hover:bg-purple-500/20 hover:text-purple-300">
                        <ThumbsUp className="h-4 w-4" />
                        {resource.likes}
                      </Button>
                      <Button size="sm" variant="ghost" className="gap-1 hover:bg-purple-500/20 hover:text-purple-300">
                        <MessageSquare className="h-4 w-4" />
                        {resource.reviews}
                      </Button>
                      <Button
                        size="sm"
                        className="gap-1 bg-purple-600 hover:bg-purple-700"
                        onClick={() => window.open(resource.url, "_blank")}
                      >
                        <ExternalLink className="h-4 w-4" />
                        Visit
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )

  const renderFavoritesPage = () => (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Favorites & Reviews
          </h1>
          <p className="text-gray-400">Your liked resources and reviews</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 bg-black/20 border-white/10">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-400" />
            Your Favorites
          </h3>
          <div className="space-y-3">
            {resources.slice(0, 5).map((resource) => (
              <div key={resource.id} className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                <img
                  src={resource.image || "/placeholder.svg"}
                  alt={resource.name}
                  className="w-12 h-12 rounded object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-white">{resource.name}</h4>
                  <p className="text-sm text-gray-400">{resource.category}</p>
                </div>
                <Button size="sm" variant="ghost" className="text-red-400 hover:bg-red-500/20">
                  <Heart className="h-4 w-4 fill-current" />
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-black/20 border-white/10">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-blue-400" />
            Recent Reviews
          </h3>
          <div className="space-y-4">
            {resources.slice(0, 3).map((resource) => (
              <div key={resource.id} className="p-3 rounded-lg bg-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={resource.image || "/placeholder.svg"}
                    alt={resource.name}
                    className="w-8 h-8 rounded object-cover"
                  />
                  <span className="font-medium text-white">{resource.name}</span>
                  <div className="flex items-center gap-1 ml-auto">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm">{resource.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-400">
                  Great resource for web development projects. Highly recommended!
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )

  const renderSettingsPage = () => (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
          Settings
        </h1>
        <p className="text-gray-400">Customize your DevHub experience</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6 bg-black/20 border-white/10">
          <h3 className="text-lg font-semibold mb-4">Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-white">Dark Mode</span>
              <Button size="sm" variant="outline" className="border-purple-500/30 bg-transparent">
                Enabled
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white">Email Notifications</span>
              <Button size="sm" variant="outline" className="border-purple-500/30 bg-transparent">
                On
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white">Auto-download</span>
              <Button size="sm" variant="outline" className="border-purple-500/30 bg-transparent">
                Off
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-black/20 border-white/10">
          <h3 className="text-lg font-semibold mb-4">Account</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-400">Username</label>
              <Input className="mt-1 bg-white/5 border-white/10" placeholder="developer123" />
            </div>
            <div>
              <label className="text-sm text-gray-400">Email</label>
              <Input className="mt-1 bg-white/5 border-white/10" placeholder="dev@example.com" />
            </div>
            <Button className="w-full bg-purple-600 hover:bg-purple-700">Save Changes</Button>
          </div>
        </Card>
      </div>
    </div>
  )

  const renderDashboard = () => {
    const featuredResources = resources.filter((resource) => resource.featured)
    const allResources = resources

    return (
      <div>
        <div className="mb-8 flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Developer Resources Hub
            </h1>
            <p className="text-gray-400">Discover free tools, assets, and resources for your next project</p>
          </div>
          <Button className="gap-2 bg-purple-600 hover:bg-purple-700">
            <Download className="h-4 w-4" />
            Quick Download
          </Button>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Star className="h-6 w-6 text-yellow-400" />
            Featured Resources
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredResources.map((resource) => (
              <Card
                key={resource.id}
                className="p-0 bg-black/20 border-white/10 overflow-hidden hover:border-purple-500/30 transition-all duration-300 group"
              >
                <div className="relative">
                  <img
                    src={resource.image || "/placeholder.svg"}
                    alt={resource.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-purple-600/90 text-white">{resource.category}</Badge>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-semibold text-lg text-white group-hover:text-purple-300 transition-colors">
                      {resource.name}
                    </h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-300">{resource.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">{resource.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {resource.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="bg-purple-500/20 text-purple-300 text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        {resource.downloads}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        {resource.reviews}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 gap-2 border-purple-500/30 hover:bg-purple-500/20 hover:border-purple-400 bg-transparent"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      Like ({resource.likes})
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-2 border-purple-500/30 hover:bg-purple-500/20 hover:border-purple-400 bg-transparent"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Review
                    </Button>
                    <Button
                      size="sm"
                      className="gap-2 bg-purple-600 hover:bg-purple-700"
                      onClick={() => window.open(resource.url, "_blank")}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Visit
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-6 bg-black/20 border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">All Resources</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-white/20 hover:bg-white/5 bg-transparent">
                Filter
              </Button>
              <Button variant="outline" size="sm" className="border-white/20 hover:bg-white/5 bg-transparent">
                Sort by Popular
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            {allResources.slice(0, 8).map((resource) => (
              <div
                key={resource.id}
                className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={resource.image || "/placeholder.svg"}
                    alt={resource.name}
                    className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-medium text-white group-hover:text-purple-300 transition-colors">
                          {resource.name}
                        </h3>
                        <p className="text-sm text-gray-400 mt-1">{resource.description}</p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0 ml-4">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-300">{resource.rating}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {resource.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="bg-purple-500/20 text-purple-300 text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Download className="h-4 w-4" />
                          {resource.downloads}
                        </span>
                        <span>{resource.category}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="gap-1 hover:bg-purple-500/20 hover:text-purple-300"
                        >
                          <ThumbsUp className="h-4 w-4" />
                          {resource.likes}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="gap-1 hover:bg-purple-500/20 hover:text-purple-300"
                        >
                          <MessageSquare className="h-4 w-4" />
                          {resource.reviews}
                        </Button>
                        <Button
                          size="sm"
                          className="gap-1 bg-purple-600 hover:bg-purple-700"
                          onClick={() => window.open(resource.url, "_blank")}
                        >
                          <ExternalLink className="h-4 w-4" />
                          Visit
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    )
  }

  const renderMainContent = () => {
    switch (activePage) {
      case "themes":
        return renderResourceList("Free Themes", "Free Themes")
      case "images":
        return renderResourceList("Images & Graphics", "Images & Graphics")
      case "videos":
        return renderResourceList("Videos & Animations", "Videos & Animations")
      case "audio":
        return renderResourceList("Audio & Sound Effects", "Audio & Sound Effects")
      case "extensions":
        return renderResourceList("Chrome Extensions", "Chrome Extensions")
      case "fonts":
        return renderResourceList("Font Libraries", "Font Libraries")
      case "icons":
        return renderResourceList("Icon Collections", "Icon Collections")
      case "favorites":
        return renderFavoritesPage()
      case "settings":
        return renderSettingsPage()
      default:
        return renderDashboard()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="grid lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-white/10 bg-black/20 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-2 border-b border-white/10 px-6">
            <Code2 className="h-6 w-6 text-purple-400" />
            <span className="font-bold text-xl">DevHub</span>
          </div>
          <div className="px-4 py-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input placeholder="Search resources..." className="bg-white/5 border-white/10 pl-10" />
            </div>
          </div>
          <nav className="space-y-1 px-2">
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "dashboard" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("dashboard")}
            >
              <Home className="h-4 w-4" />
              Dashboard
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "themes" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("themes")}
            >
              <Palette className="h-4 w-4" />
              Free Themes
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "images" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("images")}
            >
              <ImageIcon className="h-4 w-4" />
              Images & Graphics
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "videos" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("videos")}
            >
              <Video className="h-4 w-4" />
              Videos & Animations
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "audio" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("audio")}
            >
              <Music className="h-4 w-4" />
              Audio & Sound Effects
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "extensions" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("extensions")}
            >
              <Chrome className="h-4 w-4" />
              Chrome Extensions
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "fonts" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("fonts")}
            >
              <Type className="h-4 w-4" />
              Font Libraries
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "icons" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("icons")}
            >
              <Star className="h-4 w-4" />
              Icon Collections
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "favorites" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("favorites")}
            >
              <Heart className="h-4 w-4" />
              Favorites & Reviews
            </Button>
            <Button
              variant="ghost"
              className={`w-full justify-start gap-3 ${activePage === "settings" ? "text-purple-300 bg-purple-500/20" : "hover:bg-white/5"}`}
              onClick={() => setActivePage("settings")}
            >
              <Settings className="h-4 w-4" />
              Settings
            </Button>
          </nav>
        </aside>

        <main className="p-6">{renderMainContent()}</main>
      </div>
    </div>
  )
}
