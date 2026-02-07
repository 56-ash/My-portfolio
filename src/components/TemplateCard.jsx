import { motion } from "framer-motion";

const cardHover = {
  hover: {
    y: -10,
    scale: 1.05,
    boxShadow: "0px 20px 40px rgba(0,0,0,0.2)",
    transition: { type: "spring", stiffness: 300 },
  },
};

const TemplateCard = ({ title,description,github,demo  }) => {
  return (
    <motion.div
      className="card"
      variants={cardHover}
      whileHover={{ y: -10, scale: 1.05 }}
    >
      <h3>{title}</h3>
      
         <p>{description}</p>

      <div style={{ display: "flex", gap: "10px" }}>
        {demo && (
          <a href={demo} target="_blank" rel="noreferrer">
            <button>Live Demo</button>
          </a>
        )}

        {github && (
          <a href={github} target="_blank" rel="noreferrer">
            <button>GitHub</button>
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default TemplateCard;
