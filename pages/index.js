import Image from "next/image";
import Navbar from "@/components/Navbar";
import Recent from "@/components/Recent";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-black"
    >
      <Navbar />
      {/* <Recent /> */}
    </div>
  );
}
