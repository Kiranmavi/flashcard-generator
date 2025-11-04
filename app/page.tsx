import Image from "next/image";
import FlashcardApp from "./components/displayPage";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full bg-gradient-to-b from-blue-300  to-purple-200 font-sans">
      <FlashcardApp />
    </div>
  );
}
