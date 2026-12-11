import {
  SiDocker, SiKubernetes, SiJenkins, SiGit, SiGithub, SiTerraform, SiAnsible,
  SiLinux, SiPrometheus, SiGrafana, SiSplunk, SiClaude, SiGithubcopilot,
} from "react-icons/si";
import {
  Cloud, Globe, Layers, Bell, List, Zap, Activity, Shield, Network,
  Database, Scale, Expand, Terminal, GitBranch, Repeat, Rocket, Brain,
  Sparkles, Code2, Bug, Box, CheckCircle2,
} from "lucide-react";

const registry = {
  aws: Cloud,
  siDocker: SiDocker,
  siKubernetes: SiKubernetes,
  siJenkins: SiJenkins,
  siGit: SiGit,
  siGithub: SiGithub,
  siTerraform: SiTerraform,
  siAnsible: SiAnsible,
  siLinux: SiLinux,
  siPrometheus: SiPrometheus,
  siGrafana: SiGrafana,
  siSplunk: SiSplunk,
  siOpenai: Sparkles,
  siClaude: SiClaude,
  siGithubcopilot: SiGithubcopilot,
  cloud: Cloud,
  globe: Globe,
  layers: Layers,
  bell: Bell,
  list: List,
  zap: Zap,
  activity: Activity,
  shield: Shield,
  network: Network,
  database: Database,
  scale: Scale,
  expand: Expand,
  terminal: Terminal,
  gitbranch: GitBranch,
  repeat: Repeat,
  rocket: Rocket,
  brain: Brain,
  sparkles: Sparkles,
  code: Code2,
  bug: Bug,
  box: Box,
  check: CheckCircle2,
};

export default function TechIcon({ icon, fallback = Cloud, className = "", size }) {
  const Cmp = registry[icon] || fallback;
  return <Cmp className={className} size={size} />;
}
