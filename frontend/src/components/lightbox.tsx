"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { AnimatePresence, motion, MotionConfig } from "framer-motion"
import { X } from "lucide-react"

import { Button } from "@/components/ui/button"

type Picture = { src: string; alt: string }

export default function Lightbox({ picture, onClose }: { picture: Picture | null; onClose: () => void }) {
    const close_button = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        if (!picture) return
        // The thumbnail that opened this gets focus back on close
        const opener = document.activeElement
        close_button.current?.focus()

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
            // The close button is the only control, keep focus on it
            if (e.key === "Tab") e.preventDefault()
        }
        window.addEventListener("keydown", handleKey)
        return () => {
            window.removeEventListener("keydown", handleKey)
            if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
        }
    }, [picture, onClose])

    return (
        <MotionConfig reducedMotion="user">
            <AnimatePresence>
                {picture && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={picture.alt}
                        className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-black/85 p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 260, damping: 24 }}
                            className="cursor-default"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={picture.src}
                                alt={picture.alt}
                                width={1200}
                                height={1200}
                                className="h-auto max-h-[88dvh] w-auto max-w-full rounded-xl object-contain ring-1 ring-foreground/10"
                            />
                        </motion.div>
                        <Button
                            ref={close_button}
                            variant="secondary"
                            size="icon-lg"
                            aria-label="Close picture"
                            className="absolute top-4 right-4 cursor-pointer"
                            onClick={onClose}
                        >
                            <X aria-hidden />
                        </Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </MotionConfig>
    )
}
