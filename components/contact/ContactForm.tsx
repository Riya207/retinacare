"use client";

import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  surgeryDate: string;
  message: string;
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting },
  } = useForm<ContactFormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      surgeryDate: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to submit form");
      }

      toast.success("Thank you! We'll contact you shortly.", {
        description: "Our team typically responds within 2-4 hours.",
      });

      reset();
    } catch (error) {
      toast.error("Something went wrong", {
        description:
          error instanceof Error ? error.message : "Please try again later.",
      });
    }
  };

  return (
    <div className="bg-card rounded-2xl h-fit p-8 border border-border shadow-card">
      <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
        Get in Touch
      </h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              {...register("name", { required: true })}
              placeholder="Your name"
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              {...register("phone", { required: true })}
              placeholder="Your phone number"
              className="mt-2"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            {...register("email", { required: true })}
            placeholder="your@email.com"
            className="mt-2"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="service">Service Needed</Label>
            <Controller
              name="service"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-week">
                      1 Week Recovery Bundle
                    </SelectItem>
                    <SelectItem value="10-days">
                      10 Days Recovery Bundle
                    </SelectItem>
                    <SelectItem value="2-weeks">
                      2 Weeks Recovery Bundle
                    </SelectItem>
                    <SelectItem value="custom">Custom Duration</SelectItem>
                    <SelectItem value="general">General Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div>
            <Label htmlFor="surgeryDate">Expected Surgery Date</Label>
            <Input
              id="surgeryDate"
              type="date"
              {...register("surgeryDate")}
              className="mt-2"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            {...register("message")}
            placeholder="Tell us about your recovery needs, any questions you have, or special requirements..."
            className="mt-2 min-h-[120px]"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
}
