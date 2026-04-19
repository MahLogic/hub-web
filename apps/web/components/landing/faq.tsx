"use client"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@workspace/ui/components/accordion"
import { motion } from "framer-motion"

export default function Faq() {
  const accordionItems = [
    {
      title: "What is Mahlogic Hub?",
      content: (
        <div className="text-muted-foreground">
          Mahlogic Hub is an open source platform for hosting and collaborating
          on code, designed as a modern alternative to centralized code hosting
          services.
        </div>
      ),
    },
    {
      title: "Is Mahlogic Hub ready to use?",
      content: (
        <div className="text-muted-foreground">
          Not yet. The project is currently in active development. Core features
          are being built, and early progress is shared publicly.
        </div>
      ),
    },
    {
      title: "How is this different from GitHub or GitLab?",
      content: (
        <div className="text-muted-foreground">
          <p className="mb-3 text-sm">Mahlogic Hub focuses on:</p>
          <ul className="m-0 list-none p-0 font-mono text-[13px]">
            {[
              {
                type: "feat",
                color: "#178600",
                hash: "a3f1c2e",
                msg: "full control over infrastructure",
              },
              {
                type: "perf",
                color: "#0075ca",
                hash: "b9d4e71",
                msg: "lightweight, performance-first design",
              },
              {
                type: "chore",
                color: "#6e7781",
                hash: "c2a8f3d",
                msg: "transparency and open development",
              },
            ].map((commit, i) => (
              <li key={commit.hash} className="flex items-stretch gap-0">
                <div className="flex w-8 shrink-0 flex-col items-center">
                  <div
                    className="w-px bg-primary"
                    style={{ height: i === 0 ? "12px" : "4px" }}
                  />
                  <div
                    className="z-10 h-2.75 w-2.75 shrink-0 rounded-full border-2 bg-background"
                    style={{ borderColor: commit.color }}
                  />
                  <div className="min-h-3 w-px flex-1 bg-primary" />
                </div>
                <div className="my-1 flex flex-1 items-center gap-2 rounded-md border border-none px-3">
                  <span className="font-medium" style={{ color: commit.color }}>
                    {commit.type}:
                  </span>
                  <span className="text-foreground">{commit.msg}</span>
                  <span className="text-2.75 ml-auto text-muted-foreground">
                    {commit.hash}
                  </span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            It aims to reduce complexity while keeping essential collaboration
            features.
          </p>
        </div>
      ),
    },
    {
      title: "When will it be ready for production use?",
      content: (
        <div className="text-muted-foreground">
          There is no fixed release date yet. The project is being built
          iteratively, and stability milestones will be announced as progress
          continues.
        </div>
      ),
    },
  ]

  return (
    <motion.section
      initial={{ y: 20, opacity: 0 }}
      whileInView={{
        y: 0,
        opacity: 1,
      }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.5, type: "spring", bounce: 0 }}
      className="relative mx-auto flex w-full max-w-(--breakpoint-xl) flex-col items-center justify-center gap-5 px-4 py-28 md:px-8"
    >
      <div className="flex flex-col items-center justify-center gap-3">
        <h4 className="bg-linear-to-b from-primary to-foreground bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
          FAQ
        </h4>
        <p className="max-w-xl text-center text-muted-foreground">
          Here are some of our frequently asked questions.
        </p>
      </div>
      <div className="flex w-full max-w-lg">
        <Accordion type="multiple" className="w-full">
          {accordionItems.map((item, index) => (
            <AccordionItem
              key={item.title}
              value={`item-${index}`}
              className="border-primary text-foreground"
            >
              <AccordionTrigger className="text-left">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="h-fit">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </motion.section>
  )
}
