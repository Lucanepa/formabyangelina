import type { Plan } from './types'

/**
 * Glute recomposition — 12-week plan, served at /glute_reconstruction.
 * Edit the copy here; keep `de` and `en` in step (same sections, same rows).
 */
export const gluteReconstruction: Plan = {
  slug: 'glute_reconstruction',
  content: {
    en: {
      eyebrow: '12-week plan · 3 sessions a week',
      title: 'Glute recomposition',
      summary:
        'Fuller upper and outer glutes, gradual fat loss, no deliberate thigh growth. Built for an experienced lifter: 3–5 years of training, 60–65 kg.',
      stats: [
        { label: 'Protein', value: '110–140 g' },
        { label: 'Fat', value: '50–65 g' },
        { label: 'Calories', value: '5–10% below maintenance' },
        { label: 'Training', value: '24 sets a week' },
        { label: 'Steps', value: 'One fixed daily target' },
        { label: 'Sleep', value: '7–9 h' },
      ],
      sections: [
        {
          id: 'priorities',
          title: 'Priorities',
          blocks: [
            {
              kind: 'list',
              ordered: true,
              items: [
                'Grow the upper and outer glutes.',
                'Keep the glute projection you already have.',
                'Lose body fat gradually.',
                'Maintain leg muscle without pushing quad growth.',
                'A smaller-looking waist through gradual recomposition.',
              ],
            },
            {
              kind: 'note',
              text: 'After 3–5 years of training, muscle gain in a calorie deficit is slow. A small deficit, good recovery and steady progression give both goals the best chance. Expect subtle changes over 12 weeks.',
            },
          ],
        },
        {
          id: 'nutrition',
          title: 'Nutrition targets',
          blocks: [
            {
              kind: 'table',
              head: ['Target', 'Per day'],
              rows: [
                [
                  'Calories',
                  'Your measured maintenance minus 5–10%. Never more than 300–500 kcal below maintenance, and not below roughly 1,700 kcal.',
                ],
                ['Protein', '110–140 g (1.8–2.2 g per kg), spread over 3–5 meals of 20–35 g'],
                ['Fat', '50–65 g, at least 20% of calories'],
                ['Carbohydrates', 'The remaining calories; keep some around training'],
                ['Water', 'About 2–2.5 L, more on active days'],
                [
                  'Creatine (optional)',
                  '3–5 g creatine monohydrate. Start before the first measurements, as it adds some water weight.',
                ],
                ['Rate of loss', 'At most 0.25–0.5% of body weight per week'],
              ],
            },
            { kind: 'heading', text: 'Find your maintenance first' },
            {
              kind: 'list',
              ordered: true,
              items: [
                'Log what you eat and weigh yourself every morning for 2–4 weeks.',
                'If your weekly average weight holds steady, your average intake is your maintenance.',
                'Eat 5–10% below that.',
                'Judge progress on 3–4 weeks of weekly averages, and compare the same phase of your cycle.',
              ],
            },
            {
              kind: 'note',
              text: 'Run the deficit for 8–12 weeks, then return to maintenance. If your cycle runs longer than 35 days or you miss a period, go back to maintenance and see a doctor.',
            },
          ],
        },
        {
          id: 'example-day',
          title: 'Example day',
          blocks: [
            {
              kind: 'meals',
              meals: [
                { name: 'Breakfast', items: ['Greek yoghurt', 'Oats', 'Blueberries', 'Chia seeds', 'Two eggs'] },
                { name: 'Lunch', items: ['Chicken breast', 'Rice', 'Broccoli', 'Avocado'] },
                { name: 'Pre-workout snack', items: ['Protein shake', 'Banana', 'Small serving of almond butter'] },
                { name: 'Dinner', items: ['Salmon', 'Sweet potato', 'Green vegetables', 'Olive oil'] },
              ],
            },
            {
              kind: 'note',
              text: 'Meal ideas, not a fixed prescription. Adjust portions to your targets, and measure the avocado, almond butter and olive oil: this day runs high in fat.',
            },
          ],
        },
        {
          id: 'training',
          title: 'Weekly programme',
          lead: '24 working sets a week: 14 for hip extension, 10 for abduction.',
          blocks: [
            {
              kind: 'days',
              head: ['Exercise', 'Sets × reps', 'Reps in reserve', 'Rest'],
              days: [
                {
                  day: 'Monday',
                  rows: [
                    ['Barbell hip thrust', '4 × 8–10', '1–2', '2–3 min'],
                    ['Standing cable hip abduction', '3 × 8–12 per side', '0–1', '1–2 min'],
                    ['Cable kickback', '2 × 10–15 per side', '0–1', '1–2 min'],
                  ],
                },
                {
                  day: 'Wednesday',
                  rows: [
                    ['45° back extension, glute-biased', '3 × 10–15', '1–2', '2–3 min'],
                    ['Seated hip abduction, leaning forward', '3 × 12–20', '0–1', '1–2 min'],
                    ['Seated hip abduction, upright', '2 × 12–20', '0–1', '1–2 min'],
                  ],
                },
                {
                  day: 'Saturday',
                  rows: [
                    ['Romanian deadlift', '3 × 8–12', '1–2', '2–3 min'],
                    ['Cable diagonal kickback', '2 × 10–15 per side', '0–1', '1–2 min'],
                    ['Standing cable hip abduction', '2 × 8–12 per side', '0–1', '1–2 min'],
                  ],
                },
              ],
            },
            {
              kind: 'note',
              text: 'Reps in reserve is how many more reps you could have done. On abductions and kickbacks, 0–1 means the last rep is close to all you have.',
            },
            {
              kind: 'list',
              items: [
                'If you would rather avoid hamstring growth, swap the Romanian deadlift for a hip thrust at 3 × 10–12.',
                'If this is your only training, add 2–3 weekly sets each of one push, one pull and one leg press or squat at your current loads, to maintain the rest of your body.',
              ],
            },
            { kind: 'heading', text: 'Technique' },
            {
              kind: 'list',
              items: [
                'Hip thrust: pause at the top and avoid overextending the lower back.',
                'Back extension: lower into full hip flexion.',
                'Hip abduction: controlled range, no momentum. On the cable, keep your pelvis still.',
                'Kickbacks: avoid rotating your hips.',
              ],
            },
          ],
        },
        {
          id: 'progression',
          title: 'Progression over 12 weeks',
          lead: 'Keep the load until every set reaches the top of the rep range at the target effort. Then add the smallest increment and start again at the bottom of the range.',
          blocks: [
            {
              kind: 'table',
              head: ['Weeks', 'Focus'],
              rows: [
                [
                  '1–2',
                  'Calibrate your loads. Take the last set of each abduction and kickback to true failure once, to learn what 0–1 reps in reserve feels like. Record starting measurements and photos.',
                ],
                ['3–7', 'Progress with the rule above, at the same number of sets.'],
                [
                  '8–11',
                  'If hip thrust and back extension are still improving, add one set to one or two hip-extension lifts. Leave abduction sets as they are.',
                ],
                ['12', 'Evaluate: photos, measurements, strength.'],
              ],
            },
            {
              kind: 'list',
              items: [
                'If a lift stalls for 2–3 weeks, check your effort first, then change the variant.',
                'No scheduled deload. Take one half-volume week only if reps on the main lifts drop in two sessions in a row.',
              ],
            },
          ],
        },
        {
          id: 'cardio',
          title: 'Cardio and steps',
          blocks: [
            {
              kind: 'table',
              head: ['Activity', 'Dose'],
              rows: [
                [
                  'Walking',
                  'One fixed daily step target between 7,000 and 10,000, as a weekly average. Set it from what you walk now.',
                ],
                [
                  'Incline treadmill',
                  '2 × 20 min a week, on non-lifting days or at least 2–3 hours away from lifting',
                ],
                ['Cycling (optional)', '1 × 15–20 min a week'],
              ],
            },
            {
              kind: 'note',
              text: 'Moderate cardio is chosen to protect recovery, not because it burns fat better. Fat loss cannot be targeted at the stomach or thighs.',
            },
          ],
        },
        {
          id: 'recovery',
          title: 'Sleep and recovery',
          blocks: [
            {
              kind: 'list',
              items: [
                'Sleep: 7–9 hours in bed each night.',
                'Alcohol: no heavy drinking after training.',
                'Stress: in a stressful or short-sleep week, hold your loads. A stall in such a week points to recovery, not to the programme.',
              ],
            },
          ],
        },
        {
          id: 'tracking',
          title: 'Tracking',
          blocks: [
            {
              kind: 'table',
              head: ['Measure', 'How', 'How often'],
              rows: [
                [
                  'Body weight',
                  'In the morning, after the toilet. Compare weekly averages only.',
                  'Daily, or at least 3–4 times a week',
                ],
                [
                  'Waist, hip, mid-thigh',
                  'Same spot, relaxed, at the end of a normal exhale. Average 2–3 readings.',
                  'Every 2 weeks, same phase of your cycle',
                ],
                [
                  'Photos',
                  'Same light, distance, clothing and time of day. Not after training.',
                  'Weeks 0, 4, 8, 12',
                ],
                [
                  'Strength',
                  'Reps at a fixed load with the same technique: hip thrust, Romanian deadlift, cable abduction.',
                  'Every session',
                ],
                ['Steps, sleep, cycle', 'Weekly averages. Note the start of each period.', 'Ongoing'],
              ],
            },
            { kind: 'heading', text: 'Checkpoints at weeks 4, 8 and 12' },
            {
              kind: 'list',
              items: [
                'Continue if your lifts go up and your waist or weight is flat to down.',
                'If lifts stall for 3–4 weeks with sleep and protein in order, move to maintenance calories. Do not deepen the deficit.',
                'Your hip measurement can shrink while your glutes grow, because fat is lost there too. Judge on waist, strength and photos together.',
                'After week 12, if your waist is down and your lifts are up, run the next block at maintenance or a small surplus.',
              ],
            },
          ],
        },
      ],
      disclaimer:
        'General training and nutrition information, not medical advice. Talk to a doctor before changing your diet or training if you have a medical condition, are pregnant or have a history of disordered eating.',
    },

    de: {
      eyebrow: '12-Wochen-Plan · 3 Einheiten pro Woche',
      title: 'Glute-Rekomposition',
      summary:
        'Vollere obere und äussere Gesässmuskulatur, langsamer Fettabbau, kein gezielter Aufbau der Oberschenkel. Ausgelegt auf eine erfahrene Trainierende: 3–5 Jahre Training, 60–65 kg.',
      stats: [
        { label: 'Protein', value: '110–140 g' },
        { label: 'Fett', value: '50–65 g' },
        { label: 'Kalorien', value: '5–10 % unter Erhaltung' },
        { label: 'Training', value: '24 Sätze pro Woche' },
        { label: 'Schritte', value: 'Ein fixes Tagesziel' },
        { label: 'Schlaf', value: '7–9 Std.' },
      ],
      sections: [
        {
          id: 'priorities',
          title: 'Prioritäten',
          blocks: [
            {
              kind: 'list',
              ordered: true,
              items: [
                'Obere und äussere Gesässmuskulatur aufbauen.',
                'Die vorhandene Projektion des Gesässes erhalten.',
                'Körperfett langsam reduzieren.',
                'Beinmuskulatur erhalten, ohne den Quadrizeps gezielt aufzubauen.',
                'Eine optisch schmalere Taille durch schrittweise Rekomposition.',
              ],
            },
            {
              kind: 'note',
              text: 'Nach 3–5 Jahren Training geht Muskelaufbau im Kaloriendefizit langsam. Ein kleines Defizit, gute Erholung und stetige Steigerung geben beiden Zielen die beste Chance. Rechne in 12 Wochen mit feinen Veränderungen.',
            },
          ],
        },
        {
          id: 'nutrition',
          title: 'Ernährungsziele',
          blocks: [
            {
              kind: 'table',
              head: ['Ziel', 'Pro Tag'],
              rows: [
                [
                  'Kalorien',
                  'Dein gemessener Erhaltungsbedarf minus 5–10 %. Nie mehr als 300–500 kcal unter dem Erhaltungsbedarf und nicht unter rund 1700 kcal.',
                ],
                ['Protein', '110–140 g (1,8–2,2 g pro kg), verteilt auf 3–5 Mahlzeiten mit je 20–35 g'],
                ['Fett', '50–65 g, mindestens 20 % der Kalorien'],
                ['Kohlenhydrate', 'Die restlichen Kalorien; einen Teil davon rund ums Training'],
                ['Wasser', 'Etwa 2–2,5 l, an aktiven Tagen mehr'],
                [
                  'Kreatin (optional)',
                  '3–5 g Kreatin-Monohydrat. Beginne vor den ersten Messungen, da es etwas Wassergewicht bringt.',
                ],
                ['Abnahmetempo', 'Höchstens 0,25–0,5 % des Körpergewichts pro Woche'],
              ],
            },
            { kind: 'heading', text: 'Zuerst den Erhaltungsbedarf bestimmen' },
            {
              kind: 'list',
              ordered: true,
              items: [
                'Notiere 2–4 Wochen lang, was du isst, und wiege dich jeden Morgen.',
                'Bleibt dein Wochendurchschnitt stabil, entspricht deine durchschnittliche Zufuhr deinem Erhaltungsbedarf.',
                'Iss 5–10 % darunter.',
                'Beurteile den Verlauf anhand von 3–4 Wochen Wochendurchschnitten und vergleiche dieselbe Zyklusphase.',
              ],
            },
            {
              kind: 'note',
              text: 'Halte das Defizit 8–12 Wochen und kehre dann zum Erhaltungsbedarf zurück. Dauert dein Zyklus länger als 35 Tage oder bleibt eine Periode aus, geh zurück auf Erhaltung und lass es ärztlich abklären.',
            },
          ],
        },
        {
          id: 'example-day',
          title: 'Beispieltag',
          blocks: [
            {
              kind: 'meals',
              meals: [
                {
                  name: 'Frühstück',
                  items: ['Griechischer Joghurt', 'Haferflocken', 'Heidelbeeren', 'Chiasamen', 'Zwei Eier'],
                },
                { name: 'Mittagessen', items: ['Pouletbrust', 'Reis', 'Brokkoli', 'Avocado'] },
                { name: 'Snack vor dem Training', items: ['Proteinshake', 'Banane', 'Kleine Portion Mandelmus'] },
                { name: 'Abendessen', items: ['Lachs', 'Süsskartoffel', 'Grünes Gemüse', 'Olivenöl'] },
              ],
            },
            {
              kind: 'note',
              text: 'Ideen für Mahlzeiten, keine feste Vorgabe. Passe die Portionen an deine Ziele an und wiege Avocado, Mandelmus und Olivenöl ab: Dieser Tag ist eher fettreich.',
            },
          ],
        },
        {
          id: 'training',
          title: 'Wochenprogramm',
          lead: '24 Arbeitssätze pro Woche: 14 für die Hüftstreckung, 10 für die Abduktion.',
          blocks: [
            {
              kind: 'days',
              head: ['Übung', 'Sätze × Wdh.', 'Wdh. in Reserve', 'Pause'],
              days: [
                {
                  day: 'Montag',
                  rows: [
                    ['Hip Thrust mit Langhantel', '4 × 8–10', '1–2', '2–3 Min.'],
                    ['Hüftabduktion am Kabel, stehend', '3 × 8–12 pro Seite', '0–1', '1–2 Min.'],
                    ['Kickback am Kabel', '2 × 10–15 pro Seite', '0–1', '1–2 Min.'],
                  ],
                },
                {
                  day: 'Mittwoch',
                  rows: [
                    ['45°-Rückenstrecker, Fokus Gesäss', '3 × 10–15', '1–2', '2–3 Min.'],
                    ['Abduktionsmaschine, vorgebeugt', '3 × 12–20', '0–1', '1–2 Min.'],
                    ['Abduktionsmaschine, aufrecht', '2 × 12–20', '0–1', '1–2 Min.'],
                  ],
                },
                {
                  day: 'Samstag',
                  rows: [
                    ['Rumänisches Kreuzheben', '3 × 8–12', '1–2', '2–3 Min.'],
                    ['Diagonaler Kickback am Kabel', '2 × 10–15 pro Seite', '0–1', '1–2 Min.'],
                    ['Hüftabduktion am Kabel, stehend', '2 × 8–12 pro Seite', '0–1', '1–2 Min.'],
                  ],
                },
              ],
            },
            {
              kind: 'note',
              text: 'Wiederholungen in Reserve: so viele Wiederholungen hättest du noch geschafft. Bei Abduktion und Kickbacks heisst 0–1, dass die letzte Wiederholung fast alles ist, was geht.',
            },
            {
              kind: 'list',
              items: [
                'Möchtest du keinen Aufbau der hinteren Oberschenkel, ersetze das rumänische Kreuzheben durch Hip Thrust mit 3 × 10–12.',
                'Ist das dein einziges Training, ergänze pro Woche je 2–3 Sätze einer Druckübung, einer Zugübung und Beinpresse oder Kniebeuge mit deinen aktuellen Gewichten, um den restlichen Körper zu erhalten.',
              ],
            },
            { kind: 'heading', text: 'Technik' },
            {
              kind: 'list',
              items: [
                'Hip Thrust: oben kurz halten, den unteren Rücken nicht überstrecken.',
                'Rückenstrecker: bis in die volle Hüftbeugung absenken.',
                'Hüftabduktion: kontrollierter Bewegungsumfang, kein Schwung. Am Kabel das Becken ruhig halten.',
                'Kickbacks: die Hüfte nicht mitdrehen.',
              ],
            },
          ],
        },
        {
          id: 'progression',
          title: 'Steigerung über 12 Wochen',
          lead: 'Bleib beim Gewicht, bis jeder Satz das obere Ende des Wiederholungsbereichs bei der vorgegebenen Anstrengung erreicht. Dann erhöhe um den kleinsten Schritt und beginne wieder am unteren Ende.',
          blocks: [
            {
              kind: 'table',
              head: ['Wochen', 'Schwerpunkt'],
              rows: [
                [
                  '1–2',
                  'Gewichte einstellen. Führe den letzten Satz jeder Abduktion und jedes Kickbacks einmal bis zum echten Muskelversagen aus, um zu spüren, wie sich 0–1 Wiederholungen in Reserve anfühlen. Ausgangsmasse und Fotos festhalten.',
                ],
                ['3–7', 'Mit der Regel oben steigern, bei gleicher Satzzahl.'],
                [
                  '8–11',
                  'Verbessern sich Hip Thrust und Rückenstrecker weiter, ergänze einen Satz bei einer oder zwei Hüftstreck-Übungen. Die Abduktionssätze bleiben gleich.',
                ],
                ['12', 'Auswerten: Fotos, Masse, Kraft.'],
              ],
            },
            {
              kind: 'list',
              items: [
                'Stagniert eine Übung 2–3 Wochen, prüfe zuerst die Anstrengung und wechsle dann die Variante.',
                'Kein fest geplanter Deload. Lege eine Woche mit halbem Umfang nur ein, wenn die Wiederholungen bei den Hauptübungen in zwei Einheiten hintereinander sinken.',
              ],
            },
          ],
        },
        {
          id: 'cardio',
          title: 'Cardio und Schritte',
          blocks: [
            {
              kind: 'table',
              head: ['Aktivität', 'Umfang'],
              rows: [
                [
                  'Gehen',
                  'Ein fixes Tagesziel zwischen 7000 und 10 000 Schritten, als Wochendurchschnitt. Leite es von deinem jetzigen Pensum ab.',
                ],
                [
                  'Laufband mit Steigung',
                  '2 × 20 Min. pro Woche, an trainingsfreien Tagen oder mit mindestens 2–3 Stunden Abstand zum Krafttraining',
                ],
                ['Velo (optional)', '1 × 15–20 Min. pro Woche'],
              ],
            },
            {
              kind: 'note',
              text: 'Moderates Cardio schont die Erholung; es verbrennt nicht besser Fett. Fettabbau lässt sich nicht gezielt auf Bauch oder Oberschenkel lenken.',
            },
          ],
        },
        {
          id: 'recovery',
          title: 'Schlaf und Erholung',
          blocks: [
            {
              kind: 'list',
              items: [
                'Schlaf: jede Nacht 7–9 Stunden im Bett.',
                'Alkohol: nach dem Training nicht viel trinken.',
                'Stress: in einer stressigen Woche oder bei wenig Schlaf die Gewichte halten. Eine Stagnation in so einer Woche spricht für fehlende Erholung, nicht gegen das Programm.',
              ],
            },
          ],
        },
        {
          id: 'tracking',
          title: 'Verlauf messen',
          blocks: [
            {
              kind: 'table',
              head: ['Messgrösse', 'Wie', 'Wie oft'],
              rows: [
                [
                  'Körpergewicht',
                  'Morgens nach der Toilette. Nur Wochendurchschnitte vergleichen.',
                  'Täglich oder mindestens 3–4 Mal pro Woche',
                ],
                [
                  'Taille, Hüfte, Oberschenkelmitte',
                  'Gleiche Stelle, entspannt, am Ende einer normalen Ausatmung. Durchschnitt aus 2–3 Messungen.',
                  'Alle 2 Wochen, in derselben Zyklusphase',
                ],
                [
                  'Fotos',
                  'Gleiches Licht, gleicher Abstand, gleiche Kleidung und Tageszeit. Nicht nach dem Training.',
                  'Wochen 0, 4, 8, 12',
                ],
                [
                  'Kraft',
                  'Wiederholungen bei festem Gewicht und gleicher Technik: Hip Thrust, rumänisches Kreuzheben, Abduktion am Kabel.',
                  'Jede Einheit',
                ],
                ['Schritte, Schlaf, Zyklus', 'Wochendurchschnitte. Beginn jeder Periode notieren.', 'Laufend'],
              ],
            },
            { kind: 'heading', text: 'Zwischenstand in Woche 4, 8 und 12' },
            {
              kind: 'list',
              items: [
                'Weitermachen, wenn die Kraftwerte steigen und Taille oder Gewicht gleich bleiben oder sinken.',
                'Stagnieren die Kraftwerte 3–4 Wochen, obwohl Schlaf und Protein stimmen, wechsle auf Erhaltungskalorien. Das Defizit nicht vergrössern.',
                'Der Hüftumfang kann sinken, während das Gesäss wächst, weil auch dort Fett verloren geht. Beurteile Taille, Kraft und Fotos zusammen.',
                'Ist nach Woche 12 die Taille schmaler und die Kraft höher, plane den nächsten Block mit Erhaltungskalorien oder einem kleinen Überschuss.',
              ],
            },
          ],
        },
      ],
      disclaimer:
        'Allgemeine Trainings- und Ernährungsinformationen, keine medizinische Beratung. Sprich mit einer Ärztin oder einem Arzt, bevor du Ernährung oder Training umstellst, wenn du eine Erkrankung hast, schwanger bist oder eine Essstörung hattest.',
    },
  },
}
