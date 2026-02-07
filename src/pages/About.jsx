import { motion } from "framer-motion";
import { pageVariants } from "../animations/pageAnimation";

const About = () => {
  return (
    <motion.div
      className="page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <h2>About Me</h2>
      <p>
        I am a Computer Science student passionate about building modern,
        responsive React applications.Motivated Computer Science & IT Engineering student with hands-on experience in Java, web technologies, and data structures. Dedicated to building scalable, user-centric applications. Quick learner and team player looking for challenging opportunities to contribute to cutting-edge technology solutions.
      </p>
    </motion.div>
  );
};

export default About;
