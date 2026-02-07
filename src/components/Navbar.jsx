import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const linkHover = {
  hover: {
    scale: 1.1,
    color: "#00e5ff",
  },
};

const Navbar = () => {
  return (
    <nav className="navbar">
      <motion.h2 whileHover={{ scale: 1.1 }}>Ashish</motion.h2>
      <div>
        {["/", "/about", "/projects", "/contact"].map((path, i) => (
          <motion.span
            key={i}
            variants={linkHover}
            whileHover="hover"
            style={{ marginLeft: "20px" }}
          >
            <Link to={path}>
              {path === "/" ? "Home" : path.substring(1)}
            </Link>
          </motion.span>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
