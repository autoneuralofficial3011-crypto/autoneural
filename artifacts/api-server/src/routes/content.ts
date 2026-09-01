import { Router, type IRouter } from "express";
import {
  faqs,
  posts,
  projects,
  services,
  stats,
  testimonials,
} from "../content/site-content";

const router: IRouter = Router();

/** Site content is static, so let CDNs and browsers cache it for a while. */
const CACHE_CONTROL = "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";

function query(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

router.get("/testimonials", (_req, res) => {
  res.set("Cache-Control", CACHE_CONTROL).json(testimonials);
});

router.get("/projects", (req, res) => {
  const category = query(req.query["category"]);
  const featuredOnly = req.query["featured"] === "true";

  const rows = projects.filter(
    (project) =>
      (!category || project.category === category) &&
      (!featuredOnly || project.featured),
  );

  res.set("Cache-Control", CACHE_CONTROL).json(rows);
});

router.get("/stats", (_req, res) => {
  res.set("Cache-Control", CACHE_CONTROL).json(stats);
});

router.get("/faqs", (req, res) => {
  const topic = query(req.query["topic"]);
  const rows = topic ? faqs.filter((faq) => faq.topic === topic) : faqs;

  res.set("Cache-Control", CACHE_CONTROL).json(rows);
});

router.get("/services", (req, res) => {
  const category = query(req.query["category"]);
  const rows = category
    ? services.filter((service) => service.category === category)
    : services;

  res.set("Cache-Control", CACHE_CONTROL).json(rows);
});

router.get("/posts", (_req, res) => {
  const rows = [...posts].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );

  res.set("Cache-Control", CACHE_CONTROL).json(rows);
});

export default router;
