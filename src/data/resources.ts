export type Resource = { title: string; href: string; note: string };
export type ResourceGroup = { heading: string; intro: string; items: Resource[] };

export const RESOURCES: ResourceGroup[] = [
  {
    heading: 'Start learning ML',
    intro: 'Free courses and explainers for people with no technical background.',
    items: [
      { title: 'Google Machine Learning Crash Course', href: 'https://developers.google.com/machine-learning/crash-course', note: 'Short, practical lessons on core ML ideas.' },
      { title: '3Blue1Brown: Neural networks', href: 'https://www.3blue1brown.com/topics/neural-networks', note: 'Visual explanation of how neural networks learn.' },
      { title: 'fast.ai: Practical Deep Learning', href: 'https://course.fast.ai/', note: 'Hands-on course for people who want to try building models.' },
    ],
  },
  {
    heading: 'Landmark papers in dermatology AI',
    intro: 'Papers that are often cited and worth knowing.',
    items: [
      { title: 'Esteva et al., 2017, Nature', href: 'https://doi.org/10.1038/nature21056', note: 'A deep learning model classified skin cancer from clinical images about as well as dermatologists in a reader study.' },
      { title: 'Tschandl et al., 2020, Nature Medicine', href: 'https://doi.org/10.1038/s41591-020-0942-0', note: 'Studied how clinicians and AI perform together, not just head to head.' },
      { title: 'Daneshjou et al., 2022, Science Advances', href: 'https://doi.org/10.1126/sciadv.abq6147', note: 'Introduced the DDI dataset and showed models doing worse on darker skin tones and uncommon diseases.' },
    ],
  },
  {
    heading: 'Public datasets',
    intro: 'Image collections widely used to train and test dermatology models.',
    items: [
      { title: 'ISIC Archive', href: 'https://www.isic-archive.com/', note: 'Large public collection of dermoscopic images, mostly of skin lesions.' },
      { title: 'HAM10000', href: 'https://doi.org/10.1038/sdata.2018.161', note: 'About 10,000 dermoscopic images of common pigmented lesions.' },
      { title: 'Fitzpatrick 17k', href: 'https://github.com/mattgroh/fitzpatrick17k', note: 'Clinical images labelled with Fitzpatrick skin type.' },
      { title: 'Diverse Dermatology Images (DDI)', href: 'https://ddi-dataset.github.io/', note: 'Biopsy-confirmed images selected to cover a range of skin tones.' },
      { title: 'SCIN', href: 'https://github.com/google-research-datasets/scin', note: 'Crowdsourced images of everyday skin conditions with self-reported details.' },
    ],
  },
  {
    heading: 'Reporting standards and regulation',
    intro: 'Checklists for judging AI studies, and where to look up cleared devices.',
    items: [
      { title: 'CLEAR Derm checklist', href: 'https://doi.org/10.1001/jamadermatol.2021.4915', note: 'Checklist for evaluating image-based AI papers in dermatology.' },
      { title: 'TRIPOD+AI', href: 'https://doi.org/10.1136/bmj-2023-078378', note: 'Reporting guideline for prediction models that use ML.' },
      { title: 'CONSORT-AI', href: 'https://doi.org/10.1038/s41591-020-1034-x', note: 'Reporting guideline for clinical trials of AI interventions.' },
      { title: 'FDA list of AI-enabled medical devices', href: 'https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices', note: 'Searchable list of AI devices the FDA has authorized in the US.' },
    ],
  },
];
