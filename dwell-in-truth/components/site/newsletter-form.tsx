"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function NewsletterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: NewsletterValues) {
    console.log("Newsletter signup:", values);
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-md border border-border bg-card p-4 shadow-soft"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-md bg-secondary">
          <Mail className="h-4 w-4 text-primary" />
        </div>

        <div>
          <h2 className="font-serif text-xl">Stay rooted in truth.</h2>
          <p className="text-sm text-muted-foreground">
            Receive articles, podcast updates, and ministry notes.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          type="email"
          placeholder="Your email address"
          aria-label="Email address"
          {...register("email")}
        />

        <Button type="submit">Subscribe</Button>
      </div>

      {errors.email ? (
        <p className="mt-2 text-sm text-red-700">{errors.email.message}</p>
      ) : null}

      {isSubmitSuccessful ? (
        <p className="mt-2 text-sm text-primary">
          Thank you. You’re subscribed.
        </p>
      ) : null}
    </form>
  );
}