import React from 'react'
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-8 text-center text-gray-500 text-sm relative z-10 border-t border-gray-800/50">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()} Satyam. All rights reserved.
        </motion.p>
      </footer>
  )
}

export default Footer
