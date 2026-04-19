"use client"

import Link from "next/link"
import { BsTwitterX, BsGithub, BsLinkedin, BsBluesky } from "react-icons/bs"

const Footer = () => {
  const year = new Date().getFullYear()

  const socialLinks = [
    {
      name: "X (Formally Twitter)",
      href: "https://x.com/mahlogic_africa",
      icon: BsTwitterX,
    },
    {
      name: "GitHub",
      href: "https://github.com/mahlogic",
      icon: BsGithub,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/mahlogic-africa",
      icon: BsLinkedin,
    },
    {
      name: "Bluesky",
      href: "https://bsky.app/profile/mahlogic.africa",
      icon: BsBluesky,
    },
  ]

  // const footerLinks = [
  //   { name: "Pricing", href: "#pricing" },
  //   { name: "Testimonials", href: "#testimonials" },
  //   { name: "Get Started", href: "#" },
  // ]

  return (
    <footer className="flex w-full flex-col items-center justify-around gap-3 py-4 text-sm md:flex-row">
      <p>
        Copyright © {year}{" "}
        <a
          href="https://www.mahlogic.africa/"
          className="text-yellow-300 hover:text-primary hover:underline"
        >
          MahLogic Africa
        </a>
        . All rights reservered.
      </p>
      <div className="flex items-center gap-4">
        {socialLinks.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            target="_blank"
            className="transition-colors"
          >
            <item.icon className="h-4 w-4" />
          </Link>
        ))}
      </div>
    </footer>
  )
}

export default Footer
