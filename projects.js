window.PROJECTS = [
  {
    id: 'control', title: 'Nonstochastic control',
    context: 'CS 542 · Statistical Reinforcement Learning · Fall 2026',
    paragraphs: [
      'I wanted to understand where the exponent 2/3 comes from in the regret bound of Hazan, Kakade and Singh. I studied a scalar system where the controller knows how the state evolves on its own, but has to estimate the effect of each action.',
      'I used random inputs to estimate that effect, then applied online gradient descent to choose actions using recent disturbance estimates. An error in the estimate can affect every later decision.',
      'Over T steps, spending n steps exploring costs order n, while the estimation error contributes order T/√n at fixed confidence. Balancing the two gives n = T^(2/3). The proof compares the resulting cost with the best fixed stabilizing controller in hindsight.'
    ],
    links: [['Read the proof (PDF)', 'assets/nonstochastic-control.pdf']]
  },
  {
    id: 'soccer', title: 'Expected goals across soccer leagues',
    context: 'CS 412 · Data Mining · Fall 2026. With Tate Costa, Vibhav Dwibhashyam and Harshil Koyyalamudy.',
    paragraphs: [
      'Two shots from the same spot can come from very different plays. We used 42,495 non-penalty shots from Wyscout and reconstructed up to five actions by the attacking team before each shot.',
      'We trained on four leagues and tested on the fifth, rotating through all five. Adding features such as how quickly the ball moved and how far it traveled toward goal reduced average log loss from 0.29616 to 0.29345. The clearest improvement by distance came from shots 10–20 meters out.',
      'We also tried mining frequent sequences and training a Transformer. Neither consistently beat logistic regression with the sequence summaries.'
    ],
    links: [['Read the report (PDF)', 'assets/soccer-xg.pdf']]
  },
  {
    id: 'irrigation', title: 'Maize irrigation under a water limit',
    context: 'ABE/CS 598 · Digital Agriculture · Fall 2026. With Madeline Pflasterer-Jennerjohn, Ayush Chadha and Christina Butsko.',
    paragraphs: [
      'We tested whether thermal imagery could improve irrigation decisions beyond what a farmer could infer from weather and a soil-water budget.',
      'I built the virtual field and enforced the seasonal water limit. I checked the water balance against field measurements in Colorado and Texas, then compared a fixed irrigation rule with belief-state Q-learning and a policy gradient method.',
      'At a 240 mm limit, daily simulated imagery increased the share of potential transpiration met by just 0.01 percentage points on average across two Greeley seasons. By the time the crop showed substantial stress, the irrigation rule had usually spent the water it could use.'
    ],
    links: [['Read the report (PDF)', 'assets/maize-irrigation.pdf']]
  },
  {
    id: 'catalan', title: 'q,t-Catalan polynomials',
    context: 'Illinois Mathematics Lab, Fall 2024. With Leo Mak and Henry Zaslow.',
    paragraphs: [
      'We studied how coefficients of q,t-Catalan polynomials can be computed using spaces of symmetric and alternating polynomials.',
      'The accompanying C++ and Mathematica implementations construct the polynomials, expand determinant expressions, and combine matching terms. The poster uses matrix ranks and quotient-space bases to obtain coefficients, including a worked example for C₅(q,t).',
      'Faculty mentor: Ian Cavey. Graduate mentor: Abigail Price.'
    ],
    links: [['Research poster (PDF)', 'assets/catalan-poster.pdf']]
  },
  {
    id: 'mosaic', title: 'Photomosaics with k-d trees', context: 'CS 225 · C++',
    paragraphs: [
      'The program reconstructs a source image from a collection of smaller photographs. Each source region is matched to a tile with a similar average color.',
      'I implemented k-d tree construction, quickselect, nearest-neighbor search with branch pruning, and the routine that maps image regions to tiles. The course supplied the image framework, source artwork, and tile collection.'
    ],
    visual: 'mosaic',
    links: [['Mosaic result', 'assets/mosaic.webp'], ['Source image', 'assets/mosaic-source.webp']]
  },
  {
    id: 'optimization', title: 'Nonlinear optimization', context: 'IE 510 · Python, SciPy / HiGHS',
    paragraphs: [
      'This project implements a successive linear-programming method for a nonsmooth, nonconvex problem. The objective is written as a difference of convex functions; choosing a subgradient produces a linear subproblem at each iteration.',
      'The implementation uses sparse constraint matrices, multiple starting points, and perturbations of the active patterns. The saved experiment evaluates 100 random instances with n = 10 and m = 20.',
      'The plot shows the final objective of each instance. These results evaluate the heuristic; they do not certify global optimality.'
    ],
    visual: 'optimization', links: [['Project report (PDF)', 'assets/nonlinear-optimization.pdf']]
  },
  {
    id: 'forecasting', title: 'Contact-center forecasting', context: 'Synchrony Datathon 2026 · Team project',
    paragraphs: [
      'Our team built a forecasting pipeline for call volume, handling time, and abandonment. The data covered two years at the daily level and a shorter period at half-hour intervals.',
      'Prophet models the daily trend and seasonal patterns. XGBoost estimates the distribution of activity within each day. The interval predictions are normalized and scaled to match the daily forecast.',
      'The pipeline also uses calendar, holiday, and staffing features. The submission includes preprocessing, forecast generation, visualizations, a command-line entry point, and Docker setup.'
    ], links: []
  },
  {
    id: 'analytics', title: 'Game engagement and revenue analysis', context: 'SQL, Python, pandas, Matplotlib',
    paragraphs: [
      'I analyzed a sample game database to examine player engagement and purchase revenue. SQL queries join account, activity, and purchase tables; Python handles the analysis and plots.',
      'The analysis tracks daily active users and moving averages, identifies unusual changes in activity, and compares the geographic distribution of players with revenue. The chart below uses aggregate counts from the supplied database.'
    ], visual: 'analytics', links: []
  },
  {
    id: 'sentiment', title: 'Movie-review sentiment analysis', context: 'LING 406 · Python, scikit-learn',
    paragraphs: [
      'I compared classical classifiers on a balanced corpus of positive and negative movie reviews. The experiments varied the model and text representation, including count vectors, TF-IDF, binary counts, and document-frequency thresholds.',
      'The results below come from the saved notebook, using an 80/20 train-test split. I also examined misclassified reviews to see where word-based features missed mixed sentiment or context.'
    ], visual: 'sentiment', links: [['Written report (PDF)', 'assets/sentiment-analysis.pdf']]
  },
  {
    id: 'bookmarker', title: 'Bookmarker', context: 'CS 411, 2024 · MySQL, Node.js, Express, EJS',
    paragraphs: [
      'Our team built a web application that connects a relational book database to an interface for account management and genre-based book lookup.',
      'My main contributions were SQL queries, database population, and debugging. I worked through duplicate keys and import problems using temporary tables and INSERT IGNORE.',
      'Collaborators: Julio Hernandez, Aadhesharjun Senthilkumar, and Ken Sterzinger.'
    ], links: []
  },
  {
    id: 'labyrinth', title: 'Labyrinth of Magic', context: 'CS 340 · Python, aiohttp',
    paragraphs: [
      'I implemented an alchemy-themed domain for a distributed text-adventure game. Players move through an entrance, archive, workshop, and sealed chamber while collecting items and solving puzzles.',
      'The domain maintains each player\'s state and communicates with a game hub through asynchronous HTTP requests. Handlers support arrivals, departures, item queries, transfers, and scores.'
    ], links: []
  },
  {
    id: 'grammar', title: 'Abstract categorial grammars', context: 'LING 506 and ACGtk examples',
    paragraphs: [
      'This study encodes a tree-adjoining grammar using an abstract categorial grammar. An abstract signature describes how the lexical items combine; an object signature and a lexicon map the derivation into a tree through typed lambda terms.',
      'The accompanying grammar and write-up work through the sentence “John is sad because the break starts soon,” including the elementary trees, type assignments, and resulting structured term.',
      'Two smaller source files test minimal lexicon mappings: s maps to hello, and bob_runs maps to bob_runs_str. The source for all three examples is available below.'
    ], links: [['Grammar write-up (PDF)', 'assets/grammar-encoding.pdf']]
  },
  {
    id: 'logic', title: 'Constraint solving and functional programming', context: 'CS 173 · Python, Z3, Haskell',
    paragraphs: [
      'The Z3 program models a grid puzzle with bounded integer variables, distinct entries in each row and column, and additional visibility and cipher constraints. It checks whether the constraints are satisfiable and extracts a model when one exists.',
      'The Haskell exercises use recursive functions to construct repeated strings, alternating patterns, and checkerboards.'
    ], links: []
  },
  {
    id: 'frank-wolfe', title: 'The Frank–Wolfe method', context: 'Literature review, 2025',
    paragraphs: [
      'This report reviews Marguerite Frank and Philip Wolfe\'s 1956 quadratic-programming method. It explains the problem formulation, linear-programming subproblems, and interpolation steps.',
      'The discussion covers the assumptions, optimality certificates, and error bounds, and relates the original construction to the conditional-gradient method.'
    ], links: [['Literature review (PDF)', 'assets/frank-wolfe-review.pdf']]
  }
];

