/**
 * Founder bios and photos for Recovery Reform.
 *
 * === How to add or replace a founder photo ===
 * 1. Drop the headshot image into the project (e.g. src/assets/mccauley-sexton.jpg).
 * 2. From the sandbox, externalize it to the CDN:
 *      lovable-assets create --file src/assets/mccauley-sexton.jpg \
 *        > src/assets/mccauley-sexton.jpg.asset.json
 *    (then delete the original binary file)
 * 3. Import the pointer here and set the founder's `image` field to its `.url`:
 *      import mccauleyImg from "@/assets/mccauley-sexton.jpg.asset.json";
 *      image: mccauleyImg.url,
 *
 * While `image` is null, the bio card shows the founder's monogram initials.
 * Update name / role / tags / bio text in place — no other files need to change.
 */

export type Founder = {
  name: string;
  role: string;
  tags: string[];
  initials: string;
  image: string | null;
  bio: string[];
};

export const founders: Founder[] = [
  {
    name: "McCauley Sexton",
    role: "Executive Director",
    tags: ["Advocate", "Harm Reduction Outreach", "Content Creator", "Author & Educator"],
    initials: "MS",
    image: null,
    bio: [
      "McCauley Sexton is an advocate, harm reduction outreach worker, content creator, and author of manualized educational content committed to challenging the systemic harms of the 12-step movement, which he has come to understand as a dogmatic, covert religious institution that can cause significant harm to vulnerable people.",
      "Although McCauley survived his own experience and was often considered a \u201Csuccess story,\u201D he came to recognize that he succeeded in spite of the system rather than because of it, while witnessing devastating consequences for many others. After beginning his content creation and advocacy work in 2020 and educating himself about harm reduction, modern addiction science, and alternatives to abstinence-only ideology, McCauley began receiving hundreds of messages from people describing experiences of abuse, coercion, grooming, sexual violence, misogyny, stigma, and other systemic harms within 12-step culture.",
      "His work, including harm reduction outreach and the development of manualized educational resources, focuses on challenging outdated pseudoscience, the abstinence violation effect, authoritarianism, and the infantilization of people with substance use habits. Grounded in mutual respect, informed consent, anti-authoritarianism, and radical autonomy, McCauley rejects one-size-fits-all definitions of recovery or success and believes individuals have the right to define their own goals and relationship with substances.",
      "He does not claim to have \u201Cthe way\u201D for anyone else, nor does he believe recovery is a universal goal. Instead, his work seeks to dismantle stigma and expand autonomy, evidence-based understanding, and self-defined pathways for people with substance use habits.",
    ],
  },
  {
    name: "Taylor Nichols, MD MS",
    role: "Medical Director",
    tags: ["Board Certified Addiction Medicine", "Physician", "Evidence-Based Care"],
    initials: "TN",
    image: null,
    bio: [
      "Taylor Nichols, MD MS is a board certified addiction medicine physician and the Medical Director of Recovery Reform. He brings evidence-based medical care to a community too often shaped by stigma instead of science.",
      "Dr. Nichols ensures that the support Recovery Reform offers rests on sound medicine — from medication-assisted treatment to the full spectrum of modern, compassionate addiction care — while honoring that clinical tools only work when paired with trust and human connection.",
      "His role bridges the medical and the personal: helping peers understand their options, demystifying treatment, and advocating for care that treats the whole person, not just a diagnosis.",
    ],
  },
];
