import type { Plan } from './types'

/**
 * Glute growth phase — 12-week plan, served at /glute_reconstruction.
 * Edit the copy here; keep `de` and `en` in step (same sections, same rows).
 */
export const gluteReconstruction: Plan = {
  slug: 'glute_reconstruction',
  content: {
    en: {
      eyebrow: '12-week growth phase · 4 sessions a week',
      title: 'Glute growth phase',
      summary:
        'Fuller upper and outer glutes, more overall size and a higher, rounder shape, while keeping the existing lower-glute volume and the thighs slim.',
      stats: [
        { label: 'Calories', value: 'Maintenance' },
        { label: 'Protein', value: '110–130 g' },
        { label: 'Fat', value: '50–65 g' },
        { label: 'Training', value: '22 sets a week' },
        { label: 'Hip thrust', value: '2× a week' },
        { label: 'Sleep', value: '7–9 h' },
      ],
      sections: [
        {
          id: 'priorities',
          title: 'Priorities',
          blocks: [
            {
              kind: 'table',
              head: ['Area', 'Priority'],
              rows: [
                ['Upper gluteus maximus: fullness just below the lower back', 'Very high'],
                ['Gluteus medius: upper-outer fullness for a rounder shape', 'Very high'],
                ['Overall size and projection', 'High'],
                ['Lower glutes', 'Maintain'],
                ['Thighs', 'Keep slim: no extra thigh work'],
              ],
            },
            {
              kind: 'note',
              text: 'Training changes the muscle, not the skeleton: it cannot move muscle attachments, change the pelvis or raise the crease under the glutes. Expect a first visible change after 12 weeks and a clear change in shape over 6–12 months.',
            },
          ],
        },
        {
          id: 'nutrition',
          title: 'Nutrition targets',
          lead: 'Growth comes first in this phase, so there is no calorie deficit. A deficit slows muscle gain even when strength still goes up.',
          blocks: [
            {
              kind: 'table',
              head: ['Target', 'Per day'],
              rows: [
                ['Calories', 'Maintenance: the intake at which your weekly average weight holds steady'],
                [
                  'If progress stalls',
                  'Add 100–150 kcal a day, if you are fine with gaining weight slowly',
                ],
                ['Protein', '110–130 g, spread over 3–5 meals of 20–35 g'],
                ['Fat', '50–65 g, adjusted to total calories'],
                ['Carbohydrates', 'The remaining calories; keep some around training'],
                ['Water', 'About 2–2.5 L, more on active days'],
                ['Creatine (optional)', '3–5 g creatine monohydrate'],
              ],
            },
            { kind: 'heading', text: 'Find your maintenance' },
            {
              kind: 'list',
              ordered: true,
              items: [
                'Log what you eat and weigh yourself every morning for 2–3 weeks.',
                'If your weekly average weight holds steady, your average intake is your maintenance.',
                'Compare weeks in the same phase of your cycle: water shifts the scale around your period.',
              ],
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
          lead: '22 working sets a week over 4 days: 12 for hip extension, 10 for abduction. Friday to Sunday are three days in a row, so Saturday stays light and the heavy hip thrust sits on Wednesday.',
          blocks: [
            {
              kind: 'days',
              head: ['Exercise', 'Sets × reps', 'Reps in reserve', 'Rest'],
              days: [
                {
                  day: 'Wednesday · Heavy: projection and upper fullness',
                  rows: [
                    ['Heavy barbell hip thrust', '4 × 6–10', '1–2', '2–3 min'],
                    ['Standing cable hip abduction', '3 × 10–15 per side', '0–1', '1–2 min'],
                  ],
                },
                {
                  day: 'Friday · Overall size under stretch',
                  rows: [
                    ['Romanian deadlift', '2 × 8–12', '1–2', '2–3 min'],
                    ['45° back extension, glute-focused', '2 × 10–15', '1–2', '2–3 min'],
                    ['Seated hip abduction, leaning forward', '2 × 12–20', '0–1', '1–2 min'],
                  ],
                },
                {
                  day: 'Saturday · Light: upper and outer roundness',
                  rows: [
                    ['Seated hip abduction, upright', '2 × 12–20', '0–1', '1–2 min'],
                    ['Diagonal cable kickback', '2 × 12–15 per side', '0–1', '1–2 min'],
                  ],
                },
                {
                  day: 'Sunday · Size and shape',
                  rows: [
                    ['Moderate-weight hip thrust', '2 × 10–15', '1–2', '2–3 min'],
                    ['Standing cable hip abduction', '3 × 10–15 per side', '0–1', '1–2 min'],
                  ],
                },
              ],
            },
            {
              kind: 'note',
              text: 'Reps in reserve is how many more good reps you could have done. Hip thrust, Romanian deadlift and back extension stop 1–2 reps short. Abductions and kickbacks go to 0–1: at 12–20 reps most people stop well before they think, and these exercises cost little recovery.',
            },
            {
              kind: 'list',
              items: [
                'If you are already progressing and recovering well on 24 sets a week, there is no need to cut back to 22.',
                'If Sunday\'s hip thrust suffers after Friday and Saturday, move Saturday\'s sets to Wednesday.',
                'In a week with a Tuesday afternoon session, do Saturday\'s session on Tuesday and rest on Saturday. Do not add sets.',
                'Bulgarian split squats are optional: they grow the glutes and the thighs. Leave them out to keep the thighs slim.',
                'If this is your only training, add 2–3 weekly sets each of one push, one pull and one leg press or squat at your current loads, to maintain the rest of your body.',
              ],
            },
            { kind: 'heading', text: 'Technique' },
            {
              kind: 'list',
              items: [
                'Hip thrust: pause briefly at the top and finish the hip extension without arching the lower back.',
                'Cable abduction: keep the pelvis still, no swinging, and control the way back.',
                'Seated abduction: leaning the torso forward shifts work toward the upper glutes; sitting upright toward the outer hip.',
                'Romanian deadlift: push the hips back and keep a controlled stretch.',
                'Back extension: move through the hips, not by over-arching the lower back.',
              ],
            },
          ],
        },
        {
          id: 'progression',
          title: 'Progression over 12 weeks',
          lead: 'Keep the load until every set reaches the top of the rep range. Then add the smallest increment and start again at the bottom of the range. Push the abductions as seriously as the hip thrusts.',
          blocks: [
            {
              kind: 'table',
              head: ['Weeks', 'Focus'],
              rows: [
                [
                  '1–2',
                  'Set your working weights and record your starting photos, measurements and lifts.',
                ],
                ['3–11', 'Progress with the rule above, at the same number of sets.'],
                ['12', 'Reassess: photos, measurements, strength and body weight.'],
              ],
            },
            {
              kind: 'list',
              items: [
                'If a lift stalls for 2–3 weeks, check your effort, sleep and food first, then change the variant.',
                'Take one half-volume week only if reps on the main lifts drop in two sessions in a row.',
                'Every 3–4 weeks, take the last set of the heavy hip thrust to failure, on a Smith machine or with a spotter. It shows how close 1–2 reps in reserve really is. Keep the other heavy sets 1–2 reps short.',
              ],
            },
            { kind: 'heading', text: 'Avoid' },
            {
              kind: 'list',
              items: [
                'Going above 24 sets a week without a clear reason.',
                'Piling up kickback variations.',
                'Cutting calories hard while trying to grow.',
                'Trying to fix a pelvic tilt that has not been assessed in person.',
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
                ['Walking', 'Keep your usual daily steps steady, so your maintenance stays the same'],
                [
                  'Incline treadmill (optional)',
                  'Up to 2 × 20 min a week, on days without lifting (Monday, Thursday, or Tuesday when there is no session), or at least 2–3 hours away from lifting',
                ],
              ],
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
                'Sleep: 7–9 hours a night.',
                'Alcohol: no heavy drinking after training.',
                'Stress: in a stressful or short-sleep week, hold your loads instead of pushing them.',
              ],
            },
          ],
        },
        {
          id: 'tracking',
          title: 'Tracking',
          lead: 'Every 4 weeks, under the same conditions: same time of day, same light, same clothing, not after training, and in the same phase of your cycle.',
          blocks: [
            {
              kind: 'table',
              head: ['Measure', 'How'],
              rows: [
                ['Photos', 'Relaxed from behind, from the side and at 45° from behind'],
                ['Hip', 'Circumference at the widest point of the glutes'],
                ['Upper hip', 'Circumference at a fixed landmark just below the waist'],
                ['Waist and thigh', 'Waist at the narrowest point; thigh at mid-thigh'],
                ['Strength', 'Weights and reps on every exercise, every session'],
                ['Body weight', 'Morning weigh-ins, compared as weekly averages'],
              ],
            },
            { kind: 'heading', text: 'Reading the results' },
            {
              kind: 'list',
              items: [
                'On track: lifts going up, upper-hip and hip measurements steady or rising, thighs steady.',
                'If lifts stall for 3–4 weeks with sleep and protein in order and weight steady, add 100–150 kcal a day.',
              ],
            },
          ],
        },
      ],
      disclaimer:
        'General training and nutrition information, not medical advice. Talk to a doctor before changing your diet or training if you have a medical condition, are pregnant or have a history of disordered eating.',
    },

    de: {
      eyebrow: '12-wöchige Aufbauphase · 4 Einheiten pro Woche',
      title: 'Glute-Aufbauphase',
      summary:
        'Vollere obere und äussere Gesässmuskulatur, mehr Volumen und eine höhere, rundere Form. Das vorhandene Volumen im unteren Gesäss bleibt, die Oberschenkel bleiben schlank.',
      stats: [
        { label: 'Kalorien', value: 'Erhaltung' },
        { label: 'Protein', value: '110–130 g' },
        { label: 'Fett', value: '50–65 g' },
        { label: 'Training', value: '22 Sätze pro Woche' },
        { label: 'Hip Thrust', value: '2× pro Woche' },
        { label: 'Schlaf', value: '7–9 Std.' },
      ],
      sections: [
        {
          id: 'priorities',
          title: 'Prioritäten',
          blocks: [
            {
              kind: 'table',
              head: ['Bereich', 'Priorität'],
              rows: [
                ['Oberer Gluteus maximus: Fülle direkt unter dem unteren Rücken', 'Sehr hoch'],
                ['Gluteus medius: Fülle oben aussen für eine rundere Form', 'Sehr hoch'],
                ['Volumen und Projektion insgesamt', 'Hoch'],
                ['Unteres Gesäss', 'Erhalten'],
                ['Oberschenkel', 'Schlank halten: keine zusätzliche Beinarbeit'],
              ],
            },
            {
              kind: 'note',
              text: 'Training verändert den Muskel, nicht das Skelett: Muskelansätze, Becken und die Gesässfalte lassen sich nicht verschieben. Rechne mit ersten sichtbaren Veränderungen nach 12 Wochen und einer deutlichen Formveränderung über 6–12 Monate.',
            },
          ],
        },
        {
          id: 'nutrition',
          title: 'Ernährungsziele',
          lead: 'In dieser Phase geht der Aufbau vor, deshalb gibt es kein Kaloriendefizit. Ein Defizit bremst den Muskelaufbau, auch wenn die Kraft weiter steigt.',
          blocks: [
            {
              kind: 'table',
              head: ['Ziel', 'Pro Tag'],
              rows: [
                ['Kalorien', 'Erhaltung: die Zufuhr, bei der dein Wochendurchschnitt stabil bleibt'],
                [
                  'Bei Stagnation',
                  '100–150 kcal pro Tag mehr, wenn eine langsame Gewichtszunahme für dich in Ordnung ist',
                ],
                ['Protein', '110–130 g, verteilt auf 3–5 Mahlzeiten mit je 20–35 g'],
                ['Fett', '50–65 g, angepasst an die Gesamtkalorien'],
                ['Kohlenhydrate', 'Die restlichen Kalorien; einen Teil davon rund ums Training'],
                ['Wasser', 'Etwa 2–2,5 l, an aktiven Tagen mehr'],
                ['Kreatin (optional)', '3–5 g Kreatin-Monohydrat'],
              ],
            },
            { kind: 'heading', text: 'Erhaltungsbedarf bestimmen' },
            {
              kind: 'list',
              ordered: true,
              items: [
                'Notiere 2–3 Wochen lang, was du isst, und wiege dich jeden Morgen.',
                'Bleibt dein Wochendurchschnitt stabil, entspricht deine durchschnittliche Zufuhr deinem Erhaltungsbedarf.',
                'Vergleiche Wochen in derselben Zyklusphase: Rund um die Periode verschiebt Wasser die Waage.',
              ],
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
          lead: '22 Arbeitssätze pro Woche an 4 Tagen: 12 für die Hüftstreckung, 10 für die Abduktion. Freitag bis Sonntag sind drei Tage hintereinander, deshalb bleibt der Samstag leicht und der schwere Hip Thrust liegt am Mittwoch.',
          blocks: [
            {
              kind: 'days',
              head: ['Übung', 'Sätze × Wdh.', 'Wdh. in Reserve', 'Pause'],
              days: [
                {
                  day: 'Mittwoch · Schwer: Projektion und Fülle oben',
                  rows: [
                    ['Schwerer Hip Thrust mit Langhantel', '4 × 6–10', '1–2', '2–3 Min.'],
                    ['Hüftabduktion am Kabel, stehend', '3 × 10–15 pro Seite', '0–1', '1–2 Min.'],
                  ],
                },
                {
                  day: 'Freitag · Volumen unter Dehnung',
                  rows: [
                    ['Rumänisches Kreuzheben', '2 × 8–12', '1–2', '2–3 Min.'],
                    ['45°-Rückenstrecker, Fokus Gesäss', '2 × 10–15', '1–2', '2–3 Min.'],
                    ['Abduktionsmaschine, vorgebeugt', '2 × 12–20', '0–1', '1–2 Min.'],
                  ],
                },
                {
                  day: 'Samstag · Leicht: Rundung oben und aussen',
                  rows: [
                    ['Abduktionsmaschine, aufrecht', '2 × 12–20', '0–1', '1–2 Min.'],
                    ['Diagonaler Kickback am Kabel', '2 × 12–15 pro Seite', '0–1', '1–2 Min.'],
                  ],
                },
                {
                  day: 'Sonntag · Volumen und Form',
                  rows: [
                    ['Hip Thrust mit mittlerem Gewicht', '2 × 10–15', '1–2', '2–3 Min.'],
                    ['Hüftabduktion am Kabel, stehend', '3 × 10–15 pro Seite', '0–1', '1–2 Min.'],
                  ],
                },
              ],
            },
            {
              kind: 'note',
              text: 'Wiederholungen in Reserve: so viele saubere Wiederholungen hättest du noch geschafft. Hip Thrust, rumänisches Kreuzheben und Rückenstrecker enden 1–2 Wiederholungen vorher. Abduktionen und Kickbacks gehen auf 0–1: Bei 12–20 Wiederholungen hören die meisten deutlich früher auf, als sie denken, und diese Übungen kosten wenig Erholung.',
            },
            {
              kind: 'list',
              items: [
                'Machst du mit 24 Sätzen pro Woche bereits Fortschritte und erholst dich gut, musst du nicht auf 22 reduzieren.',
                'Leidet der Hip Thrust am Sonntag nach Freitag und Samstag, verschiebe die Samstagssätze auf den Mittwoch.',
                'In einer Woche mit Training am Dienstagnachmittag: Samstagseinheit am Dienstag machen und am Samstag pausieren. Keine Sätze hinzufügen.',
                'Bulgarische Split Squats sind optional: Sie bauen Gesäss und Oberschenkel auf. Lass sie weg, wenn die Oberschenkel schlank bleiben sollen.',
                'Ist das dein einziges Training, ergänze pro Woche je 2–3 Sätze einer Druckübung, einer Zugübung und Beinpresse oder Kniebeuge mit deinen aktuellen Gewichten, um den restlichen Körper zu erhalten.',
              ],
            },
            { kind: 'heading', text: 'Technik' },
            {
              kind: 'list',
              items: [
                'Hip Thrust: oben kurz halten und die Hüfte ganz strecken, ohne ins Hohlkreuz zu gehen.',
                'Abduktion am Kabel: Becken ruhig halten, kein Schwung, kontrolliert zurück.',
                'Abduktionsmaschine: Vorbeugen verlagert die Arbeit Richtung oberes Gesäss, aufrechtes Sitzen Richtung äussere Hüfte.',
                'Rumänisches Kreuzheben: Hüfte nach hinten schieben und kontrolliert in die Dehnung gehen.',
                'Rückenstrecker: aus der Hüfte bewegen, nicht durch Überstrecken des unteren Rückens.',
              ],
            },
          ],
        },
        {
          id: 'progression',
          title: 'Steigerung über 12 Wochen',
          lead: 'Bleib beim Gewicht, bis jeder Satz das obere Ende des Wiederholungsbereichs erreicht. Dann erhöhe um den kleinsten Schritt und beginne wieder am unteren Ende. Steigere die Abduktionen so konsequent wie den Hip Thrust.',
          blocks: [
            {
              kind: 'table',
              head: ['Wochen', 'Schwerpunkt'],
              rows: [
                ['1–2', 'Arbeitsgewichte festlegen und Ausgangsfotos, -masse und -kraftwerte festhalten.'],
                ['3–11', 'Mit der Regel oben steigern, bei gleicher Satzzahl.'],
                ['12', 'Neu beurteilen: Fotos, Masse, Kraft und Körpergewicht.'],
              ],
            },
            {
              kind: 'list',
              items: [
                'Stagniert eine Übung 2–3 Wochen, prüfe zuerst Anstrengung, Schlaf und Ernährung und wechsle dann die Variante.',
                'Lege eine Woche mit halbem Umfang nur ein, wenn die Wiederholungen bei den Hauptübungen in zwei Einheiten hintereinander sinken.',
                'Alle 3–4 Wochen den letzten Satz des schweren Hip Thrust bis zum Muskelversagen ausführen, an der Multipresse oder mit Sicherung. So siehst du, wie nah 1–2 Wiederholungen in Reserve wirklich sind. Die übrigen schweren Sätze enden 1–2 Wiederholungen vorher.',
              ],
            },
            { kind: 'heading', text: 'Vermeiden' },
            {
              kind: 'list',
              items: [
                'Mehr als 24 Sätze pro Woche ohne klaren Grund.',
                'Viele verschiedene Kickback-Varianten.',
                'Starke Kalorienreduktion während des Aufbaus.',
                'Eine Beckenkippung korrigieren, die nicht persönlich abgeklärt wurde.',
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
                ['Gehen', 'Deine üblichen Tagesschritte stabil halten, damit der Erhaltungsbedarf gleich bleibt'],
                [
                  'Laufband mit Steigung (optional)',
                  'Bis zu 2 × 20 Min. pro Woche, an Tagen ohne Krafttraining (Montag, Donnerstag, oder Dienstag ohne Einheit), oder mit mindestens 2–3 Stunden Abstand zum Krafttraining',
                ],
              ],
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
                'Schlaf: 7–9 Stunden pro Nacht.',
                'Alkohol: nach dem Training nicht viel trinken.',
                'Stress: in einer stressigen Woche oder bei wenig Schlaf die Gewichte halten statt steigern.',
              ],
            },
          ],
        },
        {
          id: 'tracking',
          title: 'Verlauf messen',
          lead: 'Alle 4 Wochen unter gleichen Bedingungen: gleiche Tageszeit, gleiches Licht, gleiche Kleidung, nicht nach dem Training und in derselben Zyklusphase.',
          blocks: [
            {
              kind: 'table',
              head: ['Messgrösse', 'Wie'],
              rows: [
                ['Fotos', 'Entspannt von hinten, von der Seite und schräg von hinten (45°)'],
                ['Hüfte', 'Umfang an der breitesten Stelle des Gesässes'],
                ['Obere Hüfte', 'Umfang an einem festen Punkt knapp unter der Taille'],
                ['Taille und Oberschenkel', 'Taille an der schmalsten Stelle; Oberschenkel in der Mitte'],
                ['Kraft', 'Gewichte und Wiederholungen bei jeder Übung, jede Einheit'],
                ['Körpergewicht', 'Morgens wiegen, als Wochendurchschnitt vergleichen'],
              ],
            },
            { kind: 'heading', text: 'Ergebnisse lesen' },
            {
              kind: 'list',
              items: [
                'Auf Kurs: Kraftwerte steigen, obere Hüfte und Hüfte bleiben gleich oder nehmen zu, Oberschenkel bleiben gleich.',
                'Stagnieren die Kraftwerte 3–4 Wochen, obwohl Schlaf und Protein stimmen und das Gewicht stabil ist, iss 100–150 kcal pro Tag mehr.',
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
