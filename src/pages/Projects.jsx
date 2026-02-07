import { motion } from "framer-motion";
import { pageVariants } from "../animations/pageAnimation";
import TemplateCard from "../components/TemplateCard";

const Projects = () => {
  return (
    <motion.div
      className="page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <h2>My Project</h2>
      <div className="grid">
           <TemplateCard
          title="Weather Application"
          description="Real-time weather app built using Node.js and OpenWeatherMap API."
          github="https://github.com/56-ash/Weather-App"
          demo="https://weather-app-qtoa.onrender.com/"
        />
      </div>
    </motion.div>
  );
};

export default Projects;

