// German B2 vocabulary: a word with its article on a tag, the English, 1 example sentence, and Next word.
// A widget cannot play sound: the tag, with a speaker on it, opens a recording of the word and its sentence, which plays in the browser.
const M = Modifier, P = ColorProvider, { Normal, Medium, SemiBold, Bold } = FontWeight;
const K = { ground: P("#6B2AA0", "#451B69"), ink: P("#FFFFFF", "#FFFFFF"), soft: P("#DED0EA", "#CBC0D5"), box: P("#571F84", "#331150"), accent: P("#FFC9E1", "#FFC9E1"), onAccent: P("#451B69", "#451B69"), track: P("#844EB0", "#6E4D8A"), paper: P("#FFFFFF", "#EDEDED"), mate: P("#F3D350", "#F3D350"), mate2: P("#A5DDFE", "#A5DDFE") };
const TAGS = { der: K.mate2, die: K.accent, das: K.mate };   // a verb, adj or adv has K.paper

// [tag, word, English, sentence, its English, forms or synonym]
const WORDS = [
  ["die", "Umgebung", "surroundings", "Die Umgebung ist sehr ruhig.", "The surroundings are very quiet.", "Plural: die Umgebungen"],
  ["der", "Einfluss", "influence", "Das Wetter hat Einfluss auf uns.", "The weather has an influence on us.", "Plural: die Einflüsse"],
  ["das", "Verhalten", "behaviour", "Sein Verhalten überrascht mich.", "His behaviour surprises me.", "No plural"],
  ["die", "Entwicklung", "development", "Die Entwicklung geht schnell voran.", "Development is moving ahead quickly.", "Plural: die Entwicklungen"],
  ["der", "Vorteil", "advantage", "Das hat einen großen Vorteil.", "That has a big advantage.", "Plural: die Vorteile"],
  ["der", "Nachteil", "disadvantage", "Der hohe Preis ist ein Nachteil.", "The high price is a disadvantage.", "Plural: die Nachteile"],
  ["die", "Erfahrung", "experience", "Sie hat viel Erfahrung.", "She has a lot of experience.", "Plural: die Erfahrungen"],
  ["der", "Überblick", "overview", "Mir fehlt noch der Überblick.", "I still lack an overview.", "Plural: die Überblicke"],
  ["das", "Ergebnis", "result", "Das Ergebnis steht noch nicht fest.", "The result is not certain yet.", "Plural: die Ergebnisse"],
  ["die", "Maßnahme", "measure, step", "Diese Maßnahme war nötig.", "This measure was necessary.", "Plural: die Maßnahmen"],
  ["der", "Anspruch", "claim, entitlement", "Du hast Anspruch auf Urlaub.", "You are entitled to holiday.", "Plural: die Ansprüche"],
  ["die", "Forderung", "demand, claim", "Ihre Forderung ist berechtigt.", "Their demand is justified.", "Plural: die Forderungen"],
  ["der", "Verzicht", "going without", "Der Verzicht auf Zucker fällt schwer.", "Going without sugar is hard.", "Plural: die Verzichte"],
  ["das", "Vorurteil", "prejudice", "Vorurteile sind schwer abzubauen.", "Prejudices are hard to break down.", "Plural: die Vorurteile"],
  ["die", "Gewohnheit", "habit", "Das ist nur eine Gewohnheit.", "That is only a habit.", "Plural: die Gewohnheiten"],
  ["der", "Umgang", "dealing, handling", "Der Umgang mit Kritik ist wichtig.", "Dealing with criticism is important.", "No plural"],
  ["das", "Bewusstsein", "awareness", "Das Bewusstsein dafür wächst.", "Awareness of it is growing.", "No plural"],
  ["die", "Pflicht", "duty", "Wählen ist hier keine Pflicht.", "Voting is not a duty here.", "Plural: die Pflichten"],
  ["der", "Aufwand", "effort, expense", "Der Aufwand lohnt sich.", "The effort is worth it.", "No plural"],
  ["die", "Grundlage", "basis", "Vertrauen ist die Grundlage.", "Trust is the basis.", "Plural: die Grundlagen"],
  ["das", "Angebot", "offer", "Ich nehme das Angebot an.", "I accept the offer.", "Plural: die Angebote"],
  ["die", "Auswirkung", "effect, impact", "Die Auswirkungen sind spürbar.", "The effects are noticeable.", "Plural: die Auswirkungen"],
  ["der", "Vorschlag", "suggestion", "Dein Vorschlag gefällt mir.", "I like your suggestion.", "Plural: die Vorschläge"],
  ["die", "Bedingung", "condition", "Ich habe nur eine Bedingung.", "I have only one condition.", "Plural: die Bedingungen"],
  ["das", "Verständnis", "understanding", "Danke für Ihr Verständnis.", "Thank you for your understanding.", "No plural"],
  ["die", "Ursache", "cause", "Die Ursache ist unbekannt.", "The cause is unknown.", "Plural: die Ursachen"],
  ["der", "Zustand", "state, condition", "Das Auto ist in gutem Zustand.", "The car is in good condition.", "Plural: die Zustände"],
  ["das", "Merkmal", "feature", "Das ist ein typisches Merkmal.", "That is a typical feature.", "Plural: die Merkmale"],
  ["die", "Abhängigkeit", "dependence", "Die Abhängigkeit von Öl ist groß.", "The dependence on oil is great.", "Plural: die Abhängigkeiten"],
  ["der", "Ehrgeiz", "ambition", "Ihr fehlt der Ehrgeiz.", "She lacks ambition.", "No plural"],
  ["das", "Gehalt", "salary", "Das Gehalt kommt am Monatsende.", "The salary comes at the end of the month.", "Plural: die Gehälter"],
  ["die", "Bewerbung", "application", "Meine Bewerbung ist fertig.", "My application is ready.", "Plural: die Bewerbungen"],
  ["der", "Fachmann", "expert", "Frag lieber einen Fachmann.", "Better ask an expert.", "Plural: die Fachleute"],
  ["das", "Gerücht", "rumour", "Das ist nur ein Gerücht.", "That is only a rumour.", "Plural: die Gerüchte"],
  ["die", "Einstellung", "attitude", "Ich mag deine Einstellung.", "I like your attitude.", "Plural: die Einstellungen"],
  ["der", "Widerspruch", "contradiction", "Das ist ein klarer Widerspruch.", "That is a clear contradiction.", "Plural: die Widersprüche"],
  ["das", "Vertrauen", "trust", "Vertrauen braucht Zeit.", "Trust takes time.", "No plural"],
  ["die", "Gelegenheit", "opportunity", "Nutze die Gelegenheit!", "Use the opportunity!", "Plural: die Gelegenheiten"],
  ["der", "Fortschritt", "progress", "Du machst große Fortschritte.", "You are making great progress.", "Plural: die Fortschritte"],
  ["das", "Ereignis", "event", "Das Ereignis war einmalig.", "The event was unique.", "Plural: die Ereignisse"],
  ["die", "Nachfrage", "market demand", "Die Nachfrage steigt weiter.", "Demand keeps rising.", "Plural: die Nachfragen"],
  ["der", "Mangel", "lack, shortage", "Es gibt einen Mangel an Ärzten.", "There is a shortage of doctors.", "Plural: die Mängel"],
  ["das", "Bedürfnis", "need", "Jeder hat andere Bedürfnisse.", "Everyone has different needs.", "Plural: die Bedürfnisse"],
  ["verb", "vermeiden", "to avoid", "Ich möchte Stress vermeiden.", "I would like to avoid stress.", "vermied, hat vermieden"],
  ["verb", "beeinflussen", "to influence", "Musik beeinflusst meine Laune.", "Music influences my mood.", "beeinflusste, hat beeinflusst"],
  ["verb", "verzichten", "to do without", "Ich verzichte heute auf Kaffee.", "I am doing without coffee today.", "verzichtete, hat verzichtet"],
  ["verb", "behaupten", "to claim", "Er behauptet, krank zu sein.", "He claims to be ill.", "behauptete, hat behauptet"],
  ["verb", "überzeugen", "to convince", "Das Argument überzeugt mich.", "The argument convinces me.", "überzeugte, hat überzeugt"],
  ["verb", "erwähnen", "to mention", "Sie hat dich kurz erwähnt.", "She mentioned you briefly.", "erwähnte, hat erwähnt"],
  ["verb", "fördern", "to promote, support", "Sport fördert die Gesundheit.", "Sport promotes good health.", "förderte, hat gefördert"],
  ["verb", "scheitern", "to fail", "Der Plan ist gescheitert.", "The plan failed.", "scheiterte, ist gescheitert"],
  ["verb", "gelingen", "to succeed", "Der Kuchen ist mir gelungen.", "My cake turned out well.", "gelang, ist gelungen"],
  ["verb", "bewältigen", "to cope with", "Wir bewältigen das gemeinsam.", "We will cope with this together.", "bewältigte, hat bewältigt"],
  ["verb", "ermöglichen", "to enable", "Das Stipendium ermöglicht viel.", "The scholarship enables a lot.", "ermöglichte, hat ermöglicht"],
  ["verb", "nachweisen", "to prove", "Kannst du das nachweisen?", "Can you prove that?", "wies nach, hat nachgewiesen"],
  ["verb", "vorziehen", "to prefer", "Ich ziehe Tee dem Kaffee vor.", "I prefer tea to coffee.", "zog vor, hat vorgezogen"],
  ["verb", "zunehmen", "to increase", "Der Verkehr nimmt zu.", "Traffic is increasing.", "nahm zu, hat zugenommen"],
  ["verb", "abnehmen", "to decrease", "Das Interesse nimmt ab.", "Interest is decreasing.", "nahm ab, hat abgenommen"],
  ["verb", "beitragen", "to contribute", "Jeder kann etwas beitragen.", "Everyone can contribute something.", "trug bei, hat beigetragen"],
  ["verb", "verhindern", "to prevent", "Wir konnten den Unfall verhindern.", "We were able to prevent the accident.", "verhinderte, hat verhindert"],
  ["verb", "verursachen", "to cause", "Der Sturm verursachte Schäden.", "The storm caused damage.", "verursachte, hat verursacht"],
  ["verb", "betonen", "to stress", "Sie betont die Vorteile.", "She stresses the advantages.", "betonte, hat betont"],
  ["verb", "bezweifeln", "to doubt", "Das bezweifle ich stark.", "I strongly doubt that.", "bezweifelte, hat bezweifelt"],
  ["verb", "einschätzen", "to assess", "Ich kann ihn schwer einschätzen.", "I find him hard to assess.", "schätzte ein, hat eingeschätzt"],
  ["verb", "ablehnen", "to reject", "Er hat das Angebot abgelehnt.", "He rejected the offer.", "lehnte ab, hat abgelehnt"],
  ["verb", "zustimmen", "to agree", "Da stimme ich dir zu.", "I agree with you there.", "stimmte zu, hat zugestimmt"],
  ["verb", "erfordern", "to require", "Das erfordert viel Geduld.", "That requires a lot of patience.", "erforderte, hat erfordert"],
  ["verb", "umsetzen", "to implement", "Wir setzen die Idee jetzt um.", "We are implementing the idea now.", "setzte um, hat umgesetzt"],
  ["verb", "nachdenken", "to think, reflect", "Ich muss darüber nachdenken.", "I have to think about it.", "dachte nach, hat nachgedacht"],
  ["verb", "entstehen", "to arise, emerge", "Hier entsteht ein neuer Park.", "A new park is emerging here.", "entstand, ist entstanden"],
  ["verb", "berichten", "to report", "Die Zeitung berichtet darüber.", "The newspaper reports on it.", "berichtete, hat berichtet"],
  ["verb", "verlangen", "to demand", "Sie verlangt eine Erklärung.", "She demands an explanation.", "verlangte, hat verlangt"],
  ["verb", "unterstützen", "to support", "Meine Familie unterstützt mich.", "My family supports me.", "unterstützte, hat unterstützt"],
  ["verb", "anpassen", "to adapt, adjust", "Wir müssen den Plan anpassen.", "We have to adjust the plan.", "passte an, hat angepasst"],
  ["verb", "verschieben", "to postpone", "Wir verschieben den Termin.", "We are postponing the appointment.", "verschob, hat verschoben"],
  ["adj", "nachhaltig", "sustainable", "Wir wollen nachhaltig leben.", "We want to live sustainably.", "Synonym: dauerhaft"],
  ["adj", "zuverlässig", "reliable", "Sie ist sehr zuverlässig.", "She is very reliable.", "Synonym: verlässlich"],
  ["adj", "umstritten", "controversial", "Das Thema ist umstritten.", "The topic is controversial.", "Synonym: strittig"],
  ["adj", "überflüssig", "unnecessary", "Dieser Satz ist überflüssig.", "This sentence is unnecessary.", "Synonym: unnötig"],
  ["adj", "eigenständig", "independent", "Er arbeitet sehr eigenständig.", "He works very independently.", "Synonym: selbstständig"],
  ["adj", "angemessen", "appropriate", "Der Preis ist angemessen.", "The price is appropriate.", "Synonym: passend"],
  ["adj", "ausführlich", "detailed", "Sie hat es ausführlich erklärt.", "She explained it in detail.", "Synonym: detailliert"],
  ["adj", "gründlich", "thorough", "Lies den Vertrag gründlich.", "Read the contract thoroughly.", "Synonym: sorgfältig"],
  ["adj", "erheblich", "considerable", "Die Kosten sind erheblich.", "The costs are considerable.", "Synonym: beträchtlich"],
  ["adj", "entscheidend", "decisive", "Das ist der entscheidende Punkt.", "That is the decisive point.", "Synonym: ausschlaggebend"],
  ["adj", "vielfältig", "diverse", "Das Angebot ist vielfältig.", "The range is diverse.", "Synonym: divers"],
  ["adj", "mühsam", "laborious, tiring", "Der Weg war lang und mühsam.", "The way was long and tiring.", "Synonym: anstrengend"],
  ["adj", "fähig", "capable", "Sie ist zu allem fähig.", "She is capable of anything.", "Synonym: imstande"],
  ["adj", "gegenseitig", "mutual", "Wir helfen uns gegenseitig.", "We help each other.", "Synonym: wechselseitig"],
  ["adv", "offenbar", "apparently", "Er ist offenbar schon weg.", "He has apparently left already.", "Synonym: anscheinend"],
  ["adv", "allerdings", "however", "Das ist allerdings teuer.", "That is expensive, however.", "Synonym: jedoch"],
  ["adv", "mittlerweile", "by now, meanwhile", "Mittlerweile geht es mir gut.", "By now I am doing well.", "Synonym: inzwischen"],
  ["adv", "dennoch", "nevertheless", "Es regnet, dennoch gehe ich raus.", "It is raining; nevertheless I am going out.", "Synonym: trotzdem"],
  ["adv", "letztendlich", "ultimately", "Letztendlich hatte sie recht.", "Ultimately, she was right.", "Synonym: schließlich"],
  ["adv", "ohnehin", "anyway", "Ich muss ohnehin einkaufen.", "I have to go shopping anyway.", "Synonym: sowieso"],
  ["adj", "vergeblich", "in vain", "Ich habe vergeblich gewartet.", "I waited in vain.", "Synonym: umsonst"],
  ["adj", "häufig", "frequent", "Das ist ein häufiger Fehler.", "That is a frequent mistake.", "Synonym: oft"],
  ["adj", "spürbar", "noticeable", "Es ist spürbar kälter geworden.", "It has become noticeably colder.", "Synonym: merklich"],
  ["adj", "verpflichtet", "obliged", "Ich bin dazu verpflichtet.", "I am obliged to do so.", "Synonym: gezwungen"],
  ["adj", "einheitlich", "uniform", "Es gibt keine einheitliche Regel.", "There is no uniform rule.", "Synonym: gleichartig"],
];
const N = WORDS.length;
const DAY = 86400000, dayNow = ctx => Math.floor((ctx.now - new Date(ctx.now).getTimezoneOffset() * 60000) / DAY);
const placeOf = ctx => (dayNow(ctx) + ctx.state.skip) % N;                       // 1 word on each day, more by Next word
const wordAt = place => WORDS[((place + N) % N) * 37 % N];                         // nouns, verbs and adjectives mixed. 37 and 100 share no factor
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

