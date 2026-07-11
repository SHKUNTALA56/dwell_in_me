"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Please choose a subject."),
  message: z.string().min(10, "Please write a longer message."),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  function onSubmit(values: ContactValues) {
    console.log("Contact form:", values);
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-md border border-border bg-card p-6 shadow-soft"
    >
      <div className="grid gap-4">
        <div>
          <Input placeholder="Name" {...register("name")} />
          {errors.name ? (
            <p className="mt-2 text-sm text-red-700">{errors.name.message}</p>
          ) : null}
        </div>

        <div>
          <Input
            type="email"
            placeholder="Email"
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-2 text-sm text-red-700">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <Input placeholder="Subject" {...register("subject")} />
          {errors.subject ? (
            <p className="mt-2 text-sm text-red-700">
              {errors.subject.message}
            </p>
          ) : null}
        </div>

        <div>
          <Textarea placeholder="Your message" {...register("message")} />
          {errors.message ? (
            <p className="mt-2 text-sm text-red-700">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <Button type="submit">
          Send Message
          <Send className="h-4 w-4" />
        </Button>

        {isSubmitSuccessful ? (
          <p className="text-sm text-primary">
            Thank you. Your message has been received.
          </p>
        ) : null}
      </div>
    </form>
  );
}