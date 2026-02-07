import { motion } from "framer-motion";
import { pageVariants } from "../animations/pageAnimation";

const Home = () => {
  return (
    <motion.div
      className="page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <h1>Portfolio Templates</h1>
      <p>I'm Ashish Sinha current pursuing B.tech 4th year in CSIT from ITER College </p>
    </motion.div>
  );
};

export default Home;
