// German B2 vocabulary with spaced repetition: a new word shows with its English and 1 example sentence. Later it comes back to repeat with the English hidden:
// Show meaning, then Forgot (it comes back soon) or Knew it (it comes back after 1, 3, 7, 16, 35, 70 days).
// A widget cannot play sound: the tag, with a speaker on it, opens a recording of the word and its sentence, which plays in the browser.
const M = Modifier, P = ColorProvider, { Normal, Medium, SemiBold, Bold } = FontWeight;
const K = { ground: P("#6B2AA0", "#451B69"), ink: P("#FFFFFF", "#FFFFFF"), soft: P("#DED0EA", "#CBC0D5"), box: P("#571F84", "#331150"), accent: P("#FFC9E1", "#FFC9E1"), onAccent: P("#451B69", "#451B69"), track: P("#844EB0", "#6E4D8A"), paper: P("#FFFFFF", "#EDEDED"), mate: P("#F3D350", "#F3D350"), mate2: P("#A5DDFE", "#A5DDFE") };
const TAGS = { der: K.mate2, die: K.accent, das: K.mate };   // a verb, adj or adv has K.paper

// [tag, word, English, sentence, its English, forms or synonym]
const WORDS = [
  ["die", "Umgebung", "surroundings", "Die Umgebung ist sehr ruhig.", "The surroundings are very quiet.", "Plural: die Umgebungen"], ["der", "Einfluss", "influence", "Das Wetter hat Einfluss auf uns.", "The weather has an influence on us.", "Plural: die Einflüsse"],
  ["das", "Verhalten", "behaviour", "Sein Verhalten überrascht mich.", "His behaviour surprises me.", "No plural"], ["die", "Entwicklung", "development", "Die Entwicklung geht schnell voran.", "Development is moving ahead quickly.", "Plural: die Entwicklungen"],
  ["der", "Vorteil", "advantage", "Das hat einen großen Vorteil.", "That has a big advantage.", "Plural: die Vorteile"], ["der", "Nachteil", "disadvantage", "Der hohe Preis ist ein Nachteil.", "The high price is a disadvantage.", "Plural: die Nachteile"],
  ["die", "Erfahrung", "experience", "Sie hat viel Erfahrung.", "She has a lot of experience.", "Plural: die Erfahrungen"], ["der", "Überblick", "overview", "Mir fehlt noch der Überblick.", "I still lack an overview.", "Plural: die Überblicke"],
  ["das", "Ergebnis", "result", "Das Ergebnis steht noch nicht fest.", "The result is not certain yet.", "Plural: die Ergebnisse"], ["die", "Maßnahme", "measure, step", "Diese Maßnahme war nötig.", "This measure was necessary.", "Plural: die Maßnahmen"],
  ["der", "Anspruch", "claim, entitlement", "Du hast Anspruch auf Urlaub.", "You are entitled to holiday.", "Plural: die Ansprüche"], ["die", "Forderung", "demand, claim", "Ihre Forderung ist berechtigt.", "Their demand is justified.", "Plural: die Forderungen"],
  ["der", "Verzicht", "going without", "Der Verzicht auf Zucker fällt schwer.", "Going without sugar is hard.", "Plural: die Verzichte"], ["das", "Vorurteil", "prejudice", "Vorurteile sind schwer abzubauen.", "Prejudices are hard to break down.", "Plural: die Vorurteile"],
  ["die", "Gewohnheit", "habit", "Das ist nur eine Gewohnheit.", "That is only a habit.", "Plural: die Gewohnheiten"], ["der", "Umgang", "dealing, handling", "Der Umgang mit Kritik ist wichtig.", "Dealing with criticism is important.", "No plural"],
  ["das", "Bewusstsein", "awareness", "Das Bewusstsein dafür wächst.", "Awareness of it is growing.", "No plural"], ["die", "Pflicht", "duty", "Wählen ist hier keine Pflicht.", "Voting is not a duty here.", "Plural: die Pflichten"],
  ["der", "Aufwand", "effort, expense", "Der Aufwand lohnt sich.", "The effort is worth it.", "No plural"], ["die", "Grundlage", "basis", "Vertrauen ist die Grundlage.", "Trust is the basis.", "Plural: die Grundlagen"],
  ["das", "Angebot", "offer", "Ich nehme das Angebot an.", "I accept the offer.", "Plural: die Angebote"], ["die", "Auswirkung", "effect, impact", "Die Auswirkungen sind spürbar.", "The effects are noticeable.", "Plural: die Auswirkungen"],
  ["der", "Vorschlag", "suggestion", "Dein Vorschlag gefällt mir.", "I like your suggestion.", "Plural: die Vorschläge"], ["die", "Bedingung", "condition", "Ich habe nur eine Bedingung.", "I have only one condition.", "Plural: die Bedingungen"],
  ["das", "Verständnis", "understanding", "Danke für Ihr Verständnis.", "Thank you for your understanding.", "No plural"], ["die", "Ursache", "cause", "Die Ursache ist unbekannt.", "The cause is unknown.", "Plural: die Ursachen"],
  ["der", "Zustand", "state, condition", "Das Auto ist in gutem Zustand.", "The car is in good condition.", "Plural: die Zustände"], ["das", "Merkmal", "feature", "Das ist ein typisches Merkmal.", "That is a typical feature.", "Plural: die Merkmale"],
  ["die", "Abhängigkeit", "dependence", "Die Abhängigkeit von Öl ist groß.", "The dependence on oil is great.", "Plural: die Abhängigkeiten"], ["der", "Ehrgeiz", "ambition", "Ihr fehlt der Ehrgeiz.", "She lacks ambition.", "No plural"],
  ["das", "Gehalt", "salary", "Das Gehalt kommt am Monatsende.", "The salary comes at the end of the month.", "Plural: die Gehälter"], ["die", "Bewerbung", "application", "Meine Bewerbung ist fertig.", "My application is ready.", "Plural: die Bewerbungen"],
  ["der", "Fachmann", "expert", "Frag lieber einen Fachmann.", "Better ask an expert.", "Plural: die Fachleute"], ["das", "Gerücht", "rumour", "Das ist nur ein Gerücht.", "That is only a rumour.", "Plural: die Gerüchte"],
  ["die", "Einstellung", "attitude", "Ich mag deine Einstellung.", "I like your attitude.", "Plural: die Einstellungen"], ["der", "Widerspruch", "contradiction", "Das ist ein klarer Widerspruch.", "That is a clear contradiction.", "Plural: die Widersprüche"],
  ["das", "Vertrauen", "trust", "Vertrauen braucht Zeit.", "Trust takes time.", "No plural"], ["die", "Gelegenheit", "opportunity", "Nutze die Gelegenheit!", "Use the opportunity!", "Plural: die Gelegenheiten"],
  ["der", "Fortschritt", "progress", "Du machst große Fortschritte.", "You are making great progress.", "Plural: die Fortschritte"], ["das", "Ereignis", "event", "Das Ereignis war einmalig.", "The event was unique.", "Plural: die Ereignisse"],
  ["die", "Nachfrage", "market demand", "Die Nachfrage steigt weiter.", "Demand keeps rising.", "Plural: die Nachfragen"], ["der", "Mangel", "lack, shortage", "Es gibt einen Mangel an Ärzten.", "There is a shortage of doctors.", "Plural: die Mängel"],
  ["das", "Bedürfnis", "need", "Jeder hat andere Bedürfnisse.", "Everyone has different needs.", "Plural: die Bedürfnisse"], ["verb", "vermeiden", "to avoid", "Ich möchte Stress vermeiden.", "I would like to avoid stress.", "vermied, hat vermieden"],
  ["verb", "beeinflussen", "to influence", "Musik beeinflusst meine Laune.", "Music influences my mood.", "beeinflusste, hat beeinflusst"], ["verb", "verzichten", "to do without", "Ich verzichte heute auf Kaffee.", "I am doing without coffee today.", "verzichtete, hat verzichtet"],
  ["verb", "behaupten", "to claim", "Er behauptet, krank zu sein.", "He claims to be ill.", "behauptete, hat behauptet"], ["verb", "überzeugen", "to convince", "Das Argument überzeugt mich.", "The argument convinces me.", "überzeugte, hat überzeugt"],
  ["verb", "erwähnen", "to mention", "Sie hat dich kurz erwähnt.", "She mentioned you briefly.", "erwähnte, hat erwähnt"], ["verb", "fördern", "to promote, support", "Sport fördert die Gesundheit.", "Sport promotes good health.", "förderte, hat gefördert"],
  ["verb", "scheitern", "to fail", "Der Plan ist gescheitert.", "The plan failed.", "scheiterte, ist gescheitert"], ["verb", "gelingen", "to succeed", "Der Kuchen ist mir gelungen.", "My cake turned out well.", "gelang, ist gelungen"],
  ["verb", "bewältigen", "to cope with", "Wir bewältigen das gemeinsam.", "We will cope with this together.", "bewältigte, hat bewältigt"], ["verb", "ermöglichen", "to enable", "Das Stipendium ermöglicht viel.", "The scholarship enables a lot.", "ermöglichte, hat ermöglicht"],
  ["verb", "nachweisen", "to prove", "Kannst du das nachweisen?", "Can you prove that?", "wies nach, hat nachgewiesen"], ["verb", "vorziehen", "to prefer", "Ich ziehe Tee dem Kaffee vor.", "I prefer tea to coffee.", "zog vor, hat vorgezogen"],
  ["verb", "zunehmen", "to increase", "Der Verkehr nimmt zu.", "Traffic is increasing.", "nahm zu, hat zugenommen"], ["verb", "abnehmen", "to decrease", "Das Interesse nimmt ab.", "Interest is decreasing.", "nahm ab, hat abgenommen"],
  ["verb", "beitragen", "to contribute", "Jeder kann etwas beitragen.", "Everyone can contribute something.", "trug bei, hat beigetragen"], ["verb", "verhindern", "to prevent", "Wir konnten den Unfall verhindern.", "We were able to prevent the accident.", "verhinderte, hat verhindert"],
  ["verb", "verursachen", "to cause", "Der Sturm verursachte Schäden.", "The storm caused damage.", "verursachte, hat verursacht"], ["verb", "betonen", "to stress", "Sie betont die Vorteile.", "She stresses the advantages.", "betonte, hat betont"],
  ["verb", "bezweifeln", "to doubt", "Das bezweifle ich stark.", "I strongly doubt that.", "bezweifelte, hat bezweifelt"], ["verb", "einschätzen", "to assess", "Ich kann ihn schwer einschätzen.", "I find him hard to assess.", "schätzte ein, hat eingeschätzt"],
  ["verb", "ablehnen", "to reject", "Er hat das Angebot abgelehnt.", "He rejected the offer.", "lehnte ab, hat abgelehnt"], ["verb", "zustimmen", "to agree", "Da stimme ich dir zu.", "I agree with you there.", "stimmte zu, hat zugestimmt"],
  ["verb", "erfordern", "to require", "Das erfordert viel Geduld.", "That requires a lot of patience.", "erforderte, hat erfordert"], ["verb", "umsetzen", "to implement", "Wir setzen die Idee jetzt um.", "We are implementing the idea now.", "setzte um, hat umgesetzt"],
  ["verb", "nachdenken", "to think, reflect", "Ich muss darüber nachdenken.", "I have to think about it.", "dachte nach, hat nachgedacht"], ["verb", "entstehen", "to arise, emerge", "Hier entsteht ein neuer Park.", "A new park is emerging here.", "entstand, ist entstanden"],
  ["verb", "berichten", "to report", "Die Zeitung berichtet darüber.", "The newspaper reports on it.", "berichtete, hat berichtet"], ["verb", "verlangen", "to demand", "Sie verlangt eine Erklärung.", "She demands an explanation.", "verlangte, hat verlangt"],
  ["verb", "unterstützen", "to support", "Meine Familie unterstützt mich.", "My family supports me.", "unterstützte, hat unterstützt"], ["verb", "anpassen", "to adapt, adjust", "Wir müssen den Plan anpassen.", "We have to adjust the plan.", "passte an, hat angepasst"],
  ["verb", "verschieben", "to postpone", "Wir verschieben den Termin.", "We are postponing the appointment.", "verschob, hat verschoben"], ["adj", "nachhaltig", "sustainable", "Wir wollen nachhaltig leben.", "We want to live sustainably.", "Synonym: dauerhaft"],
  ["adj", "zuverlässig", "reliable", "Sie ist sehr zuverlässig.", "She is very reliable.", "Synonym: verlässlich"], ["adj", "umstritten", "controversial", "Das Thema ist umstritten.", "The topic is controversial.", "Synonym: strittig"],
  ["adj", "überflüssig", "unnecessary", "Dieser Satz ist überflüssig.", "This sentence is unnecessary.", "Synonym: unnötig"], ["adj", "eigenständig", "independent", "Er arbeitet sehr eigenständig.", "He works very independently.", "Synonym: selbstständig"],
  ["adj", "angemessen", "appropriate", "Der Preis ist angemessen.", "The price is appropriate.", "Synonym: passend"], ["adj", "ausführlich", "detailed", "Sie hat es ausführlich erklärt.", "She explained it in detail.", "Synonym: detailliert"],
  ["adj", "gründlich", "thorough", "Lies den Vertrag gründlich.", "Read the contract thoroughly.", "Synonym: sorgfältig"], ["adj", "erheblich", "considerable", "Die Kosten sind erheblich.", "The costs are considerable.", "Synonym: beträchtlich"],
  ["adj", "entscheidend", "decisive", "Das ist der entscheidende Punkt.", "That is the decisive point.", "Synonym: ausschlaggebend"], ["adj", "vielfältig", "diverse", "Das Angebot ist vielfältig.", "The range is diverse.", "Synonym: divers"],
  ["adj", "mühsam", "laborious, tiring", "Der Weg war lang und mühsam.", "The way was long and tiring.", "Synonym: anstrengend"], ["adj", "fähig", "capable", "Sie ist zu allem fähig.", "She is capable of anything.", "Synonym: imstande"],
  ["adj", "gegenseitig", "mutual", "Wir helfen uns gegenseitig.", "We help each other.", "Synonym: wechselseitig"], ["adv", "offenbar", "apparently", "Er ist offenbar schon weg.", "He has apparently left already.", "Synonym: anscheinend"],
  ["adv", "allerdings", "however", "Das ist allerdings teuer.", "That is expensive, however.", "Synonym: jedoch"], ["adv", "mittlerweile", "by now, meanwhile", "Mittlerweile geht es mir gut.", "By now I am doing well.", "Synonym: inzwischen"],
  ["adv", "dennoch", "nevertheless", "Es regnet, dennoch gehe ich raus.", "It is raining; nevertheless I am going out.", "Synonym: trotzdem"], ["adv", "letztendlich", "ultimately", "Letztendlich hatte sie recht.", "Ultimately, she was right.", "Synonym: schließlich"],
  ["adv", "ohnehin", "anyway", "Ich muss ohnehin einkaufen.", "I have to go shopping anyway.", "Synonym: sowieso"], ["adj", "vergeblich", "in vain", "Ich habe vergeblich gewartet.", "I waited in vain.", "Synonym: umsonst"],
  ["adj", "häufig", "frequent", "Das ist ein häufiger Fehler.", "That is a frequent mistake.", "Synonym: oft"], ["adj", "spürbar", "noticeable", "Es ist spürbar kälter geworden.", "It has become noticeably colder.", "Synonym: merklich"],
  ["adj", "verpflichtet", "obliged", "Ich bin dazu verpflichtet.", "I am obliged to do so.", "Synonym: gezwungen"], ["adj", "einheitlich", "uniform", "Es gibt keine einheitliche Regel.", "There is no uniform rule.", "Synonym: gleichartig"],
  ["die", "Absicht", "intention", "Das war keine Absicht.", "That was not intentional.", "Plural: die Absichten"], ["der", "Anlass", "occasion, reason", "Das ist ein Anlass zum Feiern.", "That is a reason to celebrate.", "Plural: die Anlässe"],
  ["der", "Ablauf", "procedure, course", "Der Ablauf ist ganz einfach.", "The procedure is quite simple.", "Plural: die Abläufe"], ["die", "Anforderung", "requirement", "Die Anforderungen sind hoch.", "The requirements are high.", "Plural: die Anforderungen"],
  ["die", "Auffassung", "view, opinion", "Ich teile deine Auffassung.", "I share your view.", "Plural: die Auffassungen"], ["der", "Ausgleich", "balance", "Sport ist ein guter Ausgleich.", "Sport is a good balance.", "Plural: die Ausgleiche"],
  ["die", "Aussage", "statement", "Diese Aussage stimmt nicht.", "This statement is not true.", "Plural: die Aussagen"], ["die", "Behörde", "authority, office", "Die Behörde ist heute geschlossen.", "The office is closed today.", "Plural: die Behörden"],
  ["der", "Beitrag", "contribution", "Danke für deinen Beitrag.", "Thank you for your contribution.", "Plural: die Beiträge"], ["die", "Belastung", "strain, burden", "Die Belastung ist zu groß.", "The strain is too great.", "Plural: die Belastungen"],
  ["der", "Bereich", "area, field", "Er arbeitet in diesem Bereich.", "He works in this field.", "Plural: die Bereiche"], ["die", "Beziehung", "relationship", "Sie haben eine gute Beziehung.", "They have a good relationship.", "Plural: die Beziehungen"],
  ["der", "Eindruck", "impression", "Der erste Eindruck zählt.", "The first impression counts.", "Plural: die Eindrücke"], ["die", "Kenntnis", "knowledge, skill", "Ihre Kenntnisse sind gut.", "Her knowledge is good.", "Plural: die Kenntnisse"],
  ["das", "Einkommen", "income", "Sein Einkommen ist gestiegen.", "His income has gone up.", "Plural: die Einkommen"], ["die", "Erkenntnis", "insight, finding", "Das ist eine neue Erkenntnis.", "That is a new insight.", "Plural: die Erkenntnisse"],
  ["die", "Erwartung", "expectation", "Der Film erfüllt die Erwartungen.", "The film meets expectations.", "Plural: die Erwartungen"], ["die", "Folge", "consequence", "Das hat schlimme Folgen.", "That has serious consequences.", "Plural: die Folgen"],
  ["der", "Gegensatz", "contrast", "Im Gegensatz zu dir bin ich müde.", "In contrast to you, I am tired.", "Plural: die Gegensätze"], ["das", "Gewissen", "conscience", "Ich habe ein gutes Gewissen.", "I have a clear conscience.", "Plural: die Gewissen"],
  ["der", "Grundsatz", "principle", "Das ist einer meiner Grundsätze.", "That is one of my principles.", "Plural: die Grundsätze"], ["das", "Hindernis", "obstacle", "Angst ist oft ein Hindernis.", "Fear is often an obstacle.", "Plural: die Hindernisse"],
  ["der", "Hinweis", "hint, notice", "Danke für den Hinweis.", "Thanks for the hint.", "Plural: die Hinweise"], ["die", "Lösung", "solution", "Wir finden eine Lösung.", "We will find a solution.", "Plural: die Lösungen"],
  ["das", "Misstrauen", "distrust", "Sein Misstrauen ist groß.", "His distrust is great.", "No plural"], ["die", "Neugier", "curiosity", "Kinder sind voller Neugier.", "Children are full of curiosity.", "No plural"],
  ["der", "Nachweis", "proof", "Wir brauchen einen Nachweis.", "We need proof.", "Plural: die Nachweise"], ["das", "Risiko", "risk", "Das Risiko ist mir zu hoch.", "The risk is too high for me.", "Plural: die Risiken"],
  ["der", "Rückgang", "decline, drop", "Es gibt einen Rückgang der Preise.", "There is a drop in prices.", "Plural: die Rückgänge"], ["die", "Spannung", "tension, suspense", "Die Spannung steigt.", "The tension is rising.", "Plural: die Spannungen"],
  ["das", "Schicksal", "fate", "Das war wohl Schicksal.", "That was probably fate.", "Plural: die Schicksale"], ["der", "Umstand", "circumstance", "Unter diesen Umständen komme ich.", "Under these circumstances, I will come.", "Plural: die Umstände"],
  ["die", "Tätigkeit", "activity, job", "Die Tätigkeit macht mir Spaß.", "I enjoy the job.", "Plural: die Tätigkeiten"], ["der", "Überfluss", "abundance", "Wir leben im Überfluss.", "We live in abundance.", "No plural"],
  ["die", "Überzeugung", "conviction", "Sie sagt es mit Überzeugung.", "She says it with conviction.", "Plural: die Überzeugungen"], ["die", "Umfrage", "survey", "Die Umfrage dauert fünf Minuten.", "The survey takes five minutes.", "Plural: die Umfragen"],
  ["das", "Unternehmen", "company", "Das Unternehmen wächst schnell.", "The company is growing fast.", "Plural: die Unternehmen"], ["der", "Unterschied", "difference", "Ich sehe keinen Unterschied.", "I see no difference.", "Plural: die Unterschiede"],
  ["die", "Vermutung", "guess, assumption", "Das ist nur eine Vermutung.", "That is only a guess.", "Plural: die Vermutungen"], ["der", "Verlust", "loss", "Der Verlust war schmerzhaft.", "The loss was painful.", "Plural: die Verluste"],
  ["das", "Vorbild", "role model", "Meine Mutter ist mein Vorbild.", "My mother is my role model.", "Plural: die Vorbilder"], ["der", "Vorwurf", "reproach, blame", "Ich mache dir keinen Vorwurf.", "I am not blaming you.", "Plural: die Vorwürfe"],
  ["die", "Wirkung", "effect", "Das Mittel zeigt Wirkung.", "The remedy is taking effect.", "Plural: die Wirkungen"], ["der", "Wandel", "change", "Der Wandel kommt langsam.", "Change comes slowly.", "No plural"],
  ["das", "Wissen", "knowledge", "Wissen ist Macht.", "Knowledge is power.", "No plural"], ["die", "Zustimmung", "approval, consent", "Ich brauche deine Zustimmung.", "I need your approval.", "Plural: die Zustimmungen"],
  ["verb", "abhängen", "to depend", "Das hängt vom Wetter ab.", "That depends on the weather.", "hing ab, hat abgehangen"], ["verb", "anerkennen", "to recognise", "Mein Abschluss wird anerkannt.", "My degree is being recognised.", "erkannte an, hat anerkannt"],
  ["verb", "annehmen", "to assume, accept", "Ich nehme an, er kommt später.", "I assume he will come later.", "nahm an, hat angenommen"], ["verb", "auffallen", "to be noticeable", "Mir ist nichts aufgefallen.", "I did not notice anything.", "fiel auf, ist aufgefallen"],
  ["verb", "auffordern", "to ask, urge", "Er fordert mich zum Tanzen auf.", "He asks me to dance.", "forderte auf, hat aufgefordert"], ["verb", "ausdrücken", "to express", "Ich kann es nicht ausdrücken.", "I cannot express it.", "drückte aus, hat ausgedrückt"],
  ["verb", "auslösen", "to trigger", "Was hat den Alarm ausgelöst?", "What triggered the alarm?", "löste aus, hat ausgelöst"], ["verb", "beachten", "to observe, heed", "Bitte beachten Sie die Regeln.", "Please observe the rules.", "beachtete, hat beachtet"],
  ["verb", "beantragen", "to apply for", "Sie beantragt ein Visum.", "She is applying for a visa.", "beantragte, hat beantragt"], ["verb", "bedauern", "to regret", "Ich bedauere den Fehler.", "I regret the mistake.", "bedauerte, hat bedauert"],
  ["verb", "befürchten", "to fear", "Ich befürchte das Schlimmste.", "I fear the worst.", "befürchtete, hat befürchtet"], ["verb", "begründen", "to justify", "Bitte begründe deine Meinung.", "Please justify your opinion.", "begründete, hat begründet"],
  ["verb", "behandeln", "to treat", "Der Arzt behandelt den Patienten.", "The doctor is treating the patient.", "behandelte, hat behandelt"], ["verb", "beurteilen", "to judge", "Das kann ich nicht beurteilen.", "I cannot judge that.", "beurteilte, hat beurteilt"],
  ["verb", "durchsetzen", "to push through", "Er setzt seine Ideen immer durch.", "He always pushes his ideas through.", "setzte durch, hat durchgesetzt"], ["verb", "einsetzen", "to use, deploy", "Wir setzen neue Technik ein.", "We are using new technology.", "setzte ein, hat eingesetzt"],
  ["verb", "empfinden", "to feel, perceive", "Ich empfinde das als unfair.", "I feel that is unfair.", "empfand, hat empfunden"], ["verb", "enthalten", "to contain", "Das Getränk enthält Zucker.", "The drink contains sugar.", "enthielt, hat enthalten"],
  ["verb", "entlasten", "to relieve", "Das neue System entlastet uns.", "The new system relieves us.", "entlastete, hat entlastet"], ["verb", "erfüllen", "to fulfil", "Er erfüllt alle Bedingungen.", "He fulfils all the conditions.", "erfüllte, hat erfüllt"],
  ["verb", "erleichtern", "to make easier", "Die App erleichtert mir das Leben.", "The app makes my life easier.", "erleichterte, hat erleichtert"], ["verb", "ersetzen", "to replace", "Nichts ersetzt die Erfahrung.", "Nothing replaces experience.", "ersetzte, hat ersetzt"],
  ["verb", "feststellen", "to notice, establish", "Ich stelle einen Fehler fest.", "I notice a mistake.", "stellte fest, hat festgestellt"], ["verb", "leisten", "to accomplish", "Sie hat viel geleistet.", "She has accomplished a lot.", "leistete, hat geleistet"],
  ["verb", "nachlassen", "to ease off", "Der Regen lässt langsam nach.", "The rain is slowly easing off.", "ließ nach, hat nachgelassen"], ["verb", "schildern", "to describe", "Er schildert den Unfall genau.", "He describes the accident precisely.", "schilderte, hat geschildert"],
  ["verb", "übertreiben", "to exaggerate", "Jetzt übertreibst du aber!", "Now you are exaggerating!", "übertrieb, hat übertrieben"], ["verb", "vermitteln", "to convey", "Der Kurs vermittelt viel Wissen.", "The course conveys a lot of knowledge.", "vermittelte, hat vermittelt"],
  ["verb", "vermuten", "to suspect, presume", "Ich vermute, er schläft noch.", "I suspect he is still asleep.", "vermutete, hat vermutet"], ["verb", "widerlegen", "to disprove", "Die Studie widerlegt die These.", "The study disproves the theory.", "widerlegte, hat widerlegt"],
  ["verb", "verschwenden", "to waste", "Du verschwendest deine Zeit.", "You are wasting your time.", "verschwendete, hat verschwendet"], ["verb", "zögern", "to hesitate", "Er zögerte keinen Moment.", "He did not hesitate for a moment.", "zögerte, hat gezögert"],
  ["adj", "bedeutend", "significant", "Sie ist eine bedeutende Autorin.", "She is a significant author.", "Synonym: wichtig"], ["adj", "begeistert", "enthusiastic", "Alle waren begeistert.", "Everyone was enthusiastic.", "Synonym: hingerissen"],
  ["adj", "bereit", "ready, willing", "Ich bin zu allem bereit.", "I am ready for anything.", "Synonym: gewillt"], ["adj", "dringend", "urgent", "Ich brauche dringend Hilfe.", "I urgently need help.", "Synonym: eilig"],
  ["adj", "eindeutig", "clear, unambiguous", "Die Antwort ist eindeutig.", "The answer is clear.", "Synonym: klar"], ["adj", "empfindlich", "sensitive", "Meine Haut ist empfindlich.", "My skin is sensitive.", "Synonym: sensibel"],
  ["adj", "geeignet", "suitable", "Das Buch ist für Kinder geeignet.", "The book is suitable for children.", "Synonym: passend"], ["adj", "geduldig", "patient", "Sei bitte etwas geduldiger.", "Please be a little more patient.", "Opposite: ungeduldig"],
  ["adj", "großzügig", "generous", "Das ist sehr großzügig von dir.", "That is very generous of you.", "Synonym: freigebig"], ["adj", "hartnäckig", "persistent, stubborn", "Sie bleibt hartnäckig.", "She remains persistent.", "Synonym: beharrlich"],
  ["adj", "künftig", "future", "Das betrifft künftige Projekte.", "That concerns future projects.", "Synonym: zukünftig"], ["adj", "sachlich", "objective, factual", "Bleiben wir bitte sachlich.", "Let us please stay objective.", "Synonym: objektiv"],
  ["adj", "sinnvoll", "sensible, useful", "Das ist eine sinnvolle Idee.", "That is a sensible idea.", "Synonym: vernünftig"], ["adj", "unabhängig", "independent", "Sie ist finanziell unabhängig.", "She is financially independent.", "Opposite: abhängig"],
  ["adj", "vernünftig", "reasonable", "Das klingt vernünftig.", "That sounds reasonable.", "Synonym: sinnvoll"], ["adj", "vorläufig", "provisional", "Das ist nur ein vorläufiger Plan.", "That is only a provisional plan.", "Synonym: provisorisch"],
  ["adj", "wesentlich", "essential", "Das ist ein wesentlicher Punkt.", "That is an essential point.", "Synonym: grundlegend"], ["adv", "beinahe", "almost", "Ich hätte es beinahe vergessen.", "I almost forgot it.", "Synonym: fast"],
  ["adv", "hingegen", "on the other hand", "Er hingegen trinkt nur Tee.", "He, on the other hand, only drinks tea.", "Synonym: dagegen"], ["adv", "immerhin", "at least, after all", "Immerhin hast du es versucht.", "At least you tried.", "Synonym: wenigstens"],
  ["adv", "jedenfalls", "in any case", "Ich komme jedenfalls mit.", "I am coming along in any case.", "Synonym: auf jeden Fall"], ["adv", "stets", "always", "Er ist stets pünktlich.", "He is always punctual.", "Synonym: immer"],
];
const N = WORDS.length, BY = Object.fromEntries(WORDS.map(w => [w[1], w]));
const GOAL = 10;                                 // words a day
const WAIT = [0, 1, 3, 7, 16, 35, 70], KNOWN = 3; // days until a word comes back, by how often it was known in a row. From 3 on it counts as known
const GAP = 4;                                   // a new or forgotten word comes back after so many others, on the same day

