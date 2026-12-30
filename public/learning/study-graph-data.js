// Levels describe a topic's role in this curriculum. Read links from source to target.
// A composition link goes from a building block to the larger structure that uses it.
const studyGraphData = (() => {
  const groups = [
  {
    "id": "ions",
    "name": "Ions",
    "color": "#75ddd1",
    "anchor": "self",
    "description": "Basic operations and inputs",
    "topics": [
      "self",
      "soft",
      "pos"
    ]
  },
  {
    "id": "atoms",
    "name": "Atoms",
    "color": "#8fcbee",
    "anchor": "multi",
    "description": "Reusable mechanisms",
    "topics": [
      "multi",
      "backprop",
      "masked",
      "bpe",
      "loss"
    ]
  },
  {
    "id": "molecules",
    "name": "Molecules",
    "color": "#aabaff",
    "anchor": "transformer",
    "description": "Architectures and methods",
    "topics": [
      "transformer",
      "optim",
      "mlm",
      "probe",
      "sae",
      "quant",
      "sup"
    ]
  },
  {
    "id": "organisms",
    "name": "Organisms",
    "color": "#c4a7ed",
    "anchor": "vit",
    "description": "Encoders and their variants",
    "topics": [
      "vit",
      "bert",
      "pmb256",
      "res"
    ]
  },
  {
    "id": "complex",
    "name": "Complex Organisms",
    "color": "#ecc09b",
    "anchor": "clip",
    "description": "Systems and named datasets",
    "topics": [
      "clip",
      "convirt",
      "med",
      "model",
      "derm",
      "skin"
    ]
  },
  {
    "id": "species",
    "name": "Species",
    "color": "#f1d482",
    "description": "Specific studies and experiments",
    "anchor": "opendas",
    "topics": [
      "opendas"
    ]
  }
];
  const hierarchy = [
    ['self', 'vit', 'mixes patch-token information inside the', 'In each ViT encoder block, self-attention lets patch representations exchange information across the image.'],
    ['self', 'masked', 'has a causal form in', 'Restricting access to later positions yields causal masked self-attention.'],
    ['self', 'multi', 'can be computed in parallel with', 'In multi-head self-attention, separate projections learn different relations within the same sequence. Multiple heads can also be used in cross-attention.'],
    ['multi', 'transformer', 'is a building block of', 'The original Transformer uses several attention heads, then projects their combined outputs.'],
    ['pos', 'transformer', 'supplies sequence order to', 'Position information helps an attention-based model distinguish the same tokens in different orders.'],
    ['transformer', 'vit', 'provide the encoder architecture for the', 'ViT adapts a Transformer encoder to a sequence of image patches.'],
    ['transformer', 'bert', 'provide the encoder architecture for', 'BERT and PubMedBERT are bidirectional Transformer encoders.'],
    ['bert', 'pmb256', 'provides the architecture for', 'The PMB256 configuration uses PubMedBERT with a 256-token context window in the DermLIP experiments.'],
    ['clip', 'opendas', 'provides the vision–language foundation for', 'OpenDAS adapts CLIP’s region–text matching with learned image and text prompts, then uses that adapted model inside existing segmentation pipelines.'],
    ['vit', 'clip', 'supplies an image tower for', 'CLIP experiments include a ViT image tower in three configurations.'],

  ];
  const crossLinks = [
    ['model', 'derm', 'was pretrained on', 'Derm1M supplies the dermatology image–text pairs used to pretrain the DermLIP models.'],
    ['model', 'skin', 'was evaluated on', 'DermLIP was tested on SkinCAP for external image-to-text and text-to-image retrieval.'],
    ['model', 'clip', 'adopts the objective of', 'DermLIP uses the CLIP image–text training objective and evaluates several choices of image and text encoder.'],
    ['model', 'vit', 'was evaluated with a B/16 version of the', 'One DermLIP configuration pairs a ViT-B/16 image encoder with the GPT77 text tower.'],
    ['model', 'loss', 'trains with', 'The authors train DermLIP on paired images and text using the CLIP contrastive objective.'],
    ['model', 'pmb256', 'was evaluated with the', 'PMB256 denotes the PubMedBERT text configuration with a 256-token context in the Derm1M study.'],
    ['model', 'probe', 'was evaluated with', 'The researchers fit linear classifiers to frozen DermLIP features at several fractions of labeled training data.'],
    ['clip', 'res', 'was tested with', 'Original CLIP experiments include five modified ResNet image towers.'],
    ['clip', 'bpe', 'tokenizes text with', 'The original CLIP tokenizer lowercases text and applies byte-level byte-pair encoding before the text tower.'],
    ['clip', 'masked', 'encodes text with', 'Causal self-attention is used in the original CLIP text Transformer.'],
    ['clip', 'loss', 'trains with', 'The batch supplies matching image–text targets in both retrieval directions.'],
    ['loss', 'backprop', 'supplies the starting value for', 'In CLIP, backpropagation starts from the contrastive loss and computes gradients for the trainable image and text encoders.'],
    ['backprop', 'optim', 'supplies gradients to', 'Momentum, RMSProp and Adam use gradients to decide how to update each weight.'],
    ['optim', 'clip', 'include the optimizer used by', 'The paper reports Adam with decoupled weight decay. Momentum and RMSProp are related optimizer study topics.'],
    ['clip', 'convirt', 'cites the earlier work on', 'ConVIRT appeared in 2020 and CLIP in 2021. CLIP describes how it simplified the earlier image–text recipe.'],
    ['convirt', 'loss', 'trains with', 'ConVIRT learns from paired medical images and reports through a bidirectional contrastive objective.'],
    ['med', 'convirt', 'can be compared with', 'Both learn from medical images and text. MedCLIP uses medical semantics to form matching targets and can use unpaired examples.', false],
    ['bert', 'mlm', 'is pretrained using', 'Masked language modeling trains BERT-family encoders to recover obscured tokens from context.'],
    ['loss', 'soft', 'in CLIP involves', 'CLIP’s cross-entropy applies softmax to image–text similarity scores across the batch in each direction.'],
    ['quant', 'transformer', 'can reduce weight precision in', 'Transformer weights can be stored at lower precision. Check output quality and actual device performance against the higher-precision baseline.'],
    ['sae', 'transformer', 'can help interpret activations in', 'A sparse autoencoder can reveal recurring features in hidden activations of a trained language-model Transformer.'],
    ['probe', 'res', 'can evaluate features from', 'Freeze the ResNet encoder, then train a linear classifier on its output features.'],
    ['probe', 'sup', 'fits its classifier through', 'A linear probe fits a supervised classifier to features produced by a frozen encoder.']
  ];

  const edges = [];
  for (const [kind, entries] of [['hierarchy', hierarchy], ['related', crossLinks]]) {
    for (const [from, to, label, detail, directed = true] of entries) {
      edges.push({from, to, label, detail, kind, directed});
    }
  }
  // Key by topic ID, e.g. {clip:'/learning/images/clip.webp'}.
  const images = {};
  return {groups, edges, images, defaultTopic: 'self', examplePath: groups.filter(group => group.anchor).map(group => group.anchor)};
})();
