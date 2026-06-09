"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  message: z.string().min(10),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm({
  className,
  defaultMessage,
}: {
  className?: string;
  defaultMessage?: string;
}) {
  const t = useTranslations("Common");
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      message: defaultMessage ?? "",
    },
  });

  async function onSubmit() {
    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
    reset({ fullName: "", email: "", phone: "", message: defaultMessage ?? "" });
    window.setTimeout(() => setStatus("idle"), 4000);
  }

  const inputClasses =
    "w-full rounded-xl border border-border-color bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:border-gold";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn("flex flex-col gap-4", className)} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input
            type="text"
            placeholder={t("fullName")}
            className={inputClasses}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p className="mt-1.5 text-xs text-red-500">{t("required")}</p>
          ) : null}
        </div>
        <div>
          <input
            type="email"
            placeholder={t("emailAddress")}
            className={inputClasses}
            dir="ltr"
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-1.5 text-xs text-red-500">{t("invalidEmail")}</p>
          ) : null}
        </div>
      </div>
      <div>
        <input
          type="tel"
          placeholder={t("phoneNumber")}
          className={inputClasses}
          dir="ltr"
          {...register("phone")}
        />
        {errors.phone ? <p className="mt-1.5 text-xs text-red-500">{t("required")}</p> : null}
      </div>
      <div>
        <textarea
          rows={5}
          placeholder={t("message")}
          className={cn(inputClasses, "resize-none")}
          {...register("message")}
        />
        {errors.message ? <p className="mt-1.5 text-xs text-red-500">{t("required")}</p> : null}
      </div>

      <Button type="submit" size="lg" disabled={status === "submitting"} className="self-start">
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {t("sending")}
          </>
        ) : status === "success" ? (
          <>
            <CheckCircle2 className="h-4 w-4" />
            {t("send")}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {t("send")}
          </>
        )}
      </Button>

      {status === "success" ? (
        <p className="rounded-xl bg-gold/10 px-4 py-3 text-sm text-gold-dark dark:text-gold">
          {t("successMessage")}
        </p>
      ) : null}
    </form>
  );
}