const mid = { verticalAlignment: Alignment.CenterVertically };
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const pill = (text, onClick, fill, ink, m = M, high = 40) => Button(m.height(high), { onClick, shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: fill, contentColor: ink }), contentPadding: PaddingValues({ horizontal: 12 }) }, say(text, 15, SemiBold));
const disc = (icon, says, onClick, fill, ink, size) => FilledIconButton(M.size(size), { onClick, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: fill, contentColor: ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));
// The recordings of audio/ (made by tools/make_audio.py), at 1 commit: after new audio, put the new commit here.
const AUDIO = "https://cdn.jsdelivr.net/gh/chfaizanali2001-a11y/german-b2-vocab-phone-widget@1ac1cc0/audio/", ASCII = { ä: "ae", ö: "oe", ü: "ue", ß: "ss" };
const audioUrl = w => AUDIO + w[1].toLowerCase().replace(/[äöüß]/g, c => ASCII[c]) + ".mp3";
const tag = (w, wide, high, size) => { const parts = [say(w[0], size, Bold, K.onAccent), Icon("speaker", M.size(high > 40 ? 20 : 16), { tint: K.onAccent, bold: true, contentDescription: "Listen to " + w[1] })];
  return Box(M.size(wide, high).background(TAGS[w[0]] ?? K.paper, RoundedCornerShape(12)).clickable(openUrl(audioUrl(w))), { contentAlignment: Alignment.Center }, high > 40 ? Column({ horizontalAlignment: Alignment.CenterHorizontally }, parts) : Row({ ...mid, horizontalArrangement: Arrangement.spacedBy(3) }, parts)); };
