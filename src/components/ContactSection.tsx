import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";

interface ContactSectionProps {
  id?: string;
}

const ContactSection: React.FC<ContactSectionProps> = ({ id = "contact" }) => {
  const { toast } = useToast();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "پیام شما ارسال شد",
        description: "به زودی با شما تماس خواهیم گرفت.",
      });
      setFormState({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section
      id={id}
      className="py-20 px-4 md:px-8 lg:px-16 bg-black text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">تماس با من</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            برای همکاری، پروژه‌های جدید یا هر سوالی که دارید، از طریق فرم زیر با
            من در تماس باشید.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gray-900 border-gray-800 shadow-xl overflow-hidden">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-right">
                  اطلاعات تماس
                </h3>

                <div className="space-y-6">
                  <div className="flex items-center justify-end space-x-4 space-x-reverse">
                    <div className="text-right">
                      <p className="font-medium">ایمیل</p>
                      <p className="text-gray-400">
                        alisadeghi684456@gmail.com
                      </p>
                    </div>
                    <div className="bg-gray-800 p-3 rounded-full">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                  </div>

                  <div className="flex items-center justify-end space-x-4 space-x-reverse">
                    <div className="text-right">
                      <p className="font-medium">تلفن</p>
                      <p className="text-gray-400">(+98) 9935166911</p>
                    </div>
                    <div className="bg-gray-800 p-3 rounded-full">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                  </div>

                  <div className="flex items-center justify-end space-x-4 space-x-reverse">
                    <div className="text-right">
                      <p className="font-medium">وبسایت</p>
                      <p className="text-gray-400">saymandigital.com</p>
                    </div>
                    <div className="bg-gray-800 p-3 rounded-full">
                      <Globe className="h-6 w-6 text-primary" />
                    </div>
                  </div>

                  <div className="flex items-center justify-end space-x-4 space-x-reverse">
                    <div className="text-right">
                      <p className="font-medium">موقعیت</p>
                      <p className="text-gray-400">اصفهان، ایران</p>
                    </div>
                    <div className="bg-gray-800 p-3 rounded-full">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <h4 className="text-lg font-medium mb-4 text-right">
                    شبکه‌های اجتماعی
                  </h4>
                  <div className="flex justify-end space-x-4 space-x-reverse">
                    <a
                      href="https://github.com/alisadeghi6844"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-800 p-3 rounded-full hover:bg-gray-700 transition-colors"
                    >
                      <Github className="h-6 w-6" />
                    </a>
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-800 p-3 rounded-full hover:bg-gray-700 transition-colors"
                    >
                      <Linkedin className="h-6 w-6" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gray-900 border-gray-800 shadow-xl overflow-hidden">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-right">
                  ارسال پیام
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-right block">
                      نام
                    </Label>
                    <div className="relative">
                      <Input
                        id="name"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        className="bg-gray-800 border-gray-700 text-right pr-4"
                        placeholder="نام خود را وارد کنید"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-right block">
                      ایمیل
                    </Label>
                    <div className="relative">
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formState.email}
                        onChange={handleChange}
                        className="bg-gray-800 border-gray-700 text-right pr-4"
                        placeholder="ایمیل خود را وارد کنید"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-right block">
                      موضوع
                    </Label>
                    <div className="relative">
                      <Input
                        id="subject"
                        name="subject"
                        value={formState.subject}
                        onChange={handleChange}
                        className="bg-gray-800 border-gray-700 text-right pr-4"
                        placeholder="موضوع پیام"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-right block">
                      پیام
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      className="bg-gray-800 border-gray-700 min-h-[150px] text-right pr-4"
                      placeholder="پیام خود را بنویسید"
                      required
                    />
                  </div>

                  <div className="text-right">
                    <Button
                      type="submit"
                      className="bg-primary hover:bg-primary/90 text-white px-8 py-2 rounded-md"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center">
                          <span className="mr-2">در حال ارسال</span>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          >
                            <Send className="h-4 w-4" />
                          </motion.div>
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <span className="mr-2">ارسال پیام</span>
                          <Send className="h-4 w-4" />
                        </span>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

// Missing components that need to be imported
const Globe = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);

const MapPin = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

export default ContactSection;
