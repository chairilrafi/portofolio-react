import type { Project } from "./projects"

export const CONTACT = {
  email: "chairilraffi@gmail.com",
  github: "https://github.com/chairilrafi11",
  githubLabel: "github.com/chairilrafi11",
  linkedin: "https://linkedin.com/in/chairil-rafi-705510180",
  linkedinLabel: "linkedin.com/in/chairil-rafi-705510180",
  whatsapp: "628985722049",
  whatsappDisplay: "+62 898 5722 049",
  whatsappUrl: "https://wa.me/628985722049",
}

export type StackCategory = "core" | "frontend" | "backend" | "mobile" | "cloud"

export interface StackItem {
  name: string
  cats: StackCategory[]
  tier: string
  devicon?: string
  darkInvert?: boolean
  activeDot?: boolean
  customSvg?: "minio" | "nomad" | "consul" | "odoo"
  matchTerms?: string[]
  fallbackNote?: string
}

export const STACK_CATALOG: StackItem[] = [
  { name: "Next.js", cats: ["core", "frontend"], tier: "Core Production", devicon: "devicon-nextjs-plain", darkInvert: true },
  { name: "React", cats: ["core", "frontend"], tier: "Core Production", devicon: "devicon-react-original colored" },
  { name: "Vue.js", cats: ["core", "frontend"], tier: "Core Production", devicon: "devicon-vuejs-plain colored" },
  { name: "TypeScript", cats: ["core", "frontend"], tier: "Core Production", devicon: "devicon-typescript-plain colored", fallbackNote: "Villa Management SaaS, Next.js & NestJS production stacks" },
  { name: "Tailwind CSS", cats: ["core", "frontend"], tier: "Core Production", devicon: "devicon-tailwindcss-original colored", fallbackNote: "Multi-tenant dashboards & portfolio" },
  { name: "Golang", cats: ["core", "backend"], tier: "Core Production", devicon: "devicon-go-original-wordmark colored" },
  { name: "NestJS", cats: ["core", "backend"], tier: "Core Production", devicon: "devicon-nestjs-original colored" },
  { name: "Laravel", cats: ["core", "backend"], tier: "Core Production", devicon: "devicon-laravel-original colored" },
  { name: "Python", cats: ["core", "backend"], tier: "Core Production", devicon: "devicon-python-plain colored", fallbackNote: "PARMA Computer Vision AI & FastAPI services" },
  { name: "FastAPI", cats: ["core", "backend"], tier: "Core Production", devicon: "devicon-fastapi-plain colored", fallbackNote: "Villa Management image-compression microservice" },
  { name: ".NET Core", cats: ["core", "backend"], tier: "Core Production", devicon: "devicon-dotnetcore-plain colored", fallbackNote: "Dompet personal finance backend API" },
  { name: "Rust", cats: ["backend", "cloud"], tier: "Active / OSS", activeDot: true, devicon: "devicon-rust-original", darkInvert: true, fallbackNote: "Active exploration & tooling" },
  { name: "Spring Boot", cats: ["backend", "cloud"], tier: "Active / Cloud", activeDot: true, devicon: "devicon-spring-original colored", fallbackNote: "Active cloud backend exploration" },
  { name: "Flutter", cats: ["core", "mobile"], tier: "Core Production", devicon: "devicon-flutter-plain colored" },
  { name: "Dart", cats: ["core", "mobile"], tier: "Core Production", devicon: "devicon-dart-plain colored", matchTerms: ["flutter"], fallbackNote: "Cross-platform mobile & Flutter Web" },
  { name: "Kotlin", cats: ["core", "mobile"], tier: "Core Production", devicon: "devicon-kotlin-plain colored", fallbackNote: "BNI Agen 46 banking app & EDC integration" },
  { name: "Android", cats: ["core", "mobile"], tier: "Core Production", devicon: "devicon-android-plain colored" },
  { name: "PostgreSQL", cats: ["core", "backend"], tier: "Core Production", devicon: "devicon-postgresql-plain colored" },
  { name: "Redis", cats: ["core", "backend"], tier: "Core Production", devicon: "devicon-redis-plain colored" },
  { name: "MS SQL Server", cats: ["core", "backend"], tier: "Core Production", devicon: "devicon-microsoftsqlserver-plain colored", fallbackNote: "Dompet relational store" },
  { name: "Docker", cats: ["core", "cloud"], tier: "Core Production", devicon: "devicon-docker-plain colored" },
  { name: "AWS", cats: ["cloud"], tier: "Active / Cloud", activeDot: true, devicon: "devicon-amazonwebservices-plain-wordmark colored", fallbackNote: "Cloud infrastructure & object storage labs" },
  { name: "Azure", cats: ["cloud"], tier: "Active / Cloud", activeDot: true, devicon: "devicon-azure-plain colored", fallbackNote: "Cloud service exploration" },
  { name: "GitHub Actions", cats: ["core", "cloud"], tier: "Core Production", devicon: "devicon-githubactions-plain colored", fallbackNote: "CI/CD pipelines & Docker image publishing" },
  { name: "MinIO", cats: ["core", "cloud"], tier: "Core Production", customSvg: "minio" },
  { name: "Nomad", cats: ["core", "cloud"], tier: "Core Production", customSvg: "nomad", fallbackNote: "Orchestration for Villa Management microservices" },
  { name: "Consul", cats: ["core", "cloud"], tier: "Core Production", customSvg: "consul", fallbackNote: "Service discovery for Villa Management microservices" },
  { name: "Odoo", cats: ["core", "backend"], tier: "Core Production", customSvg: "odoo" },
]

export function findStack(rawName: string): StackItem | undefined {
  const clean = rawName.toLowerCase().trim()
  return STACK_CATALOG.find((item) => {
    const n = item.name.toLowerCase()
    return (
      n === clean ||
      (clean === ".net" && n === ".net core") ||
      (clean === "spring" && n === "spring boot") ||
      (clean === "ios" && n === "android") ||
      n.includes(clean)
    )
  })
}

export function getMatchingProjectNames(item: StackItem, allProjects: Project[]): string[] {
  const terms = [item.name.toLowerCase(), ...(item.matchTerms ?? [])]
  return allProjects
    .filter((p) => {
      const hay = `${p.tech.join(" ")} ${p.longDescription ?? ""} ${p.description}`.toLowerCase()
      return terms.some((t) => hay.includes(t))
    })
    .map((p) => p.title)
}
