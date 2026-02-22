
import { motion } from "framer-motion"

export default function Hero(){
  return (
    <section style={{padding:"120px 20px", textAlign:"center"}}>
      <motion.h1
        initial={{opacity:0, y:40}}
        animate={{opacity:1, y:0}}
        transition={{duration:1}}
        style={{fontSize:"3rem"}}
      >
        Autonomous Enterprise Infrastructure
      </motion.h1>
      <p style={{opacity:0.7, marginTop:"20px"}}>
        Intelligence, elegantly automated.
      </p>
    </section>
  )
}
