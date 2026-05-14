"use client";

import { motion } from "framer-motion";

export function SocialProof() {
  const logos = [
    {
      alt: "Google",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSAafrMbZne-IFo65Shj5VTjLpcCae5OW98G6AiNQrmPiV72VhJQOW25-OtLFEH7iiHRHzn13Ey5W9j4uqG77F5iDpFuF7caPiIJGwVO-79aSNQKsUB9VMEb4Cmr-yzSzVF74V3d-Fn3LCv24d8M37MD1pS7_IBFlKT7Y-tkS4VyE-wOtq88pSRNOh3f7ooF9sRJp2Cr-F8IUAlw3Mi4BDVsobGTJxotNdKAhVVqz91fDQyHfwotcy_ZEpcF2tlBipBzDK0WKQP5M",
    },
    {
      alt: "Meta",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1n4NT-UKM-3P9kYfFXFEHa95E4qBZCOlr02HQ_tdrzHGrGRI-InoqhSrtzuTyLMxnZ2fvWcYwBnfQLtVCWyaQgfOnwxygcbEejIQ-UBUhwGVstzZU5a59OPD0lvUk56ZVsGwLSkTfNJpvPnw9dg7KA6PARHYrj5XomOJYSyqCIbcQFv5bCsleFSobAtaWImySuU01oeEoiosvS3qHp2u-YHXCk79GrTJwXy8zcF-qHEsNUpJj1_LqtX7m0-D4EJAvqScL9GeKtA4",
    },
    {
      alt: "Microsoft",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUGYTLvmp3-92HRzTzcW4nJXgtdzgUUNV2n6wudgSWEUnw6oPkVHHhL_L2WOiVq9XstTVv2VdzYfZ7O48vdBtHKgmpZVYQZMGHSjjmEHKr9c6VLsCcDUygItG2I-Ow02D0of4eBNk4tWURsnn6RStMrbxGUzOG2TeXRTp89qJ9Z3Y5I58ZNtqlXY0T-BSZnk8rIMZCj8mNHjRD2BEVduebV3zyRVwGQ8UaC6Y0zEMANqNG_SNvNYaD_RFwm0ySSxE4oms3HqBUIBg",
    },
    {
      alt: "Amazon",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWBCC_gkdlGYcmn-JWrj5yxqRGMSWBXVS46TmmfbkBUDaqI9lqQEwd4cqENLC-To--ucQHjsIbzzIuxCVb6AB_E-06q1NIO9OE-Iv6jVbZHJ70Plw-nFxm6UnmtqdtbfrS_izlF1x4TNK4JTdG1JKNNnB1uEBU7QPT5Tvzcw1fOoW5kAG2qSXrvVPtWc2pTOM3S4jsCWXSUpsboBuik3vhNsZl3mN4fW9jS1ncxl_OiRwQJuDNcQYXqnkgU5WGP7tpsN-oTMpXjuU",
    },
    {
      alt: "Netflix",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRt-5CustSZDLxtBrQiDkOR9RfJRuXAAO5Sv0niPGparXyz6HbmQDlgysC-ai0Tp8cvdb8wHViH8yH2EQsK-X5CchGcUF9hHiqFK80kDa2rOFIA78pjy1TU9XTAnmyWtPbz3G2-d7nDSpFVHtpEgfHBHYUUTILavCjLm_N9jzF4-uP0keydK85fomf9FsVC3VnYuHTXw1usMLat_MaCZNQ0Mj0QKSk1CSxIsNw7Db3uRuYRHsCbPxIjo2n5PhMxwaAnY8D2qDmuxc",
    },
  ];

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 }}
      className="py-12 border-y border-outline-variant/10 bg-surface-container-lowest mb-32"
    >
      <div className="max-w-7xl mx-auto px-8">
        <motion.p
          className="text-center text-outline text-xs tracking-widest uppercase mb-10"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
        >
          Trusted by students and developers from
        </motion.p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale">
          {logos.map((logo, index) => (
            <motion.img
              key={logo.alt}
              alt={logo.alt}
              className="h-6"
              src={logo.src}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
