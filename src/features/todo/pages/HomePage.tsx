import { motion } from "framer-motion";

import { fadeIn } from "@/lib/animations";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <motion.section
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="space-y-4 flex flex-col items-center"
    >
      <h1 className="text-4xl font-bold">
        Motion Todo 🚀
      </h1>

      <p className="text-muted-foreground">
        Build beautiful animated Todo experiences.
      </p>


      <div className="flex px-4 py-4">
        <Button className="" asChild >
          <a href={"/todos"}>My Todos</a>
        </Button>
      </div>
    </motion.section>
  );
}