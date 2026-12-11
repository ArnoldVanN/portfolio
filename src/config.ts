import type { StatusSource } from "@/components/StatusPill";

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Stack", href: "/#stack" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
  { label: "Blog", href: "/blog" },
] as const;

export const about = {
  paragraphs: [
    "I am a Full-Stack developer from Belgium.",
    "Well versed in the entire development process from architecture design to CI, monitoring and maintenance. I build anything from CLI tools to distributed systems, applying DevOps and security best practices.",
  ],
} as const;

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  image?: { src: string; alt: string };
  /** A Seer endpoint on a public dashboard, shown as a live status light and uptime. */
  status?: StatusSource;
};

export const projects: Project[] = [
  {
    title: "Aquila Hosting",
    description:
      "A commercial game server hosting platform currently in operation",
    tags: ["Go", "TypeScript", "Kubernetes", "Next.js"],
    href: "https://aquilahosting.com",
    image: {
      src: "/projects/aquila-hosting.webp",
      alt: "Aquila Hosting server dashboard with resource usage charts and a live console",
    },
    status: { host: "status.aquilahosting.com", endpoint: "aquila-website" },
  },
  {
    title: "Aquila Community",
    description: "Community forum for Aquila Hosting customers",
    tags: ["Next.js", "TypeScript", "ConnectRPC", "Go"],
    href: "https://community.aquilahosting.com",
    image: {
      src: "/projects/aquila-community.webp",
      alt: "Aquila Community post announcing the official community Minecraft server",
    },
    status: { host: "status.aquilahosting.com", endpoint: "aquila-community" },
  },
  {
    title: "Seer",
    description:
      "Highly available, self-hosted status pages and uptime monitoring",
    tags: ["Go", "TypeScript", "PostgreSQL", "Kubernetes"],
    href: "https://github.com/ArnoldVanN/seer",
    image: {
      src: "/projects/seer.webp",
      alt: "Seer status page with uptime bars for sites and cluster services",
    },
    status: {
      host: "status.arnovannieuwenhuyzen.com",
      endpoint: "seer-arnovannieuwenhuyzen-com",
    },
  },
  {
    title: "Home Ops",
    description:
      "GitOps-managed home Kubernetes cluster hosting my personal sites",
    tags: ["Kubernetes", "Flux", "GitOps", "Tailscale"],
    href: "https://github.com/ArnoldVanN/home-ops",
    image: {
      src: "/projects/home-ops.webp",
      alt: "Flux status dashboard showing the home-ops cluster in sync",
    },
  },
  {
    title: "Monotrack",
    description: "A CLI tool to ease the pains of CI in a monorepo",
    tags: ["Go", "CI/CD", "GitHub Actions"],
    href: "https://github.com/arnoldvann/monotrack",
    image: {
      src: "/projects/monotrack.webp",
      alt: "Merged Monotrack release pull request with a generated changelog for Seer v0.1.7",
    },
  },
  {
    title: "Dotfiles Script",
    description: "Idempotent one-shot dotfiles installation script for Linux",
    tags: ["Bash", "Linux"],
    href: "https://github.com/ArnoldVanN/dotfiles",
    image: {
      src: "/projects/dotfiles.webp",
      alt: "Output of dotfiles install script",
    },
  },
  {
    title: "Artist portfolio",
    description: "A static site built with React and Tailwind CSS",
    tags: ["React", "Tailwind CSS", "Vite", "GitHub Actions"],
    href: "https://greetvandewynckele.com",
    image: {
      src: "/projects/artist-portfolio.webp",
      alt: "Preview of greetvandewynckele.com",
    },
    status: {
      host: "status.arnovannieuwenhuyzen.com",
      endpoint: "greetvandewynckele-com",
    },
  },
];

export type Tech = {
  name: string;
  icon?: string;
  iconClassName?: string;
};

export const langKinds = ["Frontend", "Backend"] as const;
export type LangKind = (typeof langKinds)[number];