// THE LEARNING. ctx.state.cards has [step in WAIT, day when it is due, its turn] for each word that was seen. A word with no card is new: it shows with its English.
const DAY = 86400000, dayNow = ctx => Math.floor((ctx.now - new Date(ctx.now).getTimezoneOffset() * 60000) / DAY);
const placeOf = ctx => ctx.state.start ?? (dayNow(ctx) + ctx.state.skip) % 100;
const orderAt = i => WORDS[Math.floor(i % N / 100) * 100 + i % 100 * 37 % 100][1];   // nouns, verbs and adjectives mixed: 37 and 100 share no factor
const orderFrom = start => Array.from({ length: N }, (_, i) => orderAt(start + i));
const nameOf = ctx => (BY[ctx.state.cur] ? ctx.state.cur : orderAt(placeOf(ctx)));
const pick = (s, day, last) => {
  const seen = Object.keys(s.cards).filter(k => k !== last && BY[k]).map(k => [k, ...s.cards[k]]).sort((a, b) => a[2] - b[2] || a[3] - b[3]);
  const fresh = orderFrom(s.start).find(k => !s.cards[k] && k !== last), again = seen.find(c => c[1] === 0 && (c[2] < day || s.n - c[3] >= GAP)), due = seen.find(c => c[1] > 0 && c[2] <= day);
  return (s.n % 4 === 3 ? fresh : null) ?? again?.[0] ?? due?.[0] ?? fresh ?? seen[0]?.[0] ?? last;   // each 4th turn brings a new word, also on days with much to repeat
};
const answer = (ctx, stepOf) => {
  const s = ctx.state, day = dayNow(ctx), name = nameOf(ctx), old = s.cards[name] ?? null, step = stepOf(old);
  s.start = placeOf(ctx);
  s.past = [...s.past, [name, old, day]].slice(-10);
  s.n += 1;
  s.cards[name] = [step, day + WAIT[step], s.n];
  s.log[day] = (s.log[day] ?? 0) + 1;
  for (const d of Object.keys(s.log)) if (+d < day - 400) delete s.log[d];
  s.cur = pick(s, day, name);
  s.open = false;
};
const streakOf = (log, today) => { let n = 0; for (let d = log[today] ? today : today - 1; log[d]; d--) n++; return n; };   // today still open does not end it
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const letterOf = (day, locale) => new Intl.DateTimeFormat(locale, { weekday: "narrow", timeZone: "UTC" }).format(new Date(day * DAY));