window.PROJECT_RESULTS = {"optimization": {"objective": [9.27721427435452, 9.344704187461673, 8.368616583532827, 6.766413314881305, 9.53413569730165, 10.83363661447774, 9.809979975447874, 8.100232059344648, 9.997721809239636, 6.242782762854347, 7.757345899846257, 7.962664624736107, 11.760794864640786, 7.426782451680452, 3.0610963967621956, 8.274932885830538, 13.842413365401086, 6.457316455155279, 8.333898309213168, 11.476141179520027, 9.974480088566082, 14.627076966935334, 10.548559304935509, 6.540132761001473, 11.105138993285124, 8.655262024425156, 10.044129905618831, 12.905137461837882, 6.684799268037125, 8.993604315442013, 10.197759263863674, 10.726320302523504, 6.966322977514096, 9.743380230907917, 10.660782070437932, 8.18725795088261, 9.478427608708046, 8.299443381427466, 9.314696808612396, 9.445758435569303, 11.704135553262518, 11.647088194764251, 8.416855006057489, 8.18109816680203, 11.169274063744325, 6.996051144395125, 13.784015608528932, 10.693893146307431, 11.226482029658513, 12.986942166055002, 6.725150102853178, 8.948675315279615, 10.19305653752329, 6.19006946304782, 10.894340404822088, 14.270399450264932, 9.919994160975335, 4.8431629682498, 9.94358933124343, 13.744199118806819, 9.24046887423819, 10.63965363253088, 10.15727611479528, 11.63098145701953, 12.530100706006579, 7.44435919537321, 9.732194458002468, 6.440872713954889, 8.024807592322418, 8.523744773624543, 6.446270196001279, 10.569123063187021, 9.694699412531037, 6.83881327284621, 14.141549542882188, 8.804653668222898, 11.055753559332686, 5.160655929197645, 5.5985422051118405, 11.236294034803649, 5.359696936775492, 7.873950856845312, 9.15385891391793, 4.158029357558661, 10.49640150776699, 11.426924366612383, 7.842284814171336, 8.573549300265029, 7.196322134593288, 6.2473255175357, 10.592093701355125, 15.84685488569096, 9.242624279719593, 4.92995416263247, 7.548613212211393, 8.305140975698635, 12.541737637063108, 9.97787447361381, 9.203910579338896, 12.165805315484207], "iterations": [60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60, 60], "n": 10, "m": 20}, "engagement": [{"date": "2016-01-01", "users": 1083}, {"date": "2016-01-02", "users": 1558}, {"date": "2016-01-03", "users": 1872}, {"date": "2016-01-04", "users": 1884}, {"date": "2016-01-05", "users": 2068}, {"date": "2016-01-06", "users": 2259}, {"date": "2016-01-07", "users": 2331}, {"date": "2016-01-08", "users": 2486}, {"date": "2016-01-09", "users": 2798}, {"date": "2016-01-10", "users": 2848}, {"date": "2016-01-11", "users": 2576}, {"date": "2016-01-12", "users": 2689}, {"date": "2016-01-13", "users": 2737}, {"date": "2016-01-14", "users": 2770}, {"date": "2016-01-15", "users": 3110}, {"date": "2016-01-16", "users": 3469}, {"date": "2016-01-17", "users": 3623}, {"date": "2016-01-18", "users": 3398}, {"date": "2016-01-19", "users": 3425}, {"date": "2016-01-20", "users": 3565}, {"date": "2016-01-21", "users": 3658}, {"date": "2016-01-22", "users": 3777}, {"date": "2016-01-23", "users": 4004}, {"date": "2016-01-24", "users": 4081}, {"date": "2016-01-25", "users": 3911}, {"date": "2016-01-26", "users": 4001}, {"date": "2016-01-27", "users": 4065}, {"date": "2016-01-28", "users": 4033}, {"date": "2016-01-29", "users": 4219}, {"date": "2016-01-30", "users": 4389}, {"date": "2016-01-31", "users": 4412}, {"date": "2016-02-01", "users": 4337}, {"date": "2016-02-02", "users": 4286}, {"date": "2016-02-03", "users": 4385}, {"date": "2016-02-04", "users": 4428}, {"date": "2016-02-05", "users": 4479}, {"date": "2016-02-06", "users": 4682}, {"date": "2016-02-07", "users": 4690}, {"date": "2016-02-08", "users": 4574}, {"date": "2016-02-09", "users": 4606}, {"date": "2016-02-10", "users": 4578}, {"date": "2016-02-11", "users": 4572}, {"date": "2016-02-12", "users": 4779}, {"date": "2016-02-13", "users": 4972}, {"date": "2016-02-14", "users": 4909}, {"date": "2016-02-15", "users": 4747}, {"date": "2016-02-16", "users": 4734}, {"date": "2016-02-17", "users": 4890}, {"date": "2016-02-18", "users": 4879}, {"date": "2016-02-19", "users": 4968}, {"date": "2016-02-20", "users": 5182}, {"date": "2016-02-21", "users": 5124}, {"date": "2016-02-22", "users": 4937}, {"date": "2016-02-23", "users": 4770}, {"date": "2016-02-24", "users": 4671}, {"date": "2016-02-25", "users": 4650}, {"date": "2016-02-26", "users": 4849}, {"date": "2016-02-27", "users": 5176}, {"date": "2016-02-28", "users": 5135}, {"date": "2016-02-29", "users": 4645}, {"date": "2016-03-01", "users": 4666}, {"date": "2016-03-02", "users": 4625}, {"date": "2016-03-03", "users": 4685}, {"date": "2016-03-04", "users": 5034}, {"date": "2016-03-05", "users": 5396}, {"date": "2016-03-06", "users": 5239}, {"date": "2016-03-07", "users": 4743}, {"date": "2016-03-08", "users": 4821}, {"date": "2016-03-09", "users": 4782}, {"date": "2016-03-10", "users": 4749}, {"date": "2016-03-11", "users": 4984}, {"date": "2016-03-12", "users": 5365}, {"date": "2016-03-13", "users": 5281}, {"date": "2016-03-14", "users": 4305}, {"date": "2016-03-15", "users": 4094}, {"date": "2016-03-16", "users": 4236}, {"date": "2016-03-17", "users": 4269}, {"date": "2016-03-18", "users": 4614}, {"date": "2016-03-19", "users": 4912}, {"date": "2016-03-20", "users": 4891}, {"date": "2016-03-21", "users": 4576}, {"date": "2016-03-22", "users": 4569}, {"date": "2016-03-23", "users": 4673}, {"date": "2016-03-24", "users": 4740}, {"date": "2016-03-25", "users": 4996}, {"date": "2016-03-26", "users": 5252}, {"date": "2016-03-27", "users": 5215}, {"date": "2016-03-28", "users": 4844}, {"date": "2016-03-29", "users": 4811}, {"date": "2016-03-30", "users": 4878}, {"date": "2016-03-31", "users": 4842}, {"date": "2016-04-01", "users": 5130}, {"date": "2016-04-02", "users": 5365}, {"date": "2016-04-03", "users": 5413}, {"date": "2016-04-04", "users": 5164}, {"date": "2016-04-05", "users": 4840}, {"date": "2016-04-06", "users": 4836}, {"date": "2016-04-07", "users": 4874}, {"date": "2016-04-08", "users": 5099}, {"date": "2016-04-09", "users": 5345}, {"date": "2016-04-10", "users": 5309}, {"date": "2016-04-11", "users": 4883}, {"date": "2016-04-12", "users": 4865}, {"date": "2016-04-13", "users": 4824}, {"date": "2016-04-14", "users": 4841}, {"date": "2016-04-15", "users": 5177}, {"date": "2016-04-16", "users": 5355}, {"date": "2016-04-17", "users": 5321}, {"date": "2016-04-18", "users": 4859}, {"date": "2016-04-19", "users": 4850}, {"date": "2016-04-20", "users": 4645}, {"date": "2016-04-21", "users": 4647}, {"date": "2016-04-22", "users": 5039}, {"date": "2016-04-23", "users": 5352}, {"date": "2016-04-24", "users": 5289}, {"date": "2016-04-25", "users": 4798}, {"date": "2016-04-26", "users": 4842}, {"date": "2016-04-27", "users": 4875}, {"date": "2016-04-28", "users": 4840}, {"date": "2016-04-29", "users": 5143}, {"date": "2016-04-30", "users": 5362}, {"date": "2016-05-01", "users": 5312}, {"date": "2016-05-02", "users": 5226}, {"date": "2016-05-03", "users": 4838}, {"date": "2016-05-04", "users": 4862}, {"date": "2016-05-05", "users": 4871}, {"date": "2016-05-06", "users": 5091}, {"date": "2016-05-07", "users": 5305}, {"date": "2016-05-08", "users": 5348}, {"date": "2016-05-09", "users": 4865}, {"date": "2016-05-10", "users": 4900}, {"date": "2016-05-11", "users": 4925}, {"date": "2016-05-12", "users": 4902}, {"date": "2016-05-13", "users": 5216}, {"date": "2016-05-14", "users": 5462}, {"date": "2016-05-15", "users": 5391}, {"date": "2016-05-16", "users": 4983}, {"date": "2016-05-17", "users": 4983}, {"date": "2016-05-18", "users": 4958}, {"date": "2016-05-19", "users": 4929}, {"date": "2016-05-20", "users": 5030}, {"date": "2016-05-21", "users": 5476}, {"date": "2016-05-22", "users": 5353}, {"date": "2016-05-23", "users": 4959}, {"date": "2016-05-24", "users": 5011}, {"date": "2016-05-25", "users": 5006}, {"date": "2016-05-26", "users": 5007}, {"date": "2016-05-27", "users": 5248}, {"date": "2016-05-28", "users": 5447}, {"date": "2016-05-29", "users": 5392}, {"date": "2016-05-30", "users": 4992}, {"date": "2016-05-31", "users": 5071}, {"date": "2016-06-01", "users": 5072}, {"date": "2016-06-02", "users": 4958}, {"date": "2016-06-03", "users": 5209}, {"date": "2016-06-04", "users": 5391}, {"date": "2016-06-05", "users": 5357}, {"date": "2016-06-06", "users": 4540}, {"date": "2016-06-07", "users": 4445}, {"date": "2016-06-08", "users": 4801}, {"date": "2016-06-09", "users": 4956}, {"date": "2016-06-10", "users": 4995}, {"date": "2016-06-11", "users": 5004}, {"date": "2016-06-12", "users": 4871}, {"date": "2016-06-13", "users": 4769}, {"date": "2016-06-14", "users": 4776}, {"date": "2016-06-15", "users": 4752}, {"date": "2016-06-16", "users": 4777}, {"date": "2016-06-17", "users": 4972}, {"date": "2016-06-18", "users": 5075}, {"date": "2016-06-19", "users": 5050}, {"date": "2016-06-20", "users": 4787}, {"date": "2016-06-21", "users": 4780}, {"date": "2016-06-22", "users": 4795}, {"date": "2016-06-23", "users": 4836}, {"date": "2016-06-24", "users": 4926}, {"date": "2016-06-25", "users": 5072}, {"date": "2016-06-26", "users": 5084}, {"date": "2016-06-27", "users": 4850}, {"date": "2016-06-28", "users": 4893}, {"date": "2016-06-29", "users": 4959}, {"date": "2016-06-30", "users": 5028}, {"date": "2016-07-01", "users": 5142}, {"date": "2016-07-02", "users": 5190}, {"date": "2016-07-03", "users": 5209}, {"date": "2016-07-04", "users": 5145}, {"date": "2016-07-05", "users": 5103}, {"date": "2016-07-06", "users": 5104}, {"date": "2016-07-07", "users": 5139}, {"date": "2016-07-08", "users": 5248}, {"date": "2016-07-09", "users": 5194}, {"date": "2016-07-10", "users": 5199}, {"date": "2016-07-11", "users": 5158}, {"date": "2016-07-12", "users": 5145}, {"date": "2016-07-13", "users": 5192}, {"date": "2016-07-14", "users": 5186}, {"date": "2016-07-15", "users": 5196}, {"date": "2016-07-16", "users": 5160}, {"date": "2016-07-17", "users": 5206}, {"date": "2016-07-18", "users": 5127}, {"date": "2016-07-19", "users": 5173}, {"date": "2016-07-20", "users": 5161}, {"date": "2016-07-21", "users": 5107}, {"date": "2016-07-22", "users": 5165}, {"date": "2016-07-23", "users": 5131}, {"date": "2016-07-24", "users": 5149}, {"date": "2016-07-25", "users": 5111}, {"date": "2016-07-26", "users": 5136}, {"date": "2016-07-27", "users": 5143}, {"date": "2016-07-28", "users": 5139}, {"date": "2016-07-29", "users": 5052}, {"date": "2016-07-30", "users": 5077}, {"date": "2016-07-31", "users": 5077}, {"date": "2016-08-01", "users": 5156}, {"date": "2016-08-02", "users": 5132}, {"date": "2016-08-03", "users": 5121}, {"date": "2016-08-04", "users": 5073}, {"date": "2016-08-05", "users": 5102}, {"date": "2016-08-06", "users": 5097}, {"date": "2016-08-07", "users": 5159}, {"date": "2016-08-08", "users": 5150}, {"date": "2016-08-09", "users": 5136}, {"date": "2016-08-10", "users": 5107}, {"date": "2016-08-11", "users": 5065}, {"date": "2016-08-12", "users": 5080}, {"date": "2016-08-13", "users": 5091}, {"date": "2016-08-14", "users": 5100}, {"date": "2016-08-15", "users": 5049}, {"date": "2016-08-16", "users": 5057}, {"date": "2016-08-17", "users": 5052}, {"date": "2016-08-18", "users": 5082}, {"date": "2016-08-19", "users": 5049}, {"date": "2016-08-20", "users": 5063}, {"date": "2016-08-21", "users": 5058}, {"date": "2016-08-22", "users": 4961}, {"date": "2016-08-23", "users": 4943}, {"date": "2016-08-24", "users": 4931}, {"date": "2016-08-25", "users": 4911}, {"date": "2016-08-26", "users": 4935}, {"date": "2016-08-27", "users": 4997}, {"date": "2016-08-28", "users": 5021}, {"date": "2016-08-29", "users": 4945}, {"date": "2016-08-30", "users": 4910}, {"date": "2016-08-31", "users": 4806}, {"date": "2016-09-01", "users": 4560}, {"date": "2016-09-02", "users": 4738}, {"date": "2016-09-03", "users": 4970}, {"date": "2016-09-04", "users": 4924}, {"date": "2016-09-05", "users": 4539}, {"date": "2016-09-06", "users": 4435}, {"date": "2016-09-07", "users": 4125}, {"date": "2016-09-08", "users": 3865}, {"date": "2016-09-09", "users": 4202}, {"date": "2016-09-10", "users": 4534}, {"date": "2016-09-11", "users": 4545}, {"date": "2016-09-12", "users": 4134}, {"date": "2016-09-13", "users": 4176}, {"date": "2016-09-14", "users": 4530}, {"date": "2016-09-15", "users": 4676}, {"date": "2016-09-16", "users": 4670}, {"date": "2016-09-17", "users": 4682}, {"date": "2016-09-18", "users": 4454}, {"date": "2016-09-19", "users": 4248}, {"date": "2016-09-20", "users": 4185}, {"date": "2016-09-21", "users": 4209}, {"date": "2016-09-22", "users": 4216}, {"date": "2016-09-23", "users": 4468}, {"date": "2016-09-24", "users": 4758}, {"date": "2016-09-25", "users": 4712}, {"date": "2016-09-26", "users": 4298}, {"date": "2016-09-27", "users": 4300}, {"date": "2016-09-28", "users": 4256}, {"date": "2016-09-29", "users": 4254}, {"date": "2016-09-30", "users": 4614}, {"date": "2016-10-01", "users": 4900}, {"date": "2016-10-02", "users": 4821}, {"date": "2016-10-03", "users": 4657}, {"date": "2016-10-04", "users": 4644}, {"date": "2016-10-05", "users": 4635}, {"date": "2016-10-06", "users": 4640}, {"date": "2016-10-07", "users": 4601}, {"date": "2016-10-08", "users": 4341}, {"date": "2016-10-09", "users": 4394}, {"date": "2016-10-10", "users": 4235}, {"date": "2016-10-11", "users": 4199}, {"date": "2016-10-12", "users": 4248}, {"date": "2016-10-13", "users": 4255}, {"date": "2016-10-14", "users": 4499}, {"date": "2016-10-15", "users": 4765}, {"date": "2016-10-16", "users": 4694}, {"date": "2016-10-17", "users": 4209}, {"date": "2016-10-18", "users": 4231}, {"date": "2016-10-19", "users": 4202}, {"date": "2016-10-20", "users": 4279}, {"date": "2016-10-21", "users": 4512}, {"date": "2016-10-22", "users": 4772}, {"date": "2016-10-23", "users": 4683}, {"date": "2016-10-24", "users": 4231}, {"date": "2016-10-25", "users": 4246}, {"date": "2016-10-26", "users": 4263}, {"date": "2016-10-27", "users": 4241}, {"date": "2016-10-28", "users": 4596}, {"date": "2016-10-29", "users": 4766}, {"date": "2016-10-30", "users": 4844}, {"date": "2016-10-31", "users": 4455}, {"date": "2016-11-01", "users": 4450}, {"date": "2016-11-02", "users": 4481}, {"date": "2016-11-03", "users": 4390}, {"date": "2016-11-04", "users": 4670}, {"date": "2016-11-05", "users": 4888}, {"date": "2016-11-06", "users": 4783}, {"date": "2016-11-07", "users": 4337}, {"date": "2016-11-08", "users": 4332}, {"date": "2016-11-09", "users": 4270}, {"date": "2016-11-10", "users": 3893}, {"date": "2016-11-11", "users": 4075}, {"date": "2016-11-12", "users": 4368}, {"date": "2016-11-13", "users": 4466}, {"date": "2016-11-14", "users": 4060}, {"date": "2016-11-15", "users": 4082}, {"date": "2016-11-16", "users": 4080}, {"date": "2016-11-17", "users": 4103}, {"date": "2016-11-18", "users": 4350}, {"date": "2016-11-19", "users": 4598}, {"date": "2016-11-20", "users": 4530}, {"date": "2016-11-21", "users": 4155}, {"date": "2016-11-22", "users": 4154}, {"date": "2016-11-23", "users": 4221}, {"date": "2016-11-24", "users": 4164}, {"date": "2016-11-25", "users": 4453}, {"date": "2016-11-26", "users": 4625}, {"date": "2016-11-27", "users": 4604}, {"date": "2016-11-28", "users": 4161}, {"date": "2016-11-29", "users": 4148}, {"date": "2016-11-30", "users": 4220}, {"date": "2016-12-01", "users": 4324}, {"date": "2016-12-02", "users": 4530}, {"date": "2016-12-03", "users": 4815}, {"date": "2016-12-04", "users": 4686}, {"date": "2016-12-05", "users": 4300}, {"date": "2016-12-06", "users": 4331}, {"date": "2016-12-07", "users": 4327}, {"date": "2016-12-08", "users": 4258}, {"date": "2016-12-09", "users": 4507}, {"date": "2016-12-10", "users": 4705}, {"date": "2016-12-11", "users": 4680}, {"date": "2016-12-12", "users": 4273}, {"date": "2016-12-13", "users": 4348}, {"date": "2016-12-14", "users": 4297}, {"date": "2016-12-15", "users": 4302}, {"date": "2016-12-16", "users": 4518}, {"date": "2016-12-17", "users": 4700}, {"date": "2016-12-18", "users": 4660}, {"date": "2016-12-19", "users": 4347}, {"date": "2016-12-20", "users": 4345}, {"date": "2016-12-21", "users": 4391}, {"date": "2016-12-22", "users": 4393}, {"date": "2016-12-23", "users": 4602}, {"date": "2016-12-24", "users": 4745}, {"date": "2016-12-25", "users": 4709}, {"date": "2016-12-26", "users": 4399}, {"date": "2016-12-27", "users": 4421}, {"date": "2016-12-28", "users": 4436}, {"date": "2016-12-29", "users": 4493}, {"date": "2016-12-30", "users": 4669}, {"date": "2016-12-31", "users": 4873}], "gameCounts": {"account": 112792, "account_date_session": 1698974, "iap_purchase": 9909}};

