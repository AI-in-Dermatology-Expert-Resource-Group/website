const datasets = [
  {
    "name": "University of Iowa Dermatology Skin of Color Image Atlas",
    "licenses": [
      {"label": "CC BY-NC-ND 3.0", "url": "https://www.healthcare.uiowa.edu/skinofcolor/atlas/#:~:text=Using%20our%20images", "note": "The license applies to atlas images; the source also describes personal and educational copying."}
    ],
    "type": "Clinical photos",
    "tags": ["SOC"],
    "scope": "Adult and pediatric clinical photographs of dermatologic conditions in skin of color.",
    "size": "Unverified",
    "unit": "image count",
    "use": "Browse clinical examples of skin findings in skin of color by diagnosis, age group, or category.",
    "caution": "An educational image collection, not a standardized AI benchmark. The source does not specify an image count or a benchmark split.",
    "labels": "Case titles, adult or pediatric group, diagnostic categories, and brief descriptions.",
    "access": "Publicly browsable. Iowa lists CC BY-NC-ND 3.0 for atlas images and describes personal or educational copying of portions. Check with the rights holders before research reuse such as model training.",
    "url": "https://www.healthcare.uiowa.edu/skinofcolor/atlas/",
    "imageCount": null,
    "countNote": "The source lists cases. A total count of individual images has not been verified.",
    "publicationYear": null
  },
  {
    "name": "SCIN",
    "licenses": [
      {"label": "SCIN Data Use License", "url": "https://github.com/google-research-datasets/scin/blob/main/LICENSE"}
    ],
    "type": "Clinical photos",
    "scope": "Common inflammatory, allergic and infectious conditions",
    "size": "10,000+",
    "unit": "images",
    "use": "Study patient-taken photos alongside symptoms and dermatologist differentials.",
    "caution": "Some cases lack labels. Group views by case and check the documented duplicates.",
    "labels": "Weighted dermatologist differentials and patient-reported history.",
    "access": "Public download under the SCIN data-use license.",
    "url": "https://github.com/google-research-datasets/scin",
    "terms": "https://github.com/google-research-datasets/scin/blob/main/LICENSE",
    "imageCount": 10000,
    "countNote": "Reported lower bound. Sorted at 10,000.",
    "publicationYear": 2024,
    "publicationUrl": "https://doi.org/10.1001/jamanetworkopen.2024.46615"
  },
  {
    "name": "DDI",
    "licenses": [
      {"label": "Research use agreement", "url": "https://ddi-dataset.github.io/#:~:text=Research%20Use%20Agreement", "note": "Stanford limits use to personal, noncommercial research."}
    ],
    "type": "Clinical photos",
    "scope": "Diverse Dermatology Images (DDI-1), a biopsy-confirmed lesion cohort across skin tones",
    "size": "656",
    "unit": "images",
    "use": "Compare malignancy detection across Fitzpatrick skin-type groups with pathology-confirmed diagnoses.",
    "caution": "The 570 patients came from a selected biopsy cohort at one academic center.",
    "labels": "Histopathology, clinician-curated diagnosis and Fitzpatrick skin type.",
    "access": "Register through Stanford AIMI under the research-use agreement.",
    "url": "https://ddi-dataset.github.io/",
    "imageCount": 656,
    "countNote": "656 images.",
    "publicationYear": 2022,
    "publicationUrl": "https://doi.org/10.1126/sciadv.abq6147"
  },
  {
    "name": "DDI-2",
    "licenses": [
      {"label": "Research use agreement", "url": "https://daneshjoulab.github.io/ddi2-dataset/#:~:text=Research%20Use%20Agreement", "note": "Stanford limits use to personal, noncommercial research."}
    ],
    "type": "Clinical photos",
    "scope": "Skin disease in self-identified Asian patients",
    "size": "665",
    "unit": "images",
    "use": "Evaluate a model on 169 diagnoses in a cohort of 550 patients with recorded skin type and anatomic site.",
    "caution": "One academic center supplied the cases. Lesions dominate the sample and many diagnoses have few examples.",
    "labels": "Histopathology, Fitzpatrick skin type, body site and photographic artifacts.",
    "access": "Request through Stanford AIMI under the dataset research-use agreement.",
    "url": "https://daneshjoulab.github.io/ddi2-dataset/",
    "imageCount": 665,
    "countNote": "665 images.",
    "publicationYear": 2024,
    "publicationUrl": "https://doi.org/10.1016/j.jid.2024.09.018"
  },
  {
    "name": "Daffodil",
    "licenses": [
      {"label": "CC BY 4.0", "url": "https://data.mendeley.com/datasets/3hckgznc67/1#:~:text=CC%20BY%204.0"}
    ],
    "type": "Dermoscopy",
    "scope": "Acne, vitiligo, hyperpigmentation, nail psoriasis and SJS/TEN",
    "size": "9,548",
    "unit": "images",
    "use": "Evaluate five-way skin condition classification on the Daffodil International University collection.",
    "caution": "Hospital and online images are combined. Check for related images across splits when evaluating generalization.",
    "labels": "Five image-level diagnosis categories.",
    "access": "Download the Skin Disease Classification Dataset from Mendeley Data under CC BY 4.0.",
    "url": "https://data.mendeley.com/datasets/3hckgznc67/1",
    "imageCount": 9548,
    "countNote": "9,548 images in the full release. The Derm1M evaluation split contains 1,910.",
    "publicationYear": 2024,
    "publicationUrl": "https://doi.org/10.17632/3hckgznc67.1"
  },
  {
    "name": "DermaCon-IN",
    "licenses": [
      {"label": "CC BY-NC-SA 4.0", "url": "https://github.com/shan4035/DermaCon-IN-code#:~:text=This%20work%20is%20released%20under%20a%20Creative%20Commons%20Attribution"}
    ],
    "type": "Clinical photos",
    "scope": "Skin disorders in South Indian outpatient clinics",
    "size": "5,450",
    "unit": "clinical images",
    "use": "Evaluate diagnosis and lesion concepts across clinical presentations and annotated skin tones.",
    "caution": "Multiple photographs can come from one patient. Use patient-level splits for training and evaluation.",
    "labels": "Clinical diagnoses, lesion concepts, body locations and skin tone annotations.",
    "access": "Images and metadata are available from the Harvard Dataverse release.",
    "url": "https://doi.org/10.7910/DVN/W7OUZM",
    "imageCount": 5450,
    "countNote": "5,450 clinical images.",
    "publicationYear": 2025,
    "publicationUrl": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/a2c548b2ed3141400d86a235eaa6fad0-Abstract-Datasets_and_Benchmarks_Track.html"
  },
  {
    "name": "PASSION",
    "licenses": [
      {"label": "PASSION data license", "url": "https://github.com/Digital-Dermatology/PASSION-Evaluation/blob/main/LICENSE.md", "note": "Dataset-specific, noncommercial terms."}
    ],
    "type": "Clinical photos",
    "scope": "Common pediatric conditions in sub-Saharan Africa",
    "size": "4,901",
    "unit": "images",
    "use": "Evaluate teledermatology models for eczema, fungal disease, scabies and impetigo.",
    "caution": "The four diagnostic groups cover a narrow clinical spectrum. Split the 1,653 patients as groups.",
    "labels": "Clinical diagnostic categories for the photographed conditions.",
    "access": "Request access from the project. Its terms limit use to noncommercial purposes.",
    "url": "https://passionderm.github.io/",
    "imageCount": 4901,
    "countNote": "4,901 images.",
    "publicationYear": 2024,
    "publicationUrl": "https://doi.org/10.1007/978-3-031-72384-1_66"
  },
  {
    "name": "Fitzpatrick17k",
    "licenses": [
      {"label": "CC BY-NC-SA 3.0 (repository)", "url": "https://github.com/mattgroh/fitzpatrick17k#:~:text=This%20work%20is%20licensed", "note": "Do not assume this covers images linked from the original atlases."}
    ],
    "type": "Clinical photos",
    "scope": "Clinical atlas images across skin types",
    "size": "16,577",
    "unit": "images",
    "use": "Explore image-classification performance by diagnosis and image-estimated Fitzpatrick type.",
    "caution": "Atlas sampling, near-duplicates and inconsistent labels complicate comparisons across splits.",
    "labels": "Atlas diagnoses and Fitzpatrick annotations assigned from photographs.",
    "access": "The repository links source images and states CC BY-NC-SA 3.0 for its work. Check original atlas terms for image reuse.",
    "url": "https://github.com/mattgroh/fitzpatrick17k",
    "imageCount": 16577,
    "countNote": "16,577 images.",
    "publicationYear": 2021,
    "publicationUrl": "https://github.com/mattgroh/fitzpatrick17k"
  },
  {
    "name": "MRA-MIDAS",
    "licenses": [
      {"label": "Stanford AIMI use terms", "url": "https://aimi.stanford.edu/datasets-commercial-use#:~:text=restricted%20to%20non-commercial%20purposes", "note": "AIMI describes its general noncommercial terms and separate commercial licensing. Review the specific download agreement."}
    ],
    "type": "Paired imaging",
    "scope": "Prospectively photographed lesions of concern and controls",
    "size": "1,290",
    "unit": "lesions in study",
    "use": "Compare clinical views at different distances with dermoscopy of the same lesion.",
    "caution": "The published count covers the full study. The public AIMI release covers consenting Stanford participants. Benign controls include unbiopsied lesions.",
    "labels": "Histopathology for biopsied lesions, clinical assessment for controls and lesion metadata.",
    "access": "Use Stanford AIMI’s download route and review its use terms.",
    "url": "https://aimi.stanford.edu/datasets/mra-midas-Multimodal-Image-Dataset-for-AI-based-Skin-Cancer",
    "terms": "https://aimi.stanford.edu/datasets-commercial-use",
    "imageCount": null,
    "countNote": "1,290 lesions in the full study. The image total for the public release has not been verified here.",
    "publicationYear": 2025,
    "publicationUrl": "https://doi.org/10.1056/AIdbp2400732"
  },
  {
    "name": "SkinCon",
    "type": "Clinical photos",
    "scope": "Visible morphology across skin diseases",
    "size": "3,230",
    "unit": "atlas images",
    "use": "Test whether a model recognizes features such as scale, plaques and erosions. A companion set adds 656 DDI images.",
    "caution": "Images come from Fitzpatrick17k and DDI. Testing on the parent collections can reuse the same photos.",
    "labels": "Dermatologist annotations for 48 clinical concepts.",
    "access": "Download annotation files from the project. Obtain photos from their respective source repositories.",
    "url": "https://skincon-dataset.github.io/",
    "imageCount": 3886,
    "countNote": "3,230 Fitzpatrick17k images plus 656 DDI images.",
    "publicationYear": 2022,
    "publicationUrl": "https://papers.neurips.cc/paper_files/paper/2022/hash/7318b51b52078e3af28197e725f5068a-Abstract-Datasets_and_Benchmarks.html"
  },
  {
    "name": "DermNet inflammatory images",
    "licenses": [
      {"label": "Paid license", "url": "https://dermnetnz.org/dermatology-image-dataset#:~:text=This%20is%20a%20paid%20dataset"}
    ],
    "type": "Clinical photos",
    "scope": "Smartphone images of inflammatory skin disease",
    "size": "60,000+",
    "unit": "patient cases",
    "use": "Explore a licensed collection for training on smartphone photos across a wide range of skin conditions.",
    "caution": "The available mix depends on the licensed subset. Verify label provenance and disease counts in a sample.",
    "labels": "DermNet reports 600+ skin conditions. Request the label schema for the proposed subset.",
    "access": "Paid license. Request a sample and quote based on image count and customization.",
    "url": "https://dermnetnz.org/dermatology-image-dataset",
    "imageCount": null,
    "countNote": "The provider counts patient cases. Request the image count for the licensed subset.",
    "publicationYear": null,
    "publicationUrl": null
  },
  {
    "name": "HAM10000",
    "licenses": [
      {"label": "CC BY-NC 4.0", "url": "https://api.isic-archive.com/collections/212/#:~:text=Data%20is%20provided%20under%20the%20CC%20BY-NC%204.0%20license"}
    ],
    "type": "Dermoscopy",
    "scope": "Pigmented lesions",
    "size": "10,015",
    "unit": "images",
    "use": "Benchmark seven-class recognition and compare performance across lesion types.",
    "caution": "Multiple photographs can depict one lesion. Group splits by lesion and check overlap with ISIC 2018 and 2019.",
    "labels": "53.3% pathology-confirmed. Remaining diagnoses use follow-up, expert consensus or confocal microscopy.",
    "access": "Harvard Dataverse · CC BY-NC 4.0",
    "url": "https://doi.org/10.7910/DVN/DBW86T",
    "terms": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6091241/",
    "imageCount": 10015,
    "countNote": "10,015 images.",
    "publicationYear": 2018,
    "publicationUrl": "https://doi.org/10.1038/sdata.2018.161"
  },
  {
    "name": "BCN20000",
    "licenses": [
      {"label": "CC BY 4.0 (Figshare release)", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11183228/#:~:text=All%20data%20records%20of%20the%20BCN20000"}
    ],
    "type": "Dermoscopy",
    "scope": "Lesions at difficult sites",
    "size": "18,946",
    "unit": "images",
    "use": "Evaluate recognition on unusual anatomical sites, large lesions and hypopigmented lesions from a Barcelona referral center.",
    "caution": "The release covers 5,583 lesions. The standalone release publishes diagnoses for 12,413 training images. Images also appear in ISIC 2019.",
    "labels": "Eight training categories, plus out-of-distribution lesions in the test cohort.",
    "access": "Figshare release · CC BY 4.0",
    "url": "https://doi.org/10.6084/m9.figshare.24140028",
    "terms": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11183228/",
    "imageCount": 18946,
    "countNote": "18,946 images.",
    "publicationYear": 2019,
    "publicationUrl": "https://arxiv.org/abs/1908.02288"
  },
  {
    "name": "ISIC 2019",
    "licenses": [
      {"label": "CC BY-NC 4.0", "url": "https://challenge.isic-archive.com/data/#2019"}
    ],
    "type": "Dermoscopy",
    "scope": "Multiclass skin lesions",
    "size": "25,331",
    "unit": "training images",
    "use": "Compare multiclass lesion classifiers using labeled training and test sets and optional patient metadata.",
    "caution": "Combines HAM10000, BCN20000 and MSK data. Evaluating on those sources can reuse training cases.",
    "labels": "Gold-standard lesion diagnoses. A separate test release includes 8,238 labels and scoring weights.",
    "access": "ISIC download · CC BY-NC",
    "url": "https://challenge.isic-archive.com/data/#2019",
    "imageCount": 25331,
    "countNote": "25,331 training images.",
    "publicationYear": 2019,
    "publicationUrl": "https://challenge.isic-archive.com/data/#2019"
  },
  {
    "name": "ISIC 2020",
    "licenses": [
      {"label": "CC BY-NC 4.0", "url": "https://challenge.isic-archive.com/data/#2020"}
    ],
    "type": "Dermoscopy",
    "scope": "Melanoma with patient context",
    "size": "33,126",
    "unit": "training images",
    "use": "Test whether comparison with a patient's other lesions improves melanoma detection across 2,056 patients.",
    "caution": "Only 584 images are melanomas. Use patient-level splits and the official duplicate list.",
    "labels": "Melanoma labels are histopathologically confirmed. Metadata links lesions from the same patient.",
    "access": "ISIC download · CC BY-NC",
    "url": "https://challenge.isic-archive.com/data/#2020",
    "terms": "https://doi.org/10.1038/s41597-021-00815-z",
    "imageCount": 33126,
    "countNote": "33,126 training images.",
    "publicationYear": 2020,
    "publicationUrl": "https://challenge.isic-archive.com/data/#2020"
  },
  {
    "name": "SLICE-3D",
    "licenses": [
      {"label": "CC BY-NC 4.0 (full release)", "url": "https://challenge.isic-archive.com/data/#:~:text=Citing%20SLICE-3D%20dataset"},
      {"label": "CC BY 4.0 (subset)", "url": "https://challenge.isic-archive.com/data/#:~:text=Citing%20SLICE-3D%20Permissive%20dataset", "note": "Permissive subset of 217,477 images; not the full dataset."}
    ],
    "type": "Clinical photos",
    "scope": "Total-body photography",
    "size": "401,059",
    "unit": "training crops",
    "use": "Study triage of lesions found in 3D total-body photography with shared patient identifiers and lesion measurements.",
    "caution": "Each crop shows a standardized 15 × 15 mm field. Transfer to patient-taken phone photos needs a separate evaluation.",
    "labels": "Lesion-level malignancy flag with supplemental metadata for cross-validation.",
    "access": "ISIC download · CC BY-NC. A 217,477-image subset is CC BY.",
    "url": "https://challenge.isic-archive.com/data/#2024",
    "imageCount": 401059,
    "countNote": "401,059 training crops.",
    "publicationYear": 2024,
    "publicationUrl": "https://doi.org/10.1038/s41597-024-03743-w"
  },
  {
    "name": "Derm7pt",
    "licenses": [
      {"label": "CC BY-NC-ND 4.0", "url": "https://derm.cs.sfu.ca/Download.html#:~:text=This%20dataset%20is%20licensed"}
    ],
    "type": "Paired imaging",
    "scope": "Dermoscopic criteria",
    "size": "1,011",
    "unit": "lesion cases",
    "use": "Test whether a model can predict individual seven-point checklist features alongside lesion diagnosis using clinical and dermoscopic views.",
    "caution": "A selected atlas cohort limits estimates of performance in routine care. Keep both views of each case together.",
    "labels": "Expert feature annotations for the seven-point melanoma checklist and lesion diagnoses.",
    "access": "SFU password request form · CC BY-NC-ND 4.0",
    "url": "https://derm.cs.sfu.ca/Download.html",
    "terms": "https://pubmed.ncbi.nlm.nih.gov/29993994/",
    "imageCount": 2022,
    "countNote": "1,011 lesions with two views per lesion.",
    "publicationYear": 2018,
    "publicationUrl": "https://pubmed.ncbi.nlm.nih.gov/29993994/"
  },
  {
    "name": "MILK10k",
    "licenses": [
      {"label": "CC BY-NC 4.0", "url": "https://challenge.isic-archive.com/data/#:~:text=Citing%20MILK10k%20dataset"}
    ],
    "type": "Paired imaging",
    "scope": "Skin cancer and mimics",
    "size": "10,480",
    "unit": "images",
    "use": "Compare close-up photography, dermoscopy and their combination on the same 5,240 lesions.",
    "caution": "The cohort is enriched for biopsied or excised lesions. The separate 479-lesion benchmark draws on the same sources.",
    "labels": "Lesion-level diagnoses. 95.7% of lesions were biopsied or excised with histopathologic assessment.",
    "access": "ISIC download · CC BY-NC",
    "url": "https://api.isic-archive.com/doi/milk10k/",
    "imageCount": 10480,
    "countNote": "10,480 images.",
    "publicationYear": 2025,
    "publicationUrl": "https://api.isic-archive.com/doi/milk10k/"
  },
  {
    "name": "PAD-UFES-20",
    "licenses": [
      {"label": "CC BY 4.0", "url": "https://data.mendeley.com/datasets/zr7vgbcyr2/1#:~:text=CC%20BY%204.0"}
    ],
    "type": "Clinical photos",
    "scope": "Smartphone lesion images",
    "size": "2,298",
    "unit": "images",
    "use": "Compare image-only and image-plus-history models on 1,641 lesions from 1,373 Brazilian patients.",
    "caution": "The cohort comes from one regional assistance program. Group images by patient and exclude diagnostic metadata from inputs.",
    "labels": "Six classes. All cancers are biopsy-proven. Approximately 58% of all samples have biopsy confirmation.",
    "access": "Mendeley Data · CC BY 4.0",
    "url": "https://data.mendeley.com/datasets/zr7vgbcyr2/1",
    "imageCount": 2298,
    "countNote": "2,298 images.",
    "publicationYear": 2020,
    "publicationUrl": "https://data.mendeley.com/datasets/zr7vgbcyr2/1"
  },
  {
    "name": "Derm1M",
    "licenses": [
      {"label": "CC BY-NC 4.0 (gated)", "url": "https://huggingface.co/datasets/redlessone/Derm1M/blob/main/README.md#L130"}
    ],
    "type": "Image + text",
    "scope": "Clinical images paired with captions across 390 skin conditions.",
    "size": "1,029,761",
    "unit": "image–text pairs",
    "use": "Train a model to retrieve a clinical image from a description or align images with dermatology terminology.",
    "caution": "The pairs come from 403,563 unique images. Group repeated images before splitting and check overlap with your evaluation set.",
    "labels": "Captions, hierarchical diagnoses and extracted clinical concepts.",
    "access": "Gated Hugging Face release for noncommercial research under CC BY-NC 4.0.",
    "url": "https://huggingface.co/datasets/redlessone/Derm1M",
    "imageCount": 403563,
    "countNote": "403,563 unique images appear in 1,029,761 image–text pairs.",
    "publicationYear": 2025,
    "publicationUrl": "https://openaccess.thecvf.com/content/ICCV2025/html/Yan_Derm1M_A_Million-scale_Vision-Language_Dataset_Aligned_with_Clinical_Ontology_Knowledge_ICCV_2025_paper.html"
  },
  {
    "name": "SkinCAP",
    "licenses": [
      {"label": "CC BY-NC-SA 4.0 + gated terms", "url": "https://huggingface.co/datasets/joshuachou/SkinCAP", "note": "The card lists CC BY-NC-SA 4.0 and a separate gated use agreement with additional restrictions. Raw images have upstream terms."}
    ],
    "type": "Image + text",
    "scope": "Clinical photos with multilingual descriptions of skin findings.",
    "size": "4,000",
    "unit": "images",
    "use": "Evaluate how accurately a model describes visible morphology in natural language.",
    "caution": "The photos come from Fitzpatrick17k and DDI. English captions include machine-translated versions.",
    "labels": "Dermatologist annotations with Chinese and English caption versions.",
    "access": "The card lists CC BY-NC-SA 4.0 and a separate gated research-use agreement with additional restrictions. Obtain upstream image permissions separately.",
    "url": "https://huggingface.co/datasets/joshuachou/SkinCAP",
    "imageCount": 4000,
    "countNote": "4,000 images.",
    "publicationYear": 2024,
    "publicationUrl": "https://arxiv.org/abs/2405.18004"
  },
  {
    "name": "DermaBench",
    "licenses": [
      {"label": "CC BY-NC (metadata; author-reported)", "url": "https://arxiv.org/html/2601.14084v1#S5", "note": "The authors do not specify a version. The linked metadata download was not verified."},
      {"label": "Research use agreement (DDI photos)", "url": "https://ddi-dataset.github.io/#:~:text=Research%20Use%20Agreement"}
    ],
    "type": "Image + text",
    "scope": "Clinician-written morphology and visual questions for DDI clinical photographs.",
    "size": "656",
    "unit": "source images",
    "use": "Test whether a model identifies lesion features and answers structured questions across skin tones.",
    "caution": "The source cohort is DDI. The paper reports quality exclusions and supplies no predefined train–test split.",
    "labels": "Dermatologists independently annotated images and adjudicated disagreements.",
    "access": "The paper identifies a metadata-only Harvard Dataverse release. Its linked download could not be verified. Images require separate DDI access.",
    "url": "https://arxiv.org/abs/2601.14084",
    "terms": "https://ddi-dataset.github.io/",
    "imageCount": 656,
    "countNote": "656 source images.",
    "publicationYear": 2026,
    "publicationUrl": "https://arxiv.org/abs/2601.14084"
  },
  {
    "name": "DermEVAL",
    "type": "Image + text",
    "scope": "Visual questions and reports covering 16 skin conditions.",
    "size": "11,347",
    "unit": "images in the study",
    "use": "Evaluate image-based question answering and report generation against the published protocol.",
    "caution": "Source collections include SCIN, DermNet and ACNE04. Screen for image overlap before external evaluation.",
    "labels": "GPT-4V generated text from image and category inputs. Dermatologists assessed annotation quality.",
    "access": "Methods published at WACV 2026. A downloadable author release and reuse terms were not verified.",
    "url": "https://openaccess.thecvf.com/content/WACV2026/html/Zhao_DermEVAL_A_Dermatologist-Reviewed_Benchmark_for_Multimodal_Large_Language_Models_WACV_2026_paper.html",
    "imageCount": 11347,
    "countNote": "11,347 images in the study.",
    "publicationYear": 2026,
    "publicationUrl": "https://openaccess.thecvf.com/content/WACV2026/html/Zhao_DermEVAL_A_Dermatologist-Reviewed_Benchmark_for_Multimodal_Large_Language_Models_WACV_2026_paper.html"
  },
  {
    "name": "DermoBench",
    "licenses": [
      {"label": "CC BY-NC 4.0 (annotations)", "url": "https://huggingface.co/datasets/mendicant04/DermoBench", "note": "The gated release does not replace the upstream image licenses."}
    ],
    "type": "Image + text",
    "scope": "A multimodal benchmark covering morphology, diagnosis, reasoning and fairness.",
    "size": "33,999",
    "unit": "question–answer pairs",
    "use": "Compare models on lesion descriptions, diagnostic questions and morphology-grounded reasoning.",
    "caution": "Multiple questions can share an image. Named source sets include DDI, SkinCon and Derm7pt.",
    "labels": "The paper reports 3,600 dermatologist-revised open-ended examples alongside multiple-choice questions.",
    "access": "Annotation files require author approval on Hugging Face. Research use under CC BY-NC 4.0; consult upstream image terms.",
    "url": "https://huggingface.co/datasets/mendicant04/DermoBench",
    "terms": "https://arxiv.org/abs/2601.01868",
    "imageCount": null,
    "countNote": "33,999 question–answer pairs. A unique image count has not been verified here.",
    "publicationYear": 2026,
    "publicationUrl": "https://arxiv.org/abs/2601.01868"
  },
  {
    "name": "DermpathNet",
    "licenses": [
      {"label": "MIT (Zenodo listing)", "url": "https://zenodo.org/records/17650963#:~:text=MIT%20License", "note": "Check each upstream publication’s terms before reusing its figures."}
    ],
    "type": "Dermatopathology",
    "scope": "Histopathology figures from biomedical publications spanning 166 diagnoses.",
    "size": "7,772",
    "unit": "published images",
    "use": "Evaluate retrieval and recognition of cutaneous histopathology in literature-derived figures.",
    "caution": "Published figures are selected examples. Filenames can reveal the paper and its diagnosis; anonymize them during evaluation.",
    "labels": "Figure legends and article context support diagnosis mapping, with expert review.",
    "access": "The authors provide images and article- and figure-level metadata on Zenodo. Check source-figure reuse terms.",
    "url": "https://zenodo.org/records/17650963",
    "terms": "https://www.nature.com/articles/s41597-026-06715-4",
    "imageCount": 7772,
    "countNote": "7,772 published images.",
    "publicationYear": 2026,
    "publicationUrl": "https://www.nature.com/articles/s41597-026-06715-4"
  }
];
