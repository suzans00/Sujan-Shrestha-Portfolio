import { AppWindow, Blocks, Braces, Database, Globe2, MessageSquareCode, Network, ScanFace, Table2, type LucideIcon } from 'lucide-react';
import {
  siBootstrap, siC, siCplusplus, siCss, siDocker, siFacebook, siGit, siGithub, siHtml5, siInstagram, siJavascript, siMediapipe, siMysql, siNodedotjs,
  siOpencv, siOpenjdk, siPython, siReact, siXampp, siYolo,
} from 'simple-icons';

const general: Record<string, LucideIcon> = {
  database: Database, face: ScanFace, editor: AppWindow, table: Table2, blocks: Blocks, network: Network, globe: Globe2, prompt: MessageSquareCode,
};
const brands: Record<string, { path: string }> = {
  python: siPython, javascript: siJavascript, c: siC, cplusplus: siCplusplus, java: siOpenjdk, html5: siHtml5, css: siCss, bootstrap: siBootstrap,
  react: siReact, node: siNodedotjs, mysql: siMysql, opencv: siOpencv, mediapipe: siMediapipe, yolo: siYolo, git: siGit, github: siGithub,
  docker: siDocker, xampp: siXampp, facebook: siFacebook, instagram: siInstagram,
};

export default function Icon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  const brand = brands[name];
  if (brand) return <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true"><path d={brand.path} /></svg>;
  const Lucide = general[name] ?? Braces;
  return <Lucide size={size} strokeWidth={1.5} className={className} aria-hidden="true" />;
}
