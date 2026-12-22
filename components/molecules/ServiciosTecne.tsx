import GlassCard from "@/components/molecules/GlassCard";

const ServiciosTecne = () => {
  const soluciones = [
    {
      title: "Desarrollo Web Personalizado",
      content: (
        <>
          <p className="mb-4 text-xl">
            Sitios web únicos y aplicaciones empresariales construidas con las últimas tecnologías, optimizadas para rendimiento, accesibilidad y conversión.
          </p>
        </>
      ),
      buttonColor: "gold" as const,
      linkTxt: "Ver más",
      linkUrl: "#",
      iconLetter: "L" as const,
    },
    {
      title: "Arquitectura Cloud & DevOps",
      content: (
        <>
          <p className="mb-4 text-xl">
            Infraestructura escalable y segura en la nube. Implementamos pipelines de CI/CD, automatización y monitoreo para que tu negocio nunca se detenga.
          </p>
        </>
      ),
      buttonColor: "gold" as const,
      linkTxt: "Ver más",
      linkUrl: "#",
      iconLetter: "C" as const,
    },
    {
      title: "Inteligencia Artificial & Machine Learning",
      content: (
        <>
          <p className="mb-4 text-xl">
            Soluciones de IA a medida: desde chatbots inteligentes hasta modelos predictivos que transforman datos en decisiones estratégicas.
          </p>
        </>
      ),
      buttonColor: "gold" as const,
      linkTxt: "Ver más",
      linkUrl: "#",
      iconLetter: "G" as const,
    },
    {
      title: "Integración de Sistemas & APIs",
      content: (
        <>
          <p className="mb-4 text-xl">
            Conectamos todas tus herramientas y plataformas mediante APIs robustas y bien documentadas, eliminando silos de información.
          </p>
        </>
      ),
      buttonColor: "gold" as const,
      linkTxt: "Ver más",
      linkUrl: "#",
      iconLetter: "H" as const,
    },
    {
      title: "Ciberseguridad & Protección de Datos",
      content: (
        <>
          <p className="mb-4 text-xl">
            Auditorías, pentesting y desarrollo seguro. Protegimos tu infraestructura y los datos de tus clientes con las mejores prácticas del sector.
          </p>
        </>
      ),
      buttonColor: "gold" as const,
      linkTxt: "Ver más",
      linkUrl: "#",
      iconLetter: "A" as const,
    },
    {
      title: "Consultoría Tecnológica Estratégica",
      content: (
        <>
          <p className="mb-4 text-xl">
            ¿Buscas definir tu hoja de ruta digital? Te ayudamos a tomar decisiones tecnológicas informadas que impulsen tu crecimiento y ventaja competitiva.
          </p>
        </>
      ),
      buttonColor: "gold" as const,
      linkTxt: "Ver más",
      linkUrl: "#",
      iconLetter: "K" as const,
    },
  ] as const;

  return (
    <section className="relative w-full py-24 px-4 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-[var(--ivory)]">
          Soluciones Tecne
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {soluciones.map((solucion, index) => (
            <GlassCard
              key={index}
              iconLetter={solucion.iconLetter}
              buttonColor={solucion.buttonColor}
              title={solucion.title}
              content={solucion.content}
              linkTxt={solucion.linkTxt}
              linkUrl={solucion.linkUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiciosTecne;
