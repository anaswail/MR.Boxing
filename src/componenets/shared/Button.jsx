import { motion } from "framer-motion";

const Button = ({
  children,
  className = "",
  link,
}) => {
  return (
    <motion.button
      whileHover={{
        rotateX: -10,
        rotateY: 10,
        scale: 1.05,
        z: 100,
      }}
      whileTap={{
        rotateX: 0,
        rotateY: 0,
        scale: 0.95,
        z: 0,
      }}
      transition={{
        duration: 0.2,
        ease: "easeInOut",
      }}
      className={`${className} perspective-normal  px-7 py-2 rounded-md text-sm text-white cursor-pointer after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-linear-to-r after:from-transparent after:via-red-600 after:to-transparent relative after:duration-200`}
    >
      {children}
    </motion.button>
  );
};

export default Button;
