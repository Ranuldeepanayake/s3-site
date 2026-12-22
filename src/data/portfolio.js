/**
 * CV-derived content displayed by the static portfolio.
 * Personal home address, phone number, and referee details are intentionally omitted.
 */
export const portfolio = {
  introduction:
    "I work across cloud and DevOps engineering, helping teams ship and operate applications with dependable infrastructure, thoughtful automation, and clear observability.",
  about:
    "A resourceful cloud and DevOps engineer with experience supporting production platforms, building CI/CD pipelines, and working across cloud and containerized environments. I enjoy learning quickly, taking ownership, and making the systems behind great products easier to run.",
  email: "ranuldepanayake@outlook.com",
  cvPath: "/cv.pdf",
  experience: [
    {
      title: "Associate Cloud Engineer",
      company: "Tekgeeks",
      dates: "Mar 2026 — Aug 2026",
      summary:
        "Supported a Canadian client operating a sports gaming platform across a distributed, multi-region cloud environment.",
      highlights: [
        "Managed DigitalOcean infrastructure with Terraform and supported production application releases.",
        "Maintained replicated PostgreSQL databases, Bitbucket repositories and pipelines, DNS, and email services.",
        "Monitored system health and logs, automated routine operations, and helped maintain service uptime.",
      ],
    },
    {
      title: "Intern DevOps",
      company: "Zone24x7",
      dates: "Dec 2024 — Jun 2025",
      summary:
        "Worked on delivery automation for microservice applications running on cloud and on-premises infrastructure.",
      highlights: [
        "Created Jenkins CI/CD pipelines and followed Git-based version control practices.",
        "Integrated code security analysis tools into the development workflow.",
        "Wrote automation scripts and explored tools for research and development.",
      ],
    },
  ],
  projects: [
    {
      name: "Quick Wicket",
      type: "Platform operations",
      description:
        "Managed new and existing deployments for multiple customer environments on a sports gaming platform.",
      technologies: [
        "DigitalOcean",
        "Java",
        "React",
        "AngularJS",
        "PostgreSQL",
        "RabbitMQ",
        "Mailgun",
      ],
    },
    {
      name: "Image CRUD application",
      type: "Personal project",
      description:
        "A hands-on image management application used to keep cloud-native and container orchestration skills current.",
      technologies: [
        "AWS S3",
        "MongoDB",
        "Docker",
        "Kubernetes",
        "Helm",
        "ArgoCD",
        "Node.js",
        "React",
      ],
    },
    {
      name: "LBCAP delivery pipelines",
      type: "CI/CD",
      description:
        "Built and maintained delivery pipelines for a fleet management application using a multi-stage build and release toolchain.",
      technologies: [
        "GitLab",
        "Jenkins",
        "Docker Swarm",
        "AWS ECR",
        "AWS EC2",
        "SonarQube",
        "Dependency-Track",
      ],
    },
    {
      name: "Smart agriculture system",
      type: "IoT · Master's group project",
      description:
        "Contributed the IoT hardware, MQTT communication, web application backend, and database integration.",
      technologies: [
        "ESP32",
        "MQTT",
        "Mosquitto",
        "Node.js",
        "MySQL",
        "AWS",
      ],
    },
  ],
  skillGroups: [
    {
      name: "Cloud & infrastructure",
      skills: ["AWS", "DigitalOcean", "Terraform"],
    },
    {
      name: "Containers & orchestration",
      skills: ["Docker", "Kubernetes", "Helm", "ArgoCD", "Docker Swarm"],
    },
    {
      name: "CI/CD & version control",
      skills: ["GitHub Actions", "Jenkins", "GitLab", "Git", "Bitbucket"],
    },
    {
      name: "Observability & security",
      skills: [
        "Grafana",
        "Prometheus",
        "Loki",
        "Promtail",
        "Postman",
        "SonarQube",
      ],
    },
    {
      name: "Development & data",
      skills: [
        "Bash",
        "Node.js",
        "Nginx",
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "RabbitMQ",
      ],
    },
    {
      name: "Also familiar with",
      skills: [
        "Flyway",
        "Mailgun",
        "MySQL",
        "AI-assisted development (Codex, Copilot, Claude)",
      ],
    },
  ],
  education: [
    {
      degree: "M.Sc. in Information Technology",
      institution: "Sri Lanka Institute of Information Technology",
    },
    {
      degree: "B.Sc. in Computer Security",
      institution: "University of Plymouth, United Kingdom",
    },
  ],
  socialLinks: [
    {
      label: "GitHub",
      href: "https://github.com/RanulDeepanayake",
    },
    {
      label: "Medium",
      href: "https://medium.com/@ranuldeepanayake",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@RanulD",
    },
  ],
};