window.PORTFOLIO_DOCUMENTS = {"assets/catalan-poster.pdf": {"title": "q,t-Catalan research poster", "pages": [{"image": "assets/documents/catalan-poster-1.webp", "width": 3600, "height": 2544}]}, "assets/frank-wolfe-review.pdf": {"title": "The Frank-Wolfe method", "pages": [{"image": "assets/documents/frank-wolfe-review-1.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/frank-wolfe-review-2.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/frank-wolfe-review-3.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/frank-wolfe-review-4.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/frank-wolfe-review-5.webp", "width": 1546, "height": 2000}]}, "assets/grammar-encoding.pdf": {"title": "Grammar encoding", "pages": [{"image": "assets/documents/grammar-encoding-1.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/grammar-encoding-2.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/grammar-encoding-3.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/grammar-encoding-4.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/grammar-encoding-5.webp", "width": 1546, "height": 2000}]}, "assets/nonlinear-optimization.pdf": {"title": "Nonlinear optimization", "pages": [{"image": "assets/documents/nonlinear-optimization-1.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/nonlinear-optimization-2.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/nonlinear-optimization-3.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/nonlinear-optimization-4.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/nonlinear-optimization-5.webp", "width": 1546, "height": 2000}, {"image": "assets/documents/nonlinear-optimization-6.webp", "width": 1546, "height": 2000}]}, "assets/sentiment-analysis.pdf": {"title": "Movie-review sentiment analysis", "pages": [{"image": "assets/documents/sentiment-analysis-1.webp", "width": 1415, "height": 2000}, {"image": "assets/documents/sentiment-analysis-2.webp", "width": 1415, "height": 2000}]}};

