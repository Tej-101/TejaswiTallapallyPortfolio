import { AnimatePresence, LayoutGroup, MotionConfig } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { startSmoothScroll, stopSmoothScroll } from "./lib/scroll";
import { ScrollProgress } from "./components/ScrollProgress";
import { Cursor } from "./components/Cursor";
import { GridLines } from "./components/GridLines";
import { Contact } from "./components/Contact";
import { Corners } from "./components/Corners";
import { Games } from "./components/Games";
import { Notebook } from "./components/Notebook";
import { Numbers } from "./components/Numbers";
import { Welcome } from "./components/Welcome";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { ProjectPanel } from "./components/ProjectPanel";
import { projects } from "./data/content";
import { Process } from "./components/Process";
import { Skills } from "./components/Skills";
import { StoryPanel } from "./components/StoryPanel";
import { WorkReel } from "./components/WorkReel";

type Open = { id: string; shared: boolean } | null;

export default function App() {
  const [open, setOpen] = useState<Open>(null);
  const desk = useRef<HTMLDivElement>(null);
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);
  const [projectId, setProjectId] = useState<string | null>(null);
  const closeProject = useCallback(() => setProjectId(null), []);
  const openProject = projects.find((p) => p.id === projectId);

  const openFromHero = useCallback((id: string) => setOpen({ id, shared: true }), []);
  const close = useCallback(() => setOpen(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grain">
        <a href="#process" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">
          Skip to content
        </a>
        <Welcome />
        <ScrollProgress />
        <Cursor />
        <GridLines />
        <Nav hidden={open !== null || projectId !== null} />

        <LayoutGroup>
          <div ref={desk} className="relative overflow-x-clip">
          <main>
            <Hero openId={open?.shared ? open.id : null} onOpen={openFromHero} />
            <Numbers />
            <Process />
            <Skills />
            <WorkReel onOpen={setProjectId} />
            <Games />
            <Notebook />
            <Corners />
          </main>
          <Contact />
          </div>

          <AnimatePresence>
            {open && <StoryPanel key="panel" id={open.id} shared={open.shared} onClose={close} />}
          </AnimatePresence>
          <AnimatePresence>{openProject && <ProjectPanel key={openProject.id} project={openProject} onClose={closeProject} onOpen={setProjectId} />}</AnimatePresence>
        </LayoutGroup>
      </div>
    </MotionConfig>
  );
}
