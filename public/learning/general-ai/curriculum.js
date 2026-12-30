// Topic key, title, prior concepts, explanation, worked example or exercise.
const curriculum = [
  ['ions','Ions','#23675b',[
    ['data','Data','','Data are recorded observations. Decide what one record represents before counting examples.','Three visits from one person give three visit records but only one patient.'],
    ['features','Features and labels','data','Features are inputs available to a model. A label is the target it learns to predict.','To predict visit length, use appointment type as a feature and actual minutes as the label.'],
    ['prob','Probability','data','Probability expresses uncertainty on a scale from zero to one.','If 12 of 40 visits run late, the observed frequency is 0.30.'],
    ['dist','Distributions','prob','A distribution describes how often different values occur.','Two clinics can average 20 minutes per visit even if one has many more hour-long visits.'],
    ['vectors','Vectors','features','A vector is an ordered list of numbers representing one object.','An RGB pixel [80, 120, 160] has three coordinates. Swapping their order changes the color.'],
    ['matrix','Matrices','vectors','A matrix arranges numbers in rows and columns.','Stack 100 three-component pixel vectors as rows to get a 100 × 3 matrix.'],
    ['functions','Functions','features','A function maps an input to an output according to a rule.','For f(x) = 2x + 5, input 3 produces 11.'],
    ['weights','Parameters and weights','functions','Parameters are adjustable values in a model. Weights scale the contributions of inputs.','In y = 2x + 5, the weight is 2 and the bias is 5.'],
    ['loss','Loss','functions','A loss function assigns a numerical penalty to a prediction. Training typically minimizes average loss.','Predicting 18 minutes for a 21-minute visit gives squared error (18 − 21)² = 9.'],
    ['tokens','Tokens','data','A token is a unit a language model processes. It may be a word, part of a word or punctuation.','A tokenizer might split “dermatology” into “dermat” and “ology”. The exact split depends on the vocabulary.']
  ]],
  ['atoms','Atoms','#315f85',[
    ['linear','Linear regression','weights loss','Linear regression predicts a number by adding weighted inputs and a bias.','A fitted rule of 5 + 2 × item count predicts 11 minutes for three items.'],
    ['logistic','Logistic regression','linear prob','Logistic regression transforms a linear score into a probability using a sigmoid.','A score of zero becomes 0.5. Choosing a threshold is a separate decision.'],
    ['tree','Decision trees','features','Each branch tests a feature. Following the answers leads to a prediction at a leaf.','First split appointments by new or returning patient, then by appointment type.'],
    ['neuron','Artificial neurons','vectors weights','A neuron combines inputs using weights, adds a bias and applies an activation.','With weights [2, 1], inputs [3, 4] and zero bias, the value before activation is 10.'],
    ['activation','Activation functions','neuron','Nonlinear activations let stacked layers represent more than a single linear transformation.','ReLU replaces negative values with zero. It maps [−2, 3] to [0, 3].'],
    ['gradient','Gradient descent','loss weights','Move parameters a small step opposite the loss gradient to seek a lower loss.','With weight 2, gradient 3 and learning rate 0.1, the next weight is 1.7.'],
    ['backprop','Backpropagation','gradient neuron','The chain rule propagates derivatives backward through layers. An optimizer uses them to update weights.','If two successive operations have local derivatives 2 and 3, their combined derivative is 6.'],
    ['tokenize','Tokenization','tokens','A tokenizer converts text into a sequence of vocabulary IDs.','Compare the token counts of a common word and an unfamiliar technical term.'],
    ['embed','Embeddings','vectors tokenize','An embedding maps an item to a vector whose position can reflect learned relationships.','A search engine can rank articles by the cosine similarity of their title vectors to a query vector.'],
    ['attention','Attention','embed matrix','A query scores keys to determine how strongly to combine their associated values.','In “the sample arrived and it was logged,” the representation of “it” can draw on “sample.”']
  ]],
  ['molecules','Molecules','#78558b',[
    ['network','Neural networks','activation backprop','Connected layers transform input features into increasingly useful representations.','Trace a network from 12 inputs through 8 hidden units to one output score.'],
    ['cnn','Convolutional neural networks','network','A convolution slides the same learned filter across spatial locations.','An edge filter can respond to a boundary anywhere in a photograph.'],
    ['rnn','Recurrent neural networks','network','A recurrent layer updates a hidden state as it consumes a sequence.','Process visit durations in order and update a summary after each visit.'],
    ['transformer','Transformers','attention network','Transformer blocks combine attention with per-token transformations and residual connections.','A word can incorporate information from a distant word in one attention layer.'],
    ['forest','Random forests','tree','Many trees trained with randomized data and feature choices combine their predictions.','For regression, tree estimates of 10, 12 and 14 average to 12.'],
    ['auto','Autoencoders','network embed','An encoder compresses information and a decoder tries to reconstruct the input.','Compress a 64-number vector to 8 numbers. Which details disappear after reconstruction?'],
    ['diffusion','Diffusion models','network dist','A diffusion model learns to reverse a gradual noising process.','Start with noise and repeatedly estimate a less noisy state to generate an image.'],
    ['llm','Large language models','transformer tokenize','Many modern language models generate text by predicting a distribution over the next token.','After “the study enrolled”, several numbers may be plausible. The model needs a source to verify the actual count.'],
    ['multiAI','Multimodal models','cnn transformer','Multimodal models relate different forms of data such as images and text.','An image and caption can be mapped into a shared space for retrieval.']
  ]],
  ['organisms','Organisms','#96502d',[
    ['supervised','Supervised learning','features loss','Training uses input–target pairs to learn a prediction rule.','Fit a visit-duration model using past scheduling records and measured durations.'],
    ['unsupervised','Unsupervised learning','dist embed','The algorithm looks for structure without supplied target labels.','Cluster article embeddings and inspect whether groups reflect topic or writing style.'],
    ['selfsup','Self-supervised learning','supervised tokens','The training examples provide their own prediction targets.','Hide a word in an abstract and use the original word as the target.'],
    ['rl','Reinforcement learning','prob gradient','An agent learns a policy from rewards associated with sequences of actions.','In a scheduling simulation, reward shorter waits and penalize overtime. Check what the reward leaves out.'],
    ['pretrain','Pretraining','selfsup llm','Initial training develops general capabilities that later tasks can reuse.','Predict the next token across many documents before specializing in a particular document type.'],
    ['transfer','Transfer learning','pretrain','Transfer learning reuses knowledge from one task or domain in another.','Freeze a text encoder and train a new classifier on its article vectors.'],
    ['fine','Fine-tuning','transfer supervised','Additional training changes some or all model parameters for a specific task.','Update an encoder using labeled article types and check performance on unseen journals.'],
    ['infer','Inference','network','Inference runs a trained model on a new input, typically with fixed weights.','Run a saved classifier on a new abstract to obtain a score.'],
    ['prompt','Prompt engineering','llm infer','A prompt specifies a task, context and output constraints.','Ask for the study population and a supporting quote, with “not reported” allowed.'],
    ['rag','Retrieval-augmented generation','embed prompt','A retrieval system finds relevant passages and supplies them to a generator.','Retrieve the methods section before asking about eligibility. Verify the answer against that passage.'],
    ['tools','Tool calling','prompt','A model proposes structured arguments. The host application validates them and executes an allowed function.','A literature search tool can accept a query and publication year and return article IDs.'],
    ['agents','AI agents','tools llm','An agent repeatedly chooses actions, observes results and revises its plan until a stopping condition is met.','Search for papers, remove duplicates and stop for human review before sharing the list.']
  ]],
  ['complex','Ecosystems','#69582d',[
    ['split','Training, validation and testing','supervised','Fit parameters on training data, make design choices on validation data and reserve test data for final evaluation.','Keep all visits from a patient together when estimating performance on new patients.'],
    ['overfit','Overfitting and generalization','split','Overfitting occurs when a model captures patterns that fail to carry over to new examples.','Training loss falls while validation loss rises. Which checkpoint would you investigate?'],
    ['leak','Data leakage','split','Leakage makes information available during development that would be unavailable at prediction time.','A scheduling model uses the checkout timestamp to predict visit duration before arrival.'],
    ['accuracy','Accuracy, sensitivity and specificity','split logistic','Accuracy counts all correct decisions. Sensitivity counts detected positives among actual positives. Specificity counts correctly rejected negatives among actual negatives.','With 8 of 10 positives and 81 of 90 negatives correct, sensitivity is 80%, specificity 90% and accuracy 89%.'],
    ['precision','Precision, recall and F1','accuracy','Precision is the fraction of positive predictions that are correct. Recall equals sensitivity. F1 is their harmonic mean.','Eight true positives, two false positives and four misses give 80% precision, 67% recall and about 73% F1.'],
    ['roc','ROC curves and AUC','accuracy','The ROC curve plots sensitivity against the false positive rate across thresholds. Its area measures ranking ability.','An AUC of 0.8 means a random positive outranks a random negative 80% of the time, counting ties as half.'],
    ['cal','Calibration and uncertainty','prob accuracy','A calibrated probability matches the observed frequency among comparable predictions. Small samples make that frequency uncertain.','Among 100 cases scored near 0.7, about 70 positives would be consistent with calibration in that range.'],
    ['explain','Explainability','infer tree','Explanations describe aspects of model behavior. A highlighted feature alone cannot establish causality.','Mask a photo border and see whether a classifier changes its score.'],
    ['hall','Hallucinations','llm rag','Generated text can contain plausible statements unsupported by evidence.','Check that a cited DOI resolves and the paper actually supports the claim.'],
    ['fair','Bias and fairness','accuracy dist','Aggregate performance can hide systematic differences among groups.','Compare error rates by skin tone alongside sample counts and uncertainty intervals.'],
    ['privacy','Privacy and security','data tools','Limit what a system collects, who can access it and how long it is retained.','Trace where a fictional note goes, including logs and connected services.'],
    ['drift','Model drift','dist infer','Input patterns or their relationship to outcomes can change after deployment.','A clinic changes cameras. Compare image characteristics and labeled performance before and after the change.'],
    ['human','Human oversight','hall cal','Define who verifies output, when to escalate and how to correct errors.','Give a reviewer the source text, a way to reject the draft and a clear escalation path.']
  ]],
  ['species','Applications','#884364',[
    ['notes','Clinical documentation','privacy human','A draft note converts source material into a structured record for clinician review.','Use a fictional encounter. Highlight every statement in the draft that lacks support in the transcript.'],
    ['review','Literature review','rag hall','Use retrieval to collect candidate studies and verify each inclusion decision.','Build a table of study populations and attach the exact passage supporting each entry.'],
    ['education','Patient education','prompt human','Adapt reviewed material to the reader’s vocabulary while preserving meaning.','Rewrite a fictional handout in plain language. Ask a reviewer to identify any lost qualifications.'],
    ['support','Clinical decision support','human fair','Decision support provides information at a defined point in a workflow. The intended user and action shape evaluation.','Sketch a simulated review queue. Specify who reviews an alert and what happens when the system abstains.'],
    ['images','Image classification','cnn fair','A classifier assigns a score to each predefined image category.','Sort sample photos into close-up and overview views. Inspect errors across camera types.'],
    ['differential','Differential diagnosis generation','support hall','A generated list of possibilities is a prompt for expert review and may omit relevant alternatives.','For a fictional teaching case, compare a generated list to a faculty answer key and flag invented findings.'],
    ['automation','Research automation','agents privacy','A reproducible workflow separates routine steps from decisions that need review.','Deduplicate a sample bibliography by DOI and send uncertain matches to a reviewer.'],
    ['annotation','Dataset creation and annotation','features leak','An annotation protocol defines labels, ambiguous cases and how disagreements are resolved.','Have two readers independently classify image framing. Revise the instructions where they disagree.'],
    ['writing','AI-assisted scientific writing','review human','Editing assistance requires authors to verify factual claims and retain responsibility for the text.','Compare a rewritten abstract against its results table. Flag changed denominators or stronger causal language.'],
    ['appraise','Evaluating an AI research paper','roc leak fair','Evaluate the intended use, sampling, test independence and relevance of the reported metrics.','Find the unit of splitting in a paper. Could the same patient appear in training and testing?'],
    ['design','Designing an AI research study','appraise annotation','State the population, task, comparator and primary outcome before inspecting test results.','Draft a study comparing two article-screening tools on the same held-out abstracts with blinded human labels.']
  ]]
];