// THE PARTS.
const mid = { verticalAlignment: Alignment.CenterVertically }, gapped = n => ({ ...mid, horizontalArrangement: Arrangement.spacedBy(n) });
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const pill = (text, onClick, fill, ink, m = M, high = 40, size = 15) => Button(m.height(high), { onClick, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: fill, contentColor: ink }), contentPadding: PaddingValues({ horizontal: 6 }) }, say(text, size, SemiBold));
const disc = (icon, says, onClick, fill, ink, size, m = M.size(size), enabled = true) => FilledIconButton(m, { onClick, enabled, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: fill, contentColor: ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));
// The recordings of audio/ (made by tools/make_audio.py), at 1 commit: after new audio, put the new commit here.
const AUDIO = "https://cdn.jsdelivr.net/gh/chfaizanali2001-a11y/german-b2-vocab-phone-widget@bd1010c/audio/", ASCII = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };
const audioUrl = w => AUDIO + w[1].toLowerCase().replace(/[äöüß]/g, c => ASCII[c]) + ".mp3";
const tag = (w, wide, high, size) => { const parts = [say(w[0], size, Bold, K.onAccent), Icon("speaker", M.size(high > 40 ? 20 : 16), { tint: K.onAccent, bold: true, contentDescription: "Listen to " + w[1] })];
  return Box(M.size(wide, high).background(TAGS[w[0]] ?? K.paper, RoundedCornerShape(12)).clickable(openUrl(audioUrl(w))), { contentAlignment: Alignment.Center }, high > 40 ? Column({ horizontalAlignment: Alignment.CenterHorizontally }, parts) : Row(gapped(3), parts)); };
