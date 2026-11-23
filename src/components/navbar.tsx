"use client"

import * as React from "react"
import Link from "next/link"
{/*import {
  CircleAlertIcon,
  CircleCheckIcon,
  CircleDashedIcon,
} from "lucide-react"*/}

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"


const components: { title: string; href: string; description: string }[] = [
  {
    title: "All Courses ",
    href: "/Our-Courses/All-Courses",
    description:
      "Details of All 6 courses Offered by the academy. ",
  },
  {
    title: "Guitar ",
    href: "/Our-Courses/All-Courses/Guitar",
    description:
      "Beginner to Advance Classes  Details.",
  },
  {
    title: "Flute",
    href: "/Our-Courses/All-Courses/Flute",
    description:
      "Beginner to Advance Classes Details.",
  },
  {
    title: "Violin",
    href: "/Our-Courses/All-Courses/Violin",
    description: "Beginner to Advance Classes  Details.",
  },
  {
    title: "Keyboard",
    href: "/Our-Courses/All-Courses/Keyboard",
    description:
      "Beginner to Advance Classes  Details.",
  },
  {
    title: "Piano",
    href: "/Our-Courses/All-Courses/Piano",
    description:
      "Beginner to Advance Classes  Details.",
  },
]

export function Navbar() {
  return (
   <div className="pointer-events-none sticky top-0 z-45 flex w-full justify-center pt-6">
      <div className=" pointer-events-auto rounded-xl bg-black px-2 py-2 shadow-[0_2px_2px_rgba(255,255,255,0.25)] sm:px-6 sm:py-3">
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="text-white text-md hover:bg-zinc-800! focus:bg-zinc-800! data-open :bg-zinc-800!">Home</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-[calc(100vw-3rem)] max-w-sm ">
              <ListItem href="/" title="Featured Courses ">
                About Our Academy.
              </ListItem>
              <ListItem href="/" title="Reviews">
               Reviews Of Students.
              </ListItem>
              <ListItem href="/admin/login" title="Academy Admin">
               Only for Academy members.
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem >
          <NavigationMenuTrigger className="text-white text-md hover:bg-zinc-800! focus:bg-zinc-800! data-open :bg-zinc-800!">Our Courses </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[calc(100vw-3rem)] max-w-sm gap-2 md:w-125 md:max-w-none md:grid-cols-2 lg:w-150">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger className="text-white text-md  hover:bg-zinc-800! focus:bg-zinc-800! data-open :bg-zinc-800!">Contact</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-50">
              <li>
                <NavigationMenuLink 
                render={<Link href="/contact" className="flex-row items-center gap-2">Phone</Link>} />
                <NavigationMenuLink 
                render={<Link href="/contact" className="flex-row items-center gap-2">Email</Link>} />
                <NavigationMenuLink 
                render={<Link href="/contact" className="flex-row items-center gap-2">Instagram</Link>} />
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
    </div>
    </div>
  )
}


function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink render={<Link href={href}><div className="flex flex-col gap-1 text-sm">
          <div className="leading-none font-medium">{title}</div>
          <div className="line-clamp-2 text-muted-foreground">{children}</div>
        </div></Link>} />
    </li>
  )
}
