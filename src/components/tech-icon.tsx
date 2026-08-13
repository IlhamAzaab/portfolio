"use client";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSupabase,
  SiSocketdotio,
  SiTailwindcss,
  SiDocker,
  SiVercel,
  SiGithub,
  SiExpo,
  SiPytorch,
  SiScikitlearn,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";
import type { IconType } from "react-icons";

const MAP: Record<string, IconType> = {
  react: SiReact,
  reactnative: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  python: SiPython,
  java: FaJava,
  nodejs: SiNodedotjs,
  express: SiExpress,
  fastapi: SiFastapi,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  mongodb: SiMongodb,
  supabase: SiSupabase,
  socketio: SiSocketdotio,
  tailwind: SiTailwindcss,
  docker: SiDocker,
  aws: FaAws,
  vercel: SiVercel,
  github: SiGithub,
  expo: SiExpo,
  pytorch: SiPytorch,
  sklearn: SiScikitlearn,
  vscode: VscCode,
};

export default function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name] ?? SiReact;
  return <Icon className={className} />;
}