const linesOf = (text, size, room) => { let n = 1, x = 0; for (const part of text.split(" ")) { const need = part.length * 0.57 * size; if (x && x + need > room) { n++; x = 0; } x += need + 0.28 * size; } return n; };   // about how many lines it wraps to
const wordSize = (word, room, most) => [34, 28, 20, 17, 15].find(s => s <= most && word.length * 0.64 * s <= room) ?? 13;
const short = w => w[2].split(",")[0];
const bar = (t, m, high = 8) => LinearProgressIndicator(m.height(high), { progress: Math.min(1, t / GOAL), color: K.accent, trackColor: K.track });
const week = (log, today, high, locale, room) => { const cell = Math.min(16, Math.floor(room / 7)), days = Array.from({ length: 7 }, (_, i) => today - 6 + i), most = Math.max(GOAL, ...days.map(d => log[d] ?? 0));
  return Row(M.fillMaxWidth().semantics({ contentDescription: "Words in the last 7 days: " + days.map(d => log[d] ?? 0).join(", ") }), { horizontalArrangement: Arrangement.SpaceBetween }, days.map(d => Column({ horizontalAlignment: Alignment.CenterHorizontally },
    Box(M.size(cell, high), { contentAlignment: Alignment.BottomCenter }, Box(M.size(12, Math.max(12, (log[d] ?? 0) / most * high)).background(d === today ? K.accent : log[d] ? K.soft : K.track, CircleShape))),
    Spacer(M.height(4)), say(letterOf(d, locale), 13, d === today ? SemiBold : Normal, d === today ? K.ink : K.soft)))); };

