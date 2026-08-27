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
    tags: ["Peer Support Specialist", "Coach", "Mentor", "Harm Reduction Expert"],
    initials: "MS",
    image: null,
    bio: [
      "McCauley Sexton is a peer support specialist, coach, mentor, and harm reduction expert who founded Recovery Reform to build the kind of community he wished existed on his own path.",
      "As Executive Director, McCauley leads with lived experience — the conviction that recovery is not one-size-fits-all and that people deserve support without judgement, without prerequisites, and without being told there is only one right way forward.",
      "His approach centers harm reduction: meet people where they are, reduce the risks and harms they face today, and walk alongside them at whatever pace makes sense for their life. Mentorship and coaching are the connective tissue — practical, human, and steady.",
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
