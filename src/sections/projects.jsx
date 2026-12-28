import { featuredProjects } from "../constants";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { Icon } from "@iconify/react";

const Projects = () => {
  const text = "Ideas shaped into impactful digital experiences.";

  return (
    <section id="projects" className="flex flex-col min-h-screen">
      <AnimatedHeaderSection
        subTitle={"Ideas into Reality"}
        title={"Projects"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />

      <div className="flex flex-col">
        {featuredProjects.map((project) => (
          <div key={project.id} className="py-10 lg:py-14 border-b border-black">
            <div className="flex justify-between px-10">
              <h2 className="text-3xl lg:text-5xl text-black font-medium">
                {project.name}
              </h2>
              <span className="text-sm text-black">
                0{project.id}
              </span>
            </div>

            <p className="px-10 mt-5 text-xl lg:text-2xl text-black/100 leading-relaxed max-w-10xl">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-4 px-10 mt-4">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-sm lg:text-base uppercase text-black/70"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-6 px-10 mt-5">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-base lg:text-lg text-black hover:opacity-60"
              >
                Live Demo <Icon icon="lucide:external-link" />
              </a>

              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-base lg:text-lg text-black hover:opacity-60"
              >
                GitHub <Icon icon="mdi:github" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;