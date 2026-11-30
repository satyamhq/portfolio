"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { animate } from "animejs";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/retroui/Button";
import { Input } from "@/components/retroui/Input";
import {
  Briefcase,
  CheckCircle2,
  Info,
  Mail,
  MessageSquare,
  User,
  XCircle,
} from "@/components/retroui/icons";
import { Textarea } from "@/components/retroui/Textarea";
import { emailAddress } from "@/lib/site-config";
import { useContactFormStore } from "@/store/contact-form-store";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.email("Enter a valid email address."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

function buildMailtoHref(values: ContactFormValues): string {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `Hi Satyam,\n\n${values.message.trim()}\n\n---\nFrom: ${values.name.trim()}\nEmail: ${values.email.trim()}`,
  );
  return `mailto:${emailAddress}?subject=${subject}&body=${body}`;
}

export function ContactForm() {
  const popup = useContactFormStore((state) => state.popup);
  const openPopup = useContactFormStore((state) => state.openPopup);
  const closePopup = useContactFormStore((state) => state.closePopup);
  const popupPanelRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  useEffect(() => {
    if (!popup.open || !popupPanelRef.current) {
      return;
    }

    animate(popupPanelRef.current, {
      opacity: [0, 1],
      scale: [0.92, 1],
      translateY: [14, 0],
      duration: 260,
      ease: "outQuad",
    });
  }, [popup.open]);

  useEffect(() => {
    if (!popup.open) {
      return;
    }

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", onEscape);
    return () => {
      window.removeEventListener("keydown", onEscape);
    };
  }, [popup.open, closePopup]);

  const onSubmit = (values: ContactFormValues) => {
    const mailtoUrl = buildMailtoHref(values);

    openPopup({
      status: "success",
      title: "Redirecting to Email",
      description: `Opening your email client to send this message directly to ${emailAddress}.`,
      mailtoUrl,
    });

    window.location.href = mailtoUrl;

    reset({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label htmlFor="contact-name" className="space-y-2">
            <span className="flex items-center gap-2 text-sm font-black uppercase">
              <User className="h-4 w-4" /> Name
            </span>
            <Input
              id="contact-name"
              placeholder="Your name"
              {...register("name")}
              className="border-4 border-black bg-card py-3 shadow-retro"
            />
            {errors.name ? (
              <p className="text-sm font-bold text-destructive">
                {errors.name.message}
              </p>
            ) : null}
          </label>

          <label htmlFor="contact-email" className="space-y-2">
            <span className="flex items-center gap-2 text-sm font-black uppercase">
              <Mail className="h-4 w-4" /> Your Email
            </span>
            <Input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className="border-4 border-black bg-card py-3 shadow-retro"
            />
            {errors.email ? (
              <p className="text-sm font-bold text-destructive">
                {errors.email.message}
              </p>
            ) : null}
          </label>
        </div>

        <label htmlFor="contact-subject" className="block space-y-2">
          <span className="flex items-center gap-2 text-sm font-black uppercase">
            <Briefcase className="h-4 w-4" /> Subject
          </span>
          <Input
            id="contact-subject"
            placeholder="Collaboration, Hackerzone, Rise, or general inquiry"
            {...register("subject")}
            className="border-4 border-black bg-card py-3 shadow-retro"
          />
          {errors.subject ? (
            <p className="text-sm font-bold text-destructive">
              {errors.subject.message}
            </p>
          ) : null}
        </label>

        <label htmlFor="contact-message" className="block space-y-2">
          <span className="flex items-center gap-2 text-sm font-black uppercase">
            <MessageSquare className="h-4 w-4" /> Message
          </span>
          <Textarea
            id="contact-message"
            {...register("message")}
            rows={6}
            placeholder="Write your message here. Submitting will redirect directly to satyam31sk@gmail.com."
            className="border-4 border-black bg-card py-3 shadow-retro"
          />
          {errors.message ? (
            <p className="text-sm font-bold text-destructive">
              {errors.message.message}
            </p>
          ) : null}
        </label>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <motion.div
            whileHover={{ x: 4, y: 4, boxShadow: "0px 0px 0px rgba(0,0,0,1)" }}
          >
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full border-4 border-black shadow-retro-sm sm:w-auto uppercase"
            >
              Send via Email ({emailAddress})
            </Button>
          </motion.div>
        </div>
      </form>

      {popup.open ? (
        <div
          className="fixed inset-0 z-120 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-live="polite"
        >
          <div
            ref={popupPanelRef}
            className="w-full max-w-md border-4 border-black bg-card p-4 shadow-retro-lg sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2">
                {popup.status === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5" />
                ) : popup.status === "error" ? (
                  <XCircle className="mt-0.5 h-5 w-5" />
                ) : (
                  <Info className="mt-0.5 h-5 w-5" />
                )}
                <div>
                  <p className="font-display text-2xl uppercase">
                    {popup.title}
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed sm:text-base">
                    {popup.description}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closePopup}
                className="retro-social-icon"
                aria-label="Close popup"
              >
                <XCircle className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap justify-end gap-2">
              {popup.mailtoUrl ? (
                <Button
                  asChild
                  className="border-4 border-black uppercase shadow-retro-sm"
                >
                  <a href={popup.mailtoUrl}>Open Email App</a>
                </Button>
              ) : null}
              <Button
                type="button"
                variant="secondary"
                onClick={closePopup}
                className="border-4 border-black uppercase shadow-retro-sm"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
