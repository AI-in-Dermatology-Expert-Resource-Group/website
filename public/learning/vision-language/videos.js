// Whole videos only. External links use the public watch page without a time offset.
const visionVideos = {
  self: {youtube:"Zj53Xj_r7Ow", duration:"4:52", publisher:"MyTechNotes", title:"How queries, keys and values work together"},
  soft: {youtube:"oJU6-qW6xZU", duration:"3:24", publisher:"DataMListic", title:"Turning scores into probabilities with softmax"},
  pos: {youtube:"1biZfFLPRSY", duration:"9:40", publisher:"AI Coffee Break with Letitia", title:"How transformers keep track of position"},
  multi: {youtube:"W6s9i02EiR0", duration:"4:05", publisher:"The ML Tech Lead!", title:"How multiple attention heads work together"},
  backprop: {youtube:"S5AGN9XfPK4", duration:"8:00", publisher:"IBM Technology", title:"How backpropagation updates a network"},
  masked: {youtube:"GoGHHSQ_FTw", duration:"4:43", publisher:"Herman Kamper", title:"Why attention masks hide future tokens"},
  bpe: {youtube:"HEikzVL-lZU", duration:"5:23", publisher:"Hugging Face", title:"How byte-pair encoding builds a vocabulary"},
  loss: {youtube:"sftIkJ8MYL4", duration:"5:24", publisher:"Cyrill Stachniss", title:"How contrastive learning brings matches closer"},
  transformer: {youtube:"ZXiruGOCn9s", duration:"5:51", publisher:"IBM Technology", title:"Inside a transformer"},
  optim: {youtube:"nb09yQZ-iFQ", duration:"4:19", publisher:"DataMListic", title:"How Adam combines momentum and RMSProp"},
  mlm: {youtube:"yy4-aepVly4", duration:"3:34", publisher:"Eye on Tech", title:"Masked and causal language models"},
  probe: {youtube:"Fageh71OmrI", duration:"7:14", publisher:"Micro Learning", title:"What a linear probe can tell you"},
  sae: {youtube:"TKozVZoXAYs", duration:"5:27", publisher:"Papers Are Wonderful", title:"Finding features with sparse autoencoders"},
  quant: {youtube:"jUIjgp4puvw", duration:"4:18", publisher:"KodeKloud", title:"How quantization reduces model size"},
  sup: {youtube:"Mu3POlNoLdc", duration:"6:22", publisher:"AssemblyAI", title:"Learning from labeled examples"},
  vit: {youtube:"vJF3TBI8esQ", duration:"5:05", publisher:"AGI Lambda", title:"How a vision transformer reads image patches"},
  bert: {youtube:"ioGry-89gqE", duration:"6:10", publisher:"Jay Alammar", title:"How BERT learns from context"},
  res: {youtube:"k1LqFg768b8", duration:"3:26", publisher:"Alice Heiman", title:"How skip connections work in ResNet"},
  clip: {youtube:"L-gv2knl_jA", duration:"4:45", publisher:"Arivu", title:"How CLIP connects images and text"},
  convirt: {youtube:"5mm2b9fXWnw", duration:"3:37", publisher:"Machine Learning for Healthcare", title:"How ConVIRT learns from radiographs and reports"},
  med: {youtube:"XZFj9yHZ2Hg", duration:"3:33", publisher:"Kavishka Abeywardana", title:"How MedCLIP matches medical images and text"},
  pmb256: {youtube:"SFTLge7ZRsc", duration:"9:01", publisher:"Microsoft Developer", title:"Training language models on biomedical literature"},
  derm: {
    file:"videos/derm.mp4", duration:"0:32", publisher:"Illustrated lesson",
    title:"What makes an image–text pair?",
    transcript:[
      "Derm1M is a collection of over a million dermatology image and text pairs.",
      "Imagine a teaching image with three small spots. A sentence describes their number and arrangement.",
      "The words “three spots in a row” describe a pattern you can check against the image.",
      "A note about when the spots appeared adds information the picture alone cannot show.",
      "Count each image and its text as one pair. Several pairs could come from the same person.",
    ]
  },
  model: {
    file:"videos/model.mp4", duration:"0:36", publisher:"Illustrated lesson",
    title:"How DermLIP matches pictures and words",
    transcript:[
      "Which sentence describes this picture? DermLIP learns to match images and text using pairs from Derm1M.",
      "One encoder turns the image into a list of numbers. Another does the same for each sentence.",
      "During training, the model learns to bring matching images and text closer together in a shared space.",
      "In this illustration, “three spots” lands closer to the image than “one stripe,” so it ranks first.",
      "Remove the best description and a weaker match can win. A ranking depends on the choices you offer.",
    ]
  },
  skin: {
    file:"videos/skin.mp4", duration:"0:39", publisher:"Illustrated lesson",
    title:"Searching a collection with captions",
    transcript:[
      "SkinCAP pairs four thousand dermatology images from two collections with detailed captions.",
      "Imagine two pictures with the same label, “spots.” How could you ask for just the picture on the right?",
      "A caption can describe the arrangement. Here, one picture shows a row and the other shows a triangle.",
      "Search for “three spots in a triangle.” A retrieval model ranks pictures by how closely they match those words.",
      "Now reverse the search. Given a picture, can the model find its matching caption? Researchers tested DermLIP in both directions.",
    ]
  },
  opendas: {
    file:"videos/opendas.mp4", duration:"0:38", publisher:"Illustrated lesson",
    title:"How a word selects a region",
    transcript:[
      "Type “bus” and highlight the pixels that belong to a bus. This task is called segmentation.",
      "A model trained on bright streets might struggle at dusk. OpenDAS adapts a model to a new setting.",
      "The method adjusts small sets of learned prompts on both sides of the model, one for images and one for text.",
      "It also uses competing words during training. The bus region should match “bus” more closely than it matches “tree.”",
      "Now ask for a bicycle. The goal is to find it even if bicycle was never a label during adaptation.",
    ]
  },
};
