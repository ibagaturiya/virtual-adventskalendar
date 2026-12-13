// Recipes for the food wheel, in the same order as `food` in i18n.
// No fish or seafood anywhere (that includes fish sauce, Worcestershire,
// kimchi). For 2 people plus 2 lunch boxes.
import { lang } from "./i18n";

export type Recipe = { time: string; ingredients: string[]; steps: string[] };

const de: Recipe[] = [
  {
    time: "25 Min",
    ingredients: ["250 g Spaghetti", "1 Dose San-Marzano-Tomaten (400 g)", "2 Knoblauchzehen", "3 EL Olivenöl", "1 Prise Chili", "Basilikum, Salz", "Parmesan"],
    steps: [
      "Nudelwasser kräftig salzen und aufkochen.",
      "Knoblauch in Scheiben im Öl sanft goldgelb werden lassen, Chili dazu.",
      "Tomaten mit der Hand zerdrücken, dazugeben, 15 Min köcheln, salzen.",
      "Pasta 1 Min vor al dente abgießen, eine Tasse Nudelwasser aufheben.",
      "In der Soße fertig garen, mit etwas Nudelwasser binden. Basilikum und Parmesan drüber.",
    ],
  },
  {
    time: "40 Min",
    ingredients: ["250 g Halloumi", "1 Zucchini", "1 rote Paprika", "1 rote Zwiebel", "200 g Kirschtomaten", "3 EL Olivenöl", "1 TL Paprikapulver, 1 TL Oregano", "150 g Couscous", "1 Zitrone", "Petersilie oder Minze", "150 g Joghurt"],
    steps: [
      "Ofen auf 220 °C. Gemüse in grobe Stücke schneiden.",
      "Mit Öl, Gewürzen und Salz aufs Blech, 20 Min rösten.",
      "Halloumi in Scheiben dazulegen, 10–12 Min weiter, bis er goldbraun ist.",
      "Couscous mit 200 ml kochendem Salzwasser übergießen, 5 Min quellen lassen.",
      "Zitronenschale und -saft, einen Schuss Öl und Kräuter unterrühren. Mit Joghurt servieren.",
    ],
  },
  {
    time: "60 Min",
    ingredients: ["1 Aubergine", "1 Zucchini", "1 rote Paprika", "1 Zwiebel", "2 Knoblauchzehen", "1 Dose Tomaten", "Thymian, Olivenöl", "150 g Polenta", "600 ml Gemüsebrühe", "30 g Butter", "40 g Parmesan"],
    steps: [
      "Gemüse in Würfel schneiden.",
      "Zwiebel und Knoblauch in Öl anschwitzen, Aubergine und Paprika 8 Min braten, dann Zucchini.",
      "Tomaten und Thymian dazu, 25 Min offen schmoren, salzen.",
      "Polenta in die kochende Brühe einrühren, 10–15 Min unter Rühren köcheln.",
      "Butter und Parmesan unter die Polenta. Ratatouille obendrauf, Basilikum drüber.",
    ],
  },
  {
    time: "30 Min",
    ingredients: ["1 Zwiebel", "1 rote Paprika", "2 Knoblauchzehen", "1 TL Kreuzkümmel, 1 TL Paprikapulver", "1 Prise Chili", "1 Dose Tomaten", "4 Eier", "Feta", "Petersilie oder Koriander", "Brot"],
    steps: [
      "Zwiebel und Paprika in Öl 8 Min weich braten.",
      "Knoblauch und Gewürze 1 Min mitrösten.",
      "Tomaten dazu, 10 Min einkochen, salzen.",
      "Vier Mulden drücken, Eier hineinschlagen, Deckel drauf, 6–8 Min, bis das Eiweiß fest ist.",
      "Feta und Kräuter drüber, mit Brot servieren.",
    ],
  },
  {
    time: "40 Min",
    ingredients: ["400 g Hähnchenschenkel ohne Knochen", "2 EL Joghurt", "1 TL Kreuzkümmel, 1 TL Paprikapulver, ½ TL Zimt, ½ TL Kurkuma", "2 Knoblauchzehen", "1 Zitrone", "150 g Bulgur", "Gurke, Tomaten, rote Zwiebel", "Feta", "Joghurt mit Knoblauch als Soße"],
    steps: [
      "Hähnchen mit Joghurt, Gewürzen, Knoblauch, Zitronensaft und Salz mindestens 15 Min marinieren.",
      "Bulgur in 300 ml Salzwasser 10 Min köcheln, zugedeckt quellen lassen.",
      "Hähnchen bei 220 °C im Ofen oder in der Pfanne 15–20 Min bräunen, in Streifen schneiden.",
      "Gemüse würfeln.",
      "In Schalen: Bulgur, Hähnchen, Gemüse, Feta, Joghurtsoße.",
    ],
  },
  {
    time: "25 Min",
    ingredients: ["250 g Pasta", "2 Hähnchenbrustfilets", "4 EL Pesto", "150 g Kirschtomaten", "Parmesan", "Pinienkerne", "Rucola"],
    steps: [
      "Pasta kochen.",
      "Hähnchen salzen und pfeffern, 5–6 Min pro Seite braten, kurz ruhen lassen, in Streifen schneiden.",
      "Tomaten halbieren und kurz in der Pfanne schwenken.",
      "Pasta mit Pesto und einem Schuss Nudelwasser mischen.",
      "Hähnchen, Tomaten, Parmesan, Pinienkerne und Rucola drauf.",
    ],
  },
  {
    time: "60 Min",
    ingredients: ["400 g Rinderhack", "1 Zwiebel", "2 Knoblauchzehen", "1 rote Paprika", "2 TL Kreuzkümmel, 1 TL geräuchertes Paprikapulver, Chili", "2 EL Tomatenmark", "1 Dose Tomaten", "1 Dose schwarze Bohnen", "1 Dose Mais", "Reis", "Avocado, saure Sahne, Limette, Koriander"],
    steps: [
      "Hack scharf anbraten, Zwiebel, Knoblauch und Paprika dazu.",
      "Gewürze und Tomatenmark 1 Min mitrösten.",
      "Tomaten dazu, 30 Min leise köcheln. Ohne Worcestershire (enthält Sardellen).",
      "Bohnen und Mais 10 Min mitkochen. Reis kochen.",
      "Mit Avocado, saurer Sahne, Limette und Koriander servieren.",
    ],
  },
  {
    time: "40 Min",
    ingredients: ["200 g Reis", "400 g fester Tofu", "2 EL Sojasoße, 1 EL Speisestärke", "1 Karotte, 1 Zucchini", "200 g Spinat", "100 g Sojasprossen", "2 Eier", "Sesamöl, Sesam", "Soße: 2 EL Gochujang, 1 EL Sojasoße, 1 TL Honig, 1 TL Reisessig"],
    steps: [
      "Reis kochen.",
      "Tofu würfeln, mit Sojasoße und Stärke mischen, knusprig braten.",
      "Gemüse einzeln kurz in Sesamöl anbraten, Spinat zusammenfallen lassen, salzen.",
      "Spiegeleier braten, Soße verrühren (kein Kimchi, oft mit Fischsoße).",
      "In Schalen: Reis, Gemüse, Tofu, Ei, Soße und Sesam.",
    ],
  },
];

