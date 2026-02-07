"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Calendar, ArrowRight } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MotionDiv, MotionList, MotionItem } from "@/components/ui/motion";
import { contactSchema, ContactFormData } from "@/lib/validations/contact.schema";
import { useContactMutation } from "@/src/application/query/useContactQuery";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: personalInfo.location,
    href: null,
  },
  {
    icon: Calendar,
    label: "Availability",
    value: personalInfo.availability,
    href: null,
  },
];

export function Contact() {
  const { mutate, isPending } = useContactMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutate(data, {
      onSuccess: () => {
        reset();
      },
    });
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <MotionDiv animation="fadeInUp" className="text-center mb-16">
          <p className="text-sm font-medium text-ring uppercase tracking-wider mb-3">
            Get in Touch
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            Let&apos;s discuss your project
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Looking for a developer who delivers on time? Tell me about your project 
            and I&apos;ll get back to you within 24 hours.
          </p>
        </MotionDiv>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <MotionList className="space-y-4">
              {contactMethods.map((method) => (
                <MotionItem key={method.label}>
                  <Card className="hover:border-ring/50 transition-colors duration-200">
                    <CardContent className="p-5 flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                        <method.icon size={20} className="text-accent-foreground" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {method.label}
                        </p>
                        {method.href ? (
                          <a
                            href={method.href}
                            className="font-medium hover:text-ring transition-colors duration-200 cursor-pointer"
                          >
                            {method.value}
                          </a>
                        ) : (
                          <p className="font-medium">{method.value}</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </MotionItem>
              ))}
            </MotionList>

            <MotionDiv animation="fadeInUp" delay={0.3} className="mt-8">
              <Card className="bg-linear-to-br from-ring/10 to-accent/10 border-ring/20 transition-colors duration-200 hover:border-ring/30">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Want to skip the back-and-forth?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Book a free 30-minute call. No pitch, just answers.
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-2"
                    asChild
                  >
                    <a 
                      href={process.env.NEXT_PUBLIC_CALENDLY_LINK} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      Schedule a call
                      <ArrowRight size={14} />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </MotionDiv>
          </div>

          <div className="lg:col-span-3">
            <MotionDiv animation="fadeInUp" delay={0.2}>
              <Card>
                <CardContent className="p-6 md:p-8">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium mb-2"
                        >
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          {...register("name")}
                          className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                          placeholder="John Doe"
                        />
                        {errors.name && (
                          <span role="alert" className="text-sm text-red-500 mt-1">
                            {errors.name.message}
                          </span>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium mb-2"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          {...register("email")}
                          className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                          placeholder="john@example.com"
                        />
                        {errors.email && (
                          <span role="alert" className="text-sm text-red-500 mt-1">
                            {errors.email.message}
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        {...register("message")}
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring transition-shadow resize-none"
                        placeholder="What are you building? What's your timeline?"
                      />
                      {errors.message && (
                        <span role="alert" className="text-sm text-red-500 mt-1">
                          {errors.message.message}
                        </span>
                      )}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full sm:w-auto"
                      disabled={isPending}
                    >
                      {isPending ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
                        />
                      ) : (
                        <>
                          <Send size={16} className="mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </MotionDiv>
          </div>
        </div>
      </div>
    </section>
  );
}