// Table 2: change in transfer log loss and paired 95% bootstrap intervals.
window.PROJECT_RESULTS.soccer = [
  ['England', -0.00282, -0.00545, -0.00031],
  ['France',  -0.00366, -0.00699, -0.00018],
  ['Germany', -0.00432, -0.00873, -0.00009],
  ['Italy',   -0.00086, -0.00443,  0.00240],
  ['Spain',   -0.00191, -0.00403,  0.00041]
];

// These three reports all use the same portrait page size.
for (const [slug, title, count] of [
  ['nonstochastic-control', 'On the Nonstochastic Control Problem', 11],
  ['soccer-xg', 'Learning Attacking Patterns That Transfer Across Soccer Leagues', 7],
  ['maize-irrigation', 'Irrigation Decisions with Incomplete Observations', 21]
]) {
  window.PORTFOLIO_DOCUMENTS[`assets/${slug}.pdf`] = {
    title,
    pages: Array.from({length: count}, (_, i) => ({
      image: `assets/documents/${slug}-${i + 1}.webp`, width: 1546, height: 2000
    }))
  };
}

window.PORTFOLIO_GRAMMARS = [
  {
    "name": "john_because.acg",
    "source": "signature abs =\n  S, NP, AP, N, Det : type;\n\n  john          : NP;\n  the_det       : N -> NP;\n  break_n       : N;\n\n  is_copula     : NP -> AP -> S;\n  sad_adj       : AP;\n\n  because_cl    : S -> S -> S;\n\n  start_intrans : NP -> S;\n  soon_aux      : S -> S;\nend\n\n\nsignature obj =\n  tree : type;\n\n  john_t, is_t, sad_t, because_t,\n  the_t, break_t, starts_t, soon_t : tree;\n\n  np_det_n     : tree -> tree -> tree;\n  ap_leaf      : tree -> tree;\n  s_copula     : tree -> tree -> tree;\n  s_start_np   : tree -> tree;\n  s_soon       : tree -> tree;\n  s_because    : tree -> tree -> tree;\nend\n\n\nlexicon L(abs) : obj =\n  S, NP, AP, N, Det := tree;\n\n  john          := john_t;\n  the_det       := lambda n. np_det_n the_t n;\n  break_n       := break_t;\n\n  sad_adj       := ap_leaf sad_t;\n\n  is_copula     := lambda np. lambda ap. s_copula np ap;\n\n  start_intrans := lambda np. s_start_np np;\n  soon_aux      := lambda s. s_soon s;\n\n  because_cl    := lambda s1. lambda s2. s_because s1 s2;\nend"
  },
  {
    "name": "test.acg",
    "source": "signature abs =\n  S : type;\n  s : S;\nend\n\nsignature obj =\n  str : type;\n  hello : str;\nend\n\nlexicon L(abs) : obj =\n  S := str;\n  s := hello;\nend"
  },
  {
    "name": "bob_runs.acg",
    "source": "signature abs =\n  S : type;\n  bob_runs : S;\nend\n\nsignature obj =\n  str : type;\n  bob_runs_str : str;\nend\n\nlexicon L(abs) : obj =\n  S := str;\n  bob_runs := bob_runs_str;\nend"
  }
];


'use strict';