const en: Recipe[] = [
  {
    time: "25 min",
    ingredients: ["250 g spaghetti", "1 tin San Marzano tomatoes (400 g)", "2 garlic cloves", "3 tbsp olive oil", "1 pinch chili", "basil, salt", "parmesan"],
    steps: [
      "Bring well-salted pasta water to the boil.",
      "Gently turn sliced garlic golden in the oil, add the chili.",
      "Crush the tomatoes by hand, add them, simmer 15 min, salt.",
      "Drain the pasta 1 min before al dente, keeping a cup of pasta water.",
      "Finish it in the sauce, loosen with pasta water. Basil and parmesan on top.",
    ],
  },
  {
    time: "40 min",
    ingredients: ["250 g halloumi", "1 courgette", "1 red pepper", "1 red onion", "200 g cherry tomatoes", "3 tbsp olive oil", "1 tsp paprika, 1 tsp oregano", "150 g couscous", "1 lemon", "parsley or mint", "150 g yogurt"],
    steps: [
      "Oven to 220 °C. Cut the vegetables into chunks.",
      "Toss with oil, spices and salt on a tray, roast 20 min.",
      "Add sliced halloumi, roast 10–12 min more until golden.",
      "Pour 200 ml boiling salted water over the couscous, rest 5 min.",
      "Stir in lemon zest and juice, a splash of oil and herbs. Serve with yogurt.",
    ],
  },
  {
    time: "60 min",
    ingredients: ["1 aubergine", "1 courgette", "1 red pepper", "1 onion", "2 garlic cloves", "1 tin tomatoes", "thyme, olive oil", "150 g polenta", "600 ml vegetable stock", "30 g butter", "40 g parmesan"],
    steps: [
      "Dice the vegetables.",
      "Soften onion and garlic in oil, fry aubergine and pepper 8 min, then the courgette.",
      "Add tomatoes and thyme, stew uncovered 25 min, salt.",
      "Whisk the polenta into the boiling stock, simmer 10–15 min, stirring.",
      "Stir butter and parmesan into the polenta. Ratatouille on top, basil over it.",
    ],
  },
  {
    time: "30 min",
    ingredients: ["1 onion", "1 red pepper", "2 garlic cloves", "1 tsp cumin, 1 tsp paprika", "1 pinch chili", "1 tin tomatoes", "4 eggs", "feta", "parsley or coriander", "bread"],
    steps: [
      "Soften onion and pepper in oil, 8 min.",
      "Toast garlic and spices 1 min.",
      "Add the tomatoes, reduce 10 min, salt.",
      "Make four wells, crack in the eggs, cover, 6–8 min until the whites set.",
      "Feta and herbs on top, serve with bread.",
    ],
  },
  {
    time: "40 min",
    ingredients: ["400 g boneless chicken thighs", "2 tbsp yogurt", "1 tsp cumin, 1 tsp paprika, ½ tsp cinnamon, ½ tsp turmeric", "2 garlic cloves", "1 lemon", "150 g bulgur", "cucumber, tomatoes, red onion", "feta", "garlic yogurt sauce"],
    steps: [
      "Marinate the chicken in yogurt, spices, garlic, lemon juice and salt for at least 15 min.",
      "Simmer the bulgur in 300 ml salted water 10 min, cover and rest.",
      "Brown the chicken at 220 °C in the oven or in a pan, 15–20 min, slice.",
      "Dice the vegetables.",
      "In bowls: bulgur, chicken, vegetables, feta, yogurt sauce.",
    ],
  },
  {
    time: "25 min",
    ingredients: ["250 g pasta", "2 chicken breasts", "4 tbsp pesto", "150 g cherry tomatoes", "parmesan", "pine nuts", "rocket"],
    steps: [
      "Cook the pasta.",
      "Season the chicken, fry 5–6 min per side, rest, slice.",
      "Halve the tomatoes and toss them briefly in the pan.",
      "Mix the pasta with pesto and a splash of pasta water.",
      "Top with chicken, tomatoes, parmesan, pine nuts and rocket.",
    ],
  },
  {
    time: "60 min",
    ingredients: ["400 g minced beef", "1 onion", "2 garlic cloves", "1 red pepper", "2 tsp cumin, 1 tsp smoked paprika, chili", "2 tbsp tomato paste", "1 tin tomatoes", "1 tin black beans", "1 tin corn", "rice", "avocado, sour cream, lime, coriander"],
    steps: [
      "Brown the beef hard, add onion, garlic and pepper.",
      "Toast spices and tomato paste 1 min.",
      "Add the tomatoes, simmer gently 30 min. No Worcestershire (it has anchovies).",
      "Add beans and corn for 10 min. Cook the rice.",
      "Serve with avocado, sour cream, lime and coriander.",
    ],
  },
  {
    time: "40 min",
    ingredients: ["200 g rice", "400 g firm tofu", "2 tbsp soy sauce, 1 tbsp cornflour", "1 carrot, 1 courgette", "200 g spinach", "100 g bean sprouts", "2 eggs", "sesame oil, sesame seeds", "Sauce: 2 tbsp gochujang, 1 tbsp soy sauce, 1 tsp honey, 1 tsp rice vinegar"],
    steps: [
      "Cook the rice.",
      "Cube the tofu, toss with soy sauce and cornflour, fry until crisp.",
      "Fry each vegetable briefly in sesame oil, wilt the spinach, salt.",
      "Fry the eggs, stir the sauce together (no kimchi, it often has fish sauce).",
      "In bowls: rice, vegetables, tofu, egg, sauce and sesame.",
    ],
  },
];

// German-speaking languages get German, everyone else English for now.
export const recipe = (i: number) => (lang === "de" || lang === "gsw" ? de : en)[i];
