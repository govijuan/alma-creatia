"use client";

import PageVideoHeader from "@/components/molecules/PageVideoHeader";
import StickySection from "@/components/molecules/StickySection";
import Footer from "@/components/organisms/Footer";
import ServiciosTecne from "@/components/molecules/ServiciosTecne";

const Tecne = () => {
  const TecneStickySections = [
    {
      id: "tecnologia",
      title: "Donde la tecnología y la creatividad se encuentran.",
      content: (
        <></>
      ),
      buttonText: "",
      buttonLink: "",
    },
    {
      id: "soluciones",
      title: "Soluciones Tecnológicas de Vanguardia para tu Negocio",
      content: (
        <>
          <p className="mb-4 text-xl">
            En <b>Tecne</b>, transformamos desafíos complejos en soluciones digitales elegantes y funcionales. Nuestro equipo combina experiencia técnica con visión creativa para desarrollar productos que no solo funcionan, sino que fascinan.
          </p>
          <p className="text-xl">
            No solo construimos software; <b>diseñamos el futuro digital de tu empresa</b>. Desde la arquitectura inicial hasta el despliegue y mantenimiento, te acompañamos en cada paso del camino tecnológico.
          </p>
        </>
      ),
      buttonText: "",
      buttonLink: "",
    },
    {
      id: "metodologia",
      title: "Nuestra Metodología: Precisión y Excelencia",
      content: (
        <>
          <p className="mb-4 text-xl">
            Cada proyecto es único y merece un enfoque meticuloso. En <b>Tecne</b> hemos refinado nuestra metodología a través de años de experiencia:
          </p>
          <ol className="text-xl">
            <li><b>Análisis y Estrategia</b>: Comprendemos tu visión y objetivos de negocio para diseñar la solución perfecta.</li>
            <li><b>Arquitectura & Diseño</b>: Creamos la base técnica y visual, asegurando escalabilidad y mantenibilidad.</li>
            <li><b>Desarrollo & Integración</b>: Construimos con las mejores tecnologías, integrando sistemas y APIs de forma fluida.</li>
            <li><b>Optimización & Escalabilidad</b>: Afinamos cada detalle de rendimiento y preparamos tu solución para crecer contigo.</li>
          </ol>
        </>
      ),
      buttonText: "",
      buttonLink: "",
    },
  ];

  return (
    <div className="relative w-screen">
      <PageVideoHeader
        videoSrc="/backgrounds/Writer-Complete-1080p.mp4"
        pageTitle="TECNE"
        targetId="futuro"
      />
      <div className="mt-[100vh] h-[500vh] flex flex-col items-center">
        {TecneStickySections.map((section, index) => (
          <StickySection
            key={section.id}
            id={section.id}
            title={section.title}
            content={section.content}
            buttonText={section.buttonText}
            buttonLink={section.buttonLink}
            index={index}
          />
        ))}
      </div>
      <ServiciosTecne />
      <Footer />
    </div>
  );
};

export default Tecne;