"use client";

import { TextField } from "@/components/ui/form/input";
import PhoneInputBase from "@/components/ui/form/phoneInput";
import { TextAreaField } from "@/components/ui/form/textarea";
import LoadingButton from "@/components/ui/loading-button";
import { ContactFormSchema } from "@/schema/contact-form";
import { Clock, Mail, MapPin, MessageSquare, Phone, User } from "lucide-react";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Control, SubmitHandler, useForm } from "react-hook-form";
import { useInquiryManagementStore } from "@/store/inquiry-store";

type ContactFormData = z.infer<typeof ContactFormSchema>;

const ContactPage = () => {
  const { apiCreateInquiry, createInquiryLoading } = useInquiryManagementStore();
  const {
    control,
    handleSubmit,
    formState: {},
    setValue,
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      mobile: "",
      message: "",
    },
  });

  const onSubmit: SubmitHandler<ContactFormData> = async (data) => {
    const [countryCode, phoneNumber] = data?.mobile.split("-");

    const formdata = {
      ...data,
      mobile: phoneNumber,
      country_code: countryCode,
    };
    const res = await apiCreateInquiry(formdata);
    if (res?.status === "SUCCESS") {
      reset();
      setValue("mobile", "");
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "support@vastra.com",
      subdetails: "We respond within 24 hours",
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+91 98765 43210",
      subdetails: "Mon–Fri • 9 AM – 6 PM",
    },
    {
      icon: MapPin,
      title: "Visit Our Studio",
      details: "Mumbai, India",
      subdetails: "Open by appointment",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: "Mon–Fri: 9 AM – 6 PM",
      subdetails: "Sat: 10 AM – 4 PM",
    },
  ];

  return (
    <div className="min-h-screen  pb-20 bg-white text-black">
      {/* HERO */}
      <section className="relative overflow-hidden bg-black/5 py-20 mb-16">
        {/* <div className="absolute inset-0 opacity-60">
          <img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920"
            className="w-full h-full object-cover"
          />
        </div> */}

        <div className="container mx-auto px-4 relative z-10 text-center">
          <MessageSquare className="h-16 w-16 mx-auto mb-6 text-secondary" />
          <h1 className="text-5xl md:text-7xl font-bold tracking-wide mb-6 text-primary">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-gray-800 max-w-2xl mx-auto leading-relaxed">
            We're here to assist you. Reach out and our team will get back to you promptly.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* INFO CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={info.title}
              className="bg-neutral-900 border border-neutral-300 rounded-2xl p-6 shadow-sm hover:shadow-xl  transition-all"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-neutral-200 mb-4">
                <info.icon className="h-7 w-7 text-gray-500" />
              </div>

              <h3 className="text-lg font-bold mb-1">{info.title}</h3>

              <p className="text-gray-300 font-medium">{info.details}</p>
              <p className="text-sm text-gray-500 mt-1">{info.subdetails}</p>
            </div>
          ))}
        </div>

        {/* FORM + MAP */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* FORM */}
          <div>
            <div className="bg-neutral-900 border border-neutral-300 rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold mb-2 tracking-wide">Send a Message</h2>
              <p className="text-gray-400 mb-8">
                Fill out the form and our team will reach out soon.
              </p>

              <form
                id="contact-form"
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4 w-full mx-auto"
              >
                <div className="space-y-3 sm:space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <TextField
                        name="first_name"
                        control={control}
                        placeholder=""
                        textColor="text-black"
                        labelBgColor="bg-white"
                        label={"First Name"}
                        startIcon={<User className="w-4 h-4 text-gray-800" />}
                      />
                    </div>
                    <div>
                      <TextField
                        name="last_name"
                        control={control}
                        placeholder=""
                        textColor="text-black"
                        labelBgColor="bg-white"
                        label={"Last Name"}
                        startIcon={<User className="w-4 h-4 text-gray-800" />}
                      />
                    </div>
                  </div>

                  <div>
                    <TextField
                      name="email"
                      control={control}
                      placeholder=""
                      type="email"
                      textColor="text-black"
                      labelBgColor="bg-white"
                      label={"Email"}
                      startIcon={<Mail className="w-4 h-4 text-gray-800" />}
                    />
                  </div>

                  <div>
                    <div>
                      <PhoneInputBase
                        name="mobile"
                        control={control}
                        label=""
                        textColor="text-black"
                        labelTextColor="text-white"
                        // borderColor="border-gray-300"
                        errorColor="text-red-400 "
                      />
                    </div>
                  </div>

                  <div>
                    <TextAreaField
                      name="message"
                      control={control}
                      label="Message"
                      textColor="text-black"
                      labelBgColor="bg-white"
                      labelTextColor="text-black"
                    />
                  </div>

                  <div className="text-center pt-2 sm:pt-4">
                    <LoadingButton
                      type="submit"
                      isLoading={createInquiryLoading}
                      form="contact-form"
                      className="bg-primary cursor-pointer"
                    >
                      Submit
                    </LoadingButton>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* MAP + FAQ */}
          <div className="space-y-8">
            {/* MAP */}
            <div className="bg-neutral-900 border border-neutral-300 rounded-2xl shadow-xl overflow-hidden h-[400px]">
              <iframe
                src="https://www.google.com/maps?q=26.9851597,75.7589829&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>

            {/* FAQ */}
            <div className="bg-neutral-900 border border-neutral-300 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">Frequently Asked</h3>

              <div className="space-y-4">
                <div className="bg-neutral-250 border border-neutral-300 rounded-xl p-4">
                  <h4 className="font-semibold mb-1">Shipping Times?</h4>
                  <p className="text-sm text-gray-400">Orders ship in 1–2 business days.</p>
                </div>
                <div className="bg-neutral-250 border border-neutral-300 rounded-xl p-4">
                  <h4 className="font-semibold mb-1">Returns?</h4>
                  <p className="text-sm text-gray-400">
                    Yes, 30-day hassle-free returns available.
                  </p>
                </div>
                <div className="bg-neutral-250 border border-neutral-300 rounded-xl p-4">
                  <h4 className="font-semibold mb-1">Order Tracking?</h4>
                  <p className="text-sm text-gray-400">
                    Tracking number is emailed once shipped.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
      </div>
    </div>
  );
};

export default ContactPage;
