import InfiniteMenu from "@/components/InfiniteMenu";
import MenuPageHeader from "@/components/MenuPageHeader";

const items = [
  {
    image: "/backgrounds/principal-800x800.jpg",
    link: "/principal",
    title: "Principal",
    description: "This is pretty cool, right?",
  },
  {
    image: "https://picsum.photos/400/400?grayscale",
    link: "/servicios",
    title: "Servicios",
    description: "This is pretty cool, right?",
  },
  {
    image: "/backgrounds/tecne-800x800.jpg",
    link: "/tecne",
    title: "Tecne",
    description: "This is pretty cool, right?",
  },
  {
    image: "/backgrounds/innovatio-800x800.jpg",
    link: "/innovacion",
    title: "Innovatio",
    description: "This is pretty cool, right?",
  },
  {
    image: "/backgrounds/idea-800x800.jpg",
    link: "/idea",
    title: "Idea",
    description: "This is pretty cool, right?",
  },
];

export default function Home() {
  return (
    <div style={{ height: "100vh", position: "relative" }} className="text-white">

      <InfiniteMenu items={items} scale={1.7} />
    </div>
  );
}