widget = {
  initialState: { skip: 0, start: null, cur: null, open: false, n: 0, cards: {}, log: {}, past: [] }, refreshMinutes: 720,
  leftOut: { small: ["undo"] },
  actions: {
    learn(ctx) { if (!ctx.state.cards[nameOf(ctx)]) answer(ctx, () => 0); },
    show(ctx) { ctx.state.open = true; },
    knew(ctx) { if (ctx.state.open) answer(ctx, old => Math.min(WAIT.length - 1, (old?.[0] ?? 0) + 1)); },
    forgot(ctx) { if (ctx.state.open) answer(ctx, () => 0); },
    undo(ctx) {
      const s = ctx.state, [name, old, day] = s.past.at(-1) ?? [];
      if (!name) return;
      s.past = s.past.slice(0, -1);
      if (old) s.cards[name] = old; else delete s.cards[name];
      s.log[day] = Math.max(0, (s.log[day] ?? 1) - 1);
      s.n = Math.max(0, s.n - 1);
      s.cur = name;
      s.open = !!old;
    },
  },
  timeline(ctx) { return midnights(ctx.now); },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.size, E = W < 150 || H < 130 ? 16 : 20, room = W - 2 * E, s = ctx.state, today = dayNow(ctx), w = BY[nameOf(ctx)], seen = !!s.cards[w[1]], quiz = seen && !s.open, rate = seen && s.open;
    const wide = f === "wide", small = f === "small", high = !wide && !small, low = wide && H < 160, beside = room >= 300, c = !high && H < 180 ? 32 : room < 130 ? 36 : 40, tight = small && (c < 36 || H < 190 || room < 130), t = s.log[today] ?? 0, run = streakOf(s.log, today);
    // The controls: Next word for a new one, Show meaning for one to repeat, then Forgot and Knew it.
    const main = quiz ? ["Show meaning", "show", "eye"] : ["Next word", "learn", "arrowRight"], go = disc(main[2], main[0], action(main[1]), K.accent, K.onAccent, c), undo = disc("arrowLeft", "Previous word", action("undo"), K.box, K.ink, c, M.size(c), s.past.length > 0);
    const forgot = disc("x", "Forgot", action("forgot"), K.box, K.ink, c), knew = disc("check", "Knew it", action("knew"), K.accent, K.onAccent, c);
    const both2 = (h, r = room) => Row(M.fillMaxWidth(), gapped(8), r < 130 ? [disc("x", "Forgot", action("forgot"), K.box, K.ink, h, M.weight(1).height(h)), disc("check", "Knew it", action("knew"), K.accent, K.onAccent, h, M.weight(1).height(h))] : [pill("Forgot", action("forgot"), K.box, K.ink, M.weight(1), h, r < 200 ? 13 : 15), pill("Knew it", action("knew"), K.accent, K.onAccent, M.weight(1), h, r < 200 ? 13 : 15)]);
    const root = (...parts) => Surface({ color: K.ground, contentColor: K.ink }, Column(M.fillMaxSize().padding(E), parts));
    if (low) { const bare = rate && !beside; return Surface({ color: K.ground, contentColor: K.ink }, Row(M.fillMaxSize().padding({ horizontal: E }), gapped(10), bare ? null : tag(w, 64, 40, 15),
      Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, say(w[1], wordSize(w[1], room - (bare ? 100 : beside ? 182 : 132), 20), Bold, K.ink), say(quiz ? "Meaning?" : short(w), 13, Normal, K.soft)), rate ? [forgot, knew] : [beside ? undo : null, go])); }
    // The head: the tag, the word and the English. Beside each other from 300 of room, else one under the other.
    const wordRoom = beside ? room - 64 - 24 - c - (wide ? c + 8 : 0) : room, size = wordSize(w[1], wordRoom, f === "large" ? 34 : 28), ms = size < 20 || room < 150 ? (W < 150 || c < 36 ? 13 : 15) : c < 36 ? 13 : 17, mean = tight ? short(w) : w[2], ml = Math.min(2, linesOf(mean, ms, wordRoom));
    const names = [say(w[1], size, Bold, K.ink), Spacer(M.height(c < 36 ? 2 : 4)), quiz ? say("Meaning?", ms, Medium, K.soft, M, { maxLines: 2, minLines: ml }) : say(mean, ms, Medium, K.soft, M, { maxLines: 2 })];
    const nameH = size * 1.2 + 4 + ml * ms * 1.3, gap = c < 36 ? 4 : 8, end = wide ? (rate ? [forgot, knew] : [undo, go]) : high ? undo : rate ? null : go;
    const head = beside ? Row(M.fillMaxWidth(), { verticalAlignment: Alignment.Top, horizontalArrangement: Arrangement.spacedBy(12) }, tag(w, 64, 56, 20), Column(M.weight(1), names), Row(gapped(8), end))
      : Column(M.fillMaxWidth(), tight && rate ? both2(c, 0) : Row(M.fillMaxWidth(), gapped(8), tag(w, room < 130 ? 54 : 66, c, room < 130 ? 13 : ms), Spacer(M.weight(1)), end), Spacer(M.height(gap)), names);
    const foot = high ? (rate ? both2(44) : pill(quiz && room < 130 ? "Show" : main[0], action(main[1]), K.accent, K.onAccent, M.fillMaxWidth(), 44)) : small && rate && !tight ? both2(40) : null, headH = beside ? Math.max(56, nameH) : c + gap + nameH;
    const rest = H - 2 * E - headH - (high ? 56 : foot ? 48 : 0);
    // The sentence: in a box where the box has room, else on the ground. Its English comes where both fit.
    const boxed = !small && W >= 170 && c >= 36 && rest >= 36 + 19.5 * linesOf(w[3], 15, room - 28), inner = boxed ? room - 28 : room, ss = room < 150 || c < 36 ? 13 : 15, g = c < 36 ? 6 : 12;
    const one = g + (boxed ? 24 : 0) + linesOf(w[3], ss, inner) * ss * 1.3, both = one + 6 + linesOf(w[4], ss, inner) * ss * 1.3, full = rest >= both, part = rest >= one;
    // What the room that is left can hold, the first things first: today, the week, my words, all words, the forms.
    let left = rest - (full ? both : one);
    const take = need => (part && left >= need ? ((left -= need), true) : false);
    const cards = Object.entries(s.cards).filter(([k]) => BY[k] && k !== w[1]), mine = cards.sort((a, b) => b[1][2] - a[1][2]).slice(0, 20).map(([k]) => BY[k]), listing = mine.length >= 4 ? mine : orderFrom(placeOf(ctx)).filter(k => !s.cards[k] && k !== w[1]).slice(0, 20).map(k => BY[k]);
    const day = f === "large" ? take(48) : (high || wide) && take(28), thin = !day && !high && take(16), days = day && high && take(62), slim = room < 260, pitch = (slim ? 44 : 37) * Math.min(ctx.fontScale, 1.2), least = slim ? 3 : 4, listed = days && H >= 480 && take(12 + 22 + least * pitch), k = listed ? least + Math.floor(Math.max(0, left - 32) / pitch) : 0;
    if (listed) left -= (k - least) * pitch;
    const all = days && room >= 200 && take(30), forms = high && boxed && full && take(12 + ss * 1.3 * linesOf(w[5], ss, inner)), grow = days && !listed && [1, 2, 3, 4, 5, 6].some(i => s.log[today - i]) ? Math.max(0, Math.min(44, left * 0.6)) : 0;
    const texts = [say(w[3], ss, SemiBold, K.ink, M, { maxLines: 5 }), full && (!quiz || linesOf(w[5], ss, inner) <= linesOf(w[4], ss, inner)) ? [Spacer(M.height(6)), say(quiz ? w[5] : w[4], ss, Normal, K.soft, M, { maxLines: 5 })] : null, forms && !quiz ? [Spacer(M.height(12)), say(w[5], ss, Normal, K.soft, M, { maxLines: 3 })] : null];
    const fixed = one + (full ? both - one : 0) + (forms ? 12 + ss * 1.3 * linesOf(w[5], ss, inner) : 0) - g, sentence = !part ? null : boxed ? Column((listed ? M.heightIn({ min: fixed }) : M.weight(1)).fillMaxWidth().background(K.box, RoundedCornerShape(16)).padding({ horizontal: 14, vertical: 12 }), { verticalArrangement: Arrangement.Center }, texts) : Column(M.fillMaxWidth(), texts);
    // Today's goal, the streak, the last 7 days, all words.
    const done = t >= GOAL, sum = done ? String(t) : t + " of " + GOAL, tick = done ? Icon("checkCircleFilled", M.size(16), { tint: K.accent }) : null, extra = run >= 2 ? run + "-day streak" : done ? "Goal reached" : null;
    const goal = thin ? [boxed ? Spacer(M.height(8)) : null, bar(t, M.fillMaxWidth().semantics({ contentDescription: sum + " words today" }))] : !day ? null : f === "large" ? [Spacer(M.height(12)), Row(M.fillMaxWidth(), gapped(6), tick, say(sum + " words today", 15, SemiBold, K.ink, M.weight(1)), extra && room >= 250 ? say(extra, 15, Normal, K.soft) : null), Spacer(M.height(8)), bar(t, M.fillMaxWidth())]
      : [Spacer(M.height(12)), Row(M.fillMaxWidth(), gapped(8), bar(t, M.weight(1)), tick, say(sum + (room > 200 ? " words today" : room > 130 || done ? " today" : ""), 13, Medium, K.ink))];
    const known = Object.keys(s.cards).filter(x => BY[x] && s.cards[x][0] >= KNOWN).length, total = Object.keys(s.cards).filter(x => BY[x]).length;
    const deck = all ? [Spacer(M.height(12)), say(total ? known + " known · " + (total - known) + " learning" + (room >= 270 ? " · " + (N - total) + " new" : "") : N + " words to learn", 13, Normal, K.soft)] : null;
    const row = o => Row(M.fillMaxWidth().fillParentMaxHeight(1 / k).clickable(openUrl(audioUrl(o))), gapped(12), slim
      ? Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, say((TAGS[o[0]] && W >= 170 ? o[0] + " " : "") + o[1], 13, SemiBold, K.ink), say(short(o), 13, Normal, K.soft))
      : [say(o[0], 15, Normal, K.soft, M.width(36)), say(o[1], 15, SemiBold, K.ink, M.width(108)), say(short(o), 15, Normal, K.soft, M.weight(1))], W < 170 ? null : Icon("speaker", M.size(16), { tint: K.soft, contentDescription: "Listen" }));
    const list = listed ? [Spacer(M.height(12)), say(mine.length >= 4 ? "My words" : "Coming up", 13, SemiBold, K.soft), LazyColumn(M.weight(1), items(listing, { key: o => o[1] }, row))] : null;
    return root(head, part ? Spacer(M.height(g)) : null, sentence, listed || (boxed && part) ? null : Spacer(M.weight(1)), goal, days ? [Spacer(M.height(12)), week(s.log, today, 28 + grow, ctx.locale, room)] : null, deck, list, foot ? [Spacer(M.height(high ? 12 : 8)), foot] : null);
  },
  lockScreen: {
    circular: ctx => { const t = ctx.state.log[dayNow(ctx)] ?? 0; return Box(M.fillMaxSize().padding(4).semantics({ contentDescription: "German words today, " + t + " of " + GOAL }), { contentAlignment: Alignment.Center },
      CircularProgressIndicator(M.fillMaxSize(), { progress: Math.min(1, t / GOAL), color: Color.White, trackColor: Color(0x40FFFFFF) }),
      Column(M.padding(6), { horizontalAlignment: Alignment.CenterHorizontally }, Icon("bookClosed", M.size(14)), Text(t, { fontSize: 17, fontWeight: Bold, lineHeight: 20 }))); },
    rectangular: ctx => { const w = BY[nameOf(ctx)], seen = !!ctx.state.cards[w[1]], quiz = seen && !ctx.state.open, tap = ctx.width >= 150 && !(seen && !quiz), room = ctx.width - (tap ? 72 : 40); return Row(M.fillMaxSize().padding({ start: 20, end: tap ? 6 : 20 }), mid,
      Column(M.weight(1).padding({ vertical: 9 }), ctx.height < 64 ? null : say(w[0], 11, Normal, Color.White), say(w[1], Math.max(11, Math.min(17, Math.floor(room / (w[1].length * 0.6)))), Bold, Color.White), say(quiz ? "Meaning?" : short(w), 11, Normal, Color.White)),
      !tap ? null : IconButton(M.size(40), { onClick: action(quiz ? "show" : "learn") }, Icon(quiz ? "eye" : "arrowRight", M.size(20), { contentDescription: quiz ? "Show meaning" : "Next word" }))); },
  },
};
