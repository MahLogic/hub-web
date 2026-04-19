"use client"

import { Button } from "@workspace/ui/components/button"
import { motion } from "framer-motion"
import Link from "next/link"

export default function Hero() {
  return (
    <div className="relative items-center justify-center">
      <section className="mx-auto flex max-w-(--breakpoint-xl) flex-col items-center justify-center gap-12 px-4 py-28 md:px-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{ duration: 0.6, type: "spring", bounce: 0 }}
          className="mx-auto flex max-w-4xl flex-col items-center justify-center space-y-5 text-center"
        >
          <span className="h-full w-fit rounded-full border border-border bg-card px-2 py-1 text-sm">
            New template!
          </span>
          <h1 className="mx-auto bg-linear-to-b from-primary to-foreground bg-clip-text text-4xl font-medium tracking-tighter text-pretty text-transparent md:text-6xl">
            Own Your Code. Not Just Your Commits.
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-balance text-muted-foreground">
            A modern, open source code hosting platform—currently in
            development. Built for control, performance, and transparency.
          </p>
          <div className="flex gap-4 sm:flex-row sm:gap-x-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="items-center justify-center space-y-3 gap-x-3 sm:flex sm:space-y-0"
            >
              <Button className="shadow-lg" asChild>
                <Link href="https://github.com/mahlogic/hub" target="_blank">
                  View on GitHub
                </Link>
              </Button>
            </motion.div>
            {/*<motion.div
              whileHover={{ scale: 1.05 }}
              className="items-center justify-center space-y-3 gap-x-3 sm:flex sm:space-y-0"
            >
              <Button className="shadow-lg">See more</Button>
            </motion.div>*/}
          </div>
        </motion.div>
      </section>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5, type: "spring", bounce: 0 }}
        className="pointer-events-none absolute -top-32 flex h-full w-full items-center justify-end"
      >
        <div className="flex w-3/4 items-center justify-center">
          <div className="bg-light h-150 w-12 rounded-3xl blur-[70px] will-change-transform max-sm:rotate-15 sm:rotate-35"></div>
        </div>
      </motion.div>
    </div>
  )
}