const linesOf = (text, size, room) => Math.ceil(text.length * 0.56 * size / room + 0.1);
const wordSize = (word, room, most) => [34, 28, 20, 17, 15].find(s => s <= most && word.length * 0.64 * s <= room) ?? 13;

widget = {
  initialState: { skip: 0 }, refreshMinutes: 720,
  leftOut: { small: ["back"] },
  actions: {
    next(ctx) { ctx.state.skip = (ctx.state.skip + 1) % N; },
    back(ctx) { ctx.state.skip = (ctx.state.skip + N - 1) % N; },
  },
  timeline(ctx) { return midnights(ctx.now); },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.size, E = W < 150 || H < 130 ? 16 : 20, room = W - 2 * E, place = placeOf(ctx), w = wordAt(place);
    const wide = f === "wide", small = f === "small", high = !wide && !small, low = wide && H < 160, beside = room >= 300, c = !high && H < 180 ? 32 : room < 130 ? 36 : 40;
    const next = disc("arrowRight", "Next word", action("next"), K.accent, K.onAccent, c), back = disc("arrowLeft", "Previous word", action("back"), K.box, K.ink, c);
    const root = (...parts) => Surface({ color: K.ground, contentColor: K.ink }, Column(M.fillMaxSize().padding(E), parts));
    if (low) return Surface({ color: K.ground, contentColor: K.ink }, Row(M.fillMaxSize().padding({ horizontal: E }), { ...mid, horizontalArrangement: Arrangement.spacedBy(10) },
      tag(w, 64, 40, 15), Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, say(w[1], wordSize(w[1], room - 132 - (beside ? 50 : 0), 20), Bold, K.ink), say(w[2], 13, Normal, K.soft)), beside ? back : null, next));
    // The head: the tag, the word and the English. Beside each other from 300 of room, else one under the other.
    const wordRoom = beside ? room - 64 - 24 - c - (wide ? c + 8 : 0) : room, size = wordSize(w[1], wordRoom, f === "large" ? 34 : 28), ms = size < 20 || room < 150 ? (W < 150 || c < 36 ? 13 : 15) : c < 36 ? 13 : 17, ml = Math.min(2, linesOf(w[2], ms, wordRoom));
    const names = [say(w[1], size, Bold, K.ink), Spacer(M.height(c < 36 ? 2 : 4)), say(w[2], ms, Medium, K.soft, M, { maxLines: 2 })], forms = high && H >= 480 && W >= 170 ? w[5] : null, formed = forms ? [Spacer(M.height(6)), say(forms, 15, Normal, K.soft, M, { maxLines: 2 })] : null;
    const nameH = size * 1.2 + 4 + ml * ms * 1.3 + (forms ? 6 + 19.5 * linesOf(forms, 15, wordRoom) : 0), gap = c < 36 ? 4 : 8;
    const head = beside ? Row(M.fillMaxWidth(), { verticalAlignment: Alignment.Top, horizontalArrangement: Arrangement.spacedBy(12) }, tag(w, 64, 56, 20), Column(M.weight(1), names, formed), wide ? Row(M, { horizontalArrangement: Arrangement.spacedBy(8) }, back, next) : back)
      : Column(M.fillMaxWidth(), Row(M.fillMaxWidth(), { ...mid, horizontalArrangement: Arrangement.spacedBy(8) }, tag(w, room < 130 ? 54 : 66, c, room < 130 ? 13 : ms), Spacer(M.weight(1)), small ? null : back, high ? null : next), Spacer(M.height(gap)), names, formed);
    const headH = beside ? Math.max(56, nameH) : c + gap + nameH, footH = high ? 12 + 44 : 0, foot = high ? [Spacer(M.height(12)), pill("Next word", action("next"), K.accent, K.onAccent, M.fillMaxWidth(), 44)] : null;
    const rest = H - 2 * E - headH - footH;
    // The sentence: in a box where the box has room, else on the ground. Its English comes where both fit.
    const boxed = !small && W >= 170 && c >= 36 && rest >= 36 + 19.5 * linesOf(w[3], 15, room - 28), inner = boxed ? room - 28 : room, ss = room < 150 || c < 36 ? 13 : 15, l1 = linesOf(w[3], ss, inner), l2 = linesOf(w[4], ss, inner), pad = boxed ? 24 : 0, g = c < 36 ? 6 : 12;
    const one = g + pad + l1 * ss * 1.3, both = one + 6 + l2 * ss * 1.3, full = rest >= both, part = rest >= one;
    const texts = [say(w[3], ss, SemiBold, K.ink, M, { maxLines: 5 }), full ? [Spacer(M.height(6)), say(w[4], ss, Normal, K.soft, M, { maxLines: 5 })] : null];
    // The earlier words, in tall and large, in the room that is left.
    const twoLine = room < 260, pitch = (twoLine ? 42 : 37) * Math.min(ctx.fontScale, 1.2), spare = rest - both - 12, titled = spare - 24 >= 4 * pitch, k = Math.floor((spare - (titled ? 24 : 0)) / pitch), listed = high && full && (W >= 170 || H >= 480) && k >= 3;
    const extra = high && boxed && !listed && !forms && rest - both >= 12 + 19.5 * linesOf(w[5], 15, inner) ? [Spacer(M.height(12)), say(w[5], 15, Normal, K.soft, M, { maxLines: 3 })] : null;   // its forms, where no earlier words fit
    const sentence = !part ? null : boxed ? Column((listed ? M : M.weight(1)).fillMaxWidth().background(K.box, RoundedCornerShape(16)).padding({ horizontal: 14, vertical: 12 }), { verticalArrangement: Arrangement.Center }, texts, extra) : Column(M.fillMaxWidth(), texts);
    const row = o => Row(M.fillMaxWidth().fillParentMaxHeight(1 / k), { ...mid, horizontalArrangement: Arrangement.spacedBy(12) }, twoLine
      ? Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, say((TAGS[o[0]] && W >= 170 ? o[0] + " " : "") + o[1], 13, SemiBold, K.ink), say(o[2].split(",")[0], 13, Normal, K.soft))
      : [say(o[0], 15, Normal, K.soft, M.width(36)), say(o[1], 15, SemiBold, K.ink, M.width(116)), say(o[2].split(",")[0], 15, Normal, K.soft, M.weight(1))]);
    const list = listed ? [Spacer(M.height(12)), titled ? say("Earlier words", twoLine ? 13 : 15, Normal, K.soft) : null, LazyColumn(M.weight(1), items(Array.from({ length: 20 }, (_, i) => wordAt(place - 1 - i)), { key: o => o[1] }, row))] : null;
    return root(head, part ? Spacer(M.height(g)) : null, sentence, list, listed || (boxed && part) ? null : Spacer(M.weight(1)), foot);
  },
  lockScreen: {
    circular: ctx => Box(M.fillMaxSize().padding(4).semantics({ contentDescription: "German word " + (placeOf(ctx) + 1) + " of " + N }), { contentAlignment: Alignment.Center },
      CircularProgressIndicator(M.fillMaxSize(), { progress: (placeOf(ctx) + 1) / N, color: Color.White, trackColor: Color(0x40FFFFFF) }),
      Column(M.padding(6), { horizontalAlignment: Alignment.CenterHorizontally }, Icon("bookClosed", M.size(14)), Text(placeOf(ctx) + 1, { fontSize: 17, fontWeight: Bold, lineHeight: 20 }))),
    rectangular: ctx => { const w = wordAt(placeOf(ctx)), tap = ctx.width >= 150, room = ctx.width - (tap ? 72 : 40); return Row(M.fillMaxSize().padding({ start: 20, end: tap ? 6 : 20 }), mid,
      Column(M.weight(1).padding({ vertical: 9 }), ctx.height < 64 ? null : say(w[0], 11, Normal, Color.White), say(w[1], Math.max(11, Math.min(17, Math.floor(room / (w[1].length * 0.6)))), Bold, Color.White), say(w[2].split(",")[0], 11, Normal, Color.White)),
      !tap ? null : IconButton(M.size(40), { onClick: action("next") }, Icon("arrowRight", M.size(20), { contentDescription: "Next word" }))); },
  },
};
