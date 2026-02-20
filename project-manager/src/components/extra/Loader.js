import { motion } from "framer-motion";

export default function Loader(){
  return(
    <motion.div
      animate={{rotate:360}}
      transition={{repeat:Infinity,duration:1,ease:"linear"}}
      style={{width:40,height:40,border:"5px solid gray",borderTop:"5px solid black",borderRadius:"50%"}}
    />
  );
}