export type Lang = Tech & { kind: LangKind[] };

export const programming: Lang[] = [
  { name: "Go", kind: ["Backend"], icon: "/icons/go.svg" },
  { name: "Node.js", kind: ["Frontend", "Backend"], icon: "/icons/nodejs.svg" },
  { name: "Python", kind: ["Backend"], icon: "/icons/python.svg" },
  { name: "gRPC", kind: ["Backend"], icon: "/icons/grpc.svg" },
  { name: "ConnectRPC", kind: ["Backend"], icon: "/icons/connectrpc.svg" },
  { name: "Kubebuilder", kind: ["Backend"], icon: "/icons/kubebuilder.svg" },
  {
    name: "TypeScript",
    kind: ["Frontend", "Backend"],
    icon: "/icons/typescript.svg",
  },
  { name: "React", kind: ["Frontend"], icon: "/icons/react.svg" },
  { name: "Next.js", kind: ["Frontend", "Backend"], icon: "/icons/nextjs.svg" },
  { name: "Tailwind CSS", kind: ["Frontend"], icon: "/icons/tailwindcss.svg" },
  { name: "Git", kind: [], icon: "/icons/git.svg" },
];

export const devops: Tech[] = [
  { name: "Docker", icon: "/icons/docker.svg" },
  { name: "Kubernetes", icon: "/icons/kubernetes.svg" },
  { name: "Talos Linux", icon: "/icons/talos.svg" },
  { name: "Linux", icon: "/icons/linux.svg" },
  { name: "Helm", icon: "/icons/helm.svg" },
  { name: "Flux", icon: "/icons/flux.svg" },
  { name: "Istio", icon: "/icons/istio.svg" },
  { name: "Terraform", icon: "/icons/terraform.svg" },
  {
    name: "Ansible",
    icon: "/icons/ansible.svg",
    iconClassName: "dark:invert",
  },
  { name: "GitHub Actions", icon: "/icons/githubactions.svg" },
  { name: "GitLab", icon: "/icons/gitlab.svg" },
  {
    name: "Tailscale",
    icon: "/icons/tailscale.svg",
    iconClassName: "dark:invert",
  },
  { name: "Vault", icon: "/icons/vault.svg" },
  { name: "Cloudflare", icon: "/icons/cloudflare.svg" },
  { name: "Hetzner", icon: "/icons/hetzner.svg" },
];

export const observability: Tech[] = [
  { name: "Prometheus", icon: "/icons/prometheus.svg" },
  { name: "VictoriaMetrics", icon: "/icons/victoriametrics.svg" },
  { name: "Grafana", icon: "/icons/grafana.svg" },
  { name: "OpenTelemetry", icon: "/icons/opentelemetry.svg" },
  { name: "Loki", icon: "/icons/loki.svg" },
  { name: "Tempo", icon: "/icons/tempo.svg" },
  { name: "Alloy", icon: "/icons/alloy.svg" },
  {
    name: "VictoriaLogs",
    icon: "/icons/victorialogs.svg",
    iconClassName: "dark:invert",
  },
];

export const databases: Tech[] = [
  { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
  { name: "MongoDB", icon: "/icons/mongodb.svg" },
  { name: "Redis", icon: "/icons/redis.svg" },
  { name: "S3", icon: "/icons/s3.svg" },
  { name: "Longhorn", icon: "/icons/longhorn.svg" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/ArnoldVanN" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/arno-van-nieuwenhuyzen",
  },
  { label: "Email", href: "mailto:arnovannieuwenhuyzen@outlook.com" },
] as const;

export const site = {
  url: "https://arnovannieuwenhuyzen.com",
  name: "Arno Van Nieuwenhuyzen",
  defaultImage: {
    src: "/og-default.png",
    alt: "Arno Van Nieuwenhuyzen — Full-stack developer",
  },
} as const;
