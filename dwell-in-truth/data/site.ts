import {
  BookOpen,
  HeartHandshake,
  Leaf,
  MessageCircleQuestion,
  Mic2,
  Sprout,
} from "lucide-react";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "/articles" },
  { label: "Podcast", href: "/podcast" },
  { label: "About", href: "/about" },
  { label: "Resources", href: "/resources" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const features = [
  {
    title: "Biblical Truth",
    description: "Grounded reflections that help you abide in Christ.",
    icon: BookOpen,
  },
  {
    title: "Heart & Hope",
    description: "Encouragement for weary seasons and quiet growth.",
    icon: HeartHandshake,
  },
  {
    title: "Healing & Growth",
    description: "Faithful care for emotional and spiritual restoration.",
    icon: Sprout,
  },
];

export const articles = [
  {
    title: "When God Feels Far Away",
    category: "Faith",
    date: "May 18, 2026",
    excerpt:
      "A gentle reflection for seasons when prayer feels quiet and hope feels thin.",
    image:
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Hope in the Waiting",
    category: "Encouragement",
    date: "May 21, 2026",
    excerpt:
      "Learning to trust the slow work of grace when answers do not come quickly.",
    image:
      "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "The Beauty of God’s Sovereignty",
    category: "Theology",
    date: "May 29, 2026",
    excerpt:
      "Resting in the wisdom and kindness of God when life feels uncertain.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
];

export const podcastEpisodes = [
  {
    title: "The Truth That Steadies the Soul",
    duration: "28 min",
  },
  {
    title: "Grace for Overwhelmed Hearts",
    duration: "31 min",
  },
  {
    title: "Finding Rest in Hidden Places",
    duration: "24 min",
  },
];

export const faqs = [
  {
    question: "What is Dwell in Truth?",
    answer:
      "Dwell in Truth is a Christian ministry created to help people abide in Christ through biblical teaching, thoughtful resources, and gentle encouragement.",
  },
  {
    question: "Do you offer biblical counselling?",
    answer:
      "The ministry offers biblical encouragement and pastoral care resources. Formal counselling details can be added when your backend and service pages are ready.",
  },
  {
    question: "Can I request prayer?",
    answer:
      "Yes. A prayer request workflow will be added during the backend phase using a secure form and email notification system.",
  },
];

export const quickLinks = [
  {
    title: "Listen",
    description: "Conversations about faith, truth, and healing.",
    icon: Mic2,
  },
  {
    title: "Ask",
    description: "Questions about Scripture, life, and ministry.",
    icon: MessageCircleQuestion,
  },
  {
    title: "Grow",
    description: "Resources for discipleship and spiritual formation.",
    icon: Leaf,
  },
];