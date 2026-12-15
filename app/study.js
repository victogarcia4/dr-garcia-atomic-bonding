"use strict";
const lesson={
  "kind": "bonds",
  "question": "What holds the particles together?",
  "intro": "Choose two interactions. Look for the particles involved and the location of the electrons.",
  "labels": [
    "Interaction",
    "Electrons",
    "Example",
    "Clue in the model"
  ],
  "rows": [
    [
      "Ionic",
      "Opposite charges attract",
      "A cation attracts an anion.",
      "Transfer creates the ions. The attraction between them is the bond.",
      "Na⁺ and Cl⁻ in solid salt",
      "Alternating ions form a repeating lattice.",
      3
    ],
    [
      "Nonpolar covalent",
      "Equal sharing",
      "Two atoms share one or more electron pairs.",
      "Identical atoms pull equally on a shared pair.",
      "H₂ or O₂",
      "One line represents one pair. Two lines represent two pairs.",
      4
    ],
    [
      "Polar covalent",
      "Unequal sharing",
      "Two atoms share a pair unevenly.",
      "The more electronegative atom draws the pair closer.",
      "O–H within water",
      "Partial charges appear at opposite ends of the bond.",
      5
    ],
    [
      "Hydrogen bond",
      "Partial charges attract",
      "A hydrogen attached to an electronegative atom is attracted to another electronegative atom with an available electron pair.",
      "The donor retains its covalent bond to hydrogen.",
      "Between water molecules and between complementary DNA bases",
      "A dotted line spans the gap between molecules in the water model.",
      6
    ]
  ],
  "take": [
    "An ionic crystal contains ions. A hydrogen molecule contains two atoms sharing a pair equally.",
    "An ion carries a net charge. The two ends of a polar bond have partial charges.",
    "The ions in NaCl carry full charges. Neighboring water molecules attract through partial charges.",
    "Both bonds share electrons. Ask whether each atom pulls with the same strength.",
    "Hydrogen gas shares electrons equally. A hydrogen bond needs a polarized donor.",
    "Within one water molecule, look for polar covalent bonds. Between two, look for a hydrogen bond."
  ],
  "features": [
    [
      "Valence shell",
      1,
      36.2,
      50,
      "Only outer electrons are counted here. Chlorine starts with seven. A new electron completes its octet."
    ],
    [
      "Chloride ion",
      2,
      69,
      50,
      "After gaining an electron, chlorine has 17 protons and 18 electrons. The resulting anion is chloride."
    ],
    [
      "Salt lattice",
      3,
      50,
      50,
      "The ratio is one to one, but each ion attracts several neighbors. Solid NaCl consists of a repeating lattice."
    ],
    [
      "Oxygen in water",
      5,
      50,
      44,
      "Oxygen attracts the shared electrons more strongly than hydrogen. Its end of this bent molecule is partially negative."
    ],
    [
      "Hydration shell",
      7,
      31,
      50,
      "The partially negative oxygen of water faces Na⁺. Around Cl⁻, the positive ends point inward."
    ]
  ],
  "conditions": [
    [
      "Sodium loses one electron",
      "A neutral sodium atom has 11 protons and 11 electrons.",
      2
    ],
    [
      "Two oxygen atoms bond",
      "Both atoms have the same electronegativity.",
      4
    ],
    [
      "Two water molecules separate",
      "A hydrogen bond connects neighbors. Each water molecule has two O–H bonds.",
      6
    ]
  ],
  "quiz": [
    [
      "A particle has 11 protons and 10 electrons. What is its charge?",
      [
        "−1",
        "+1",
        "0"
      ],
      1,
      "Eleven positive charges offset ten negative charges, leaving one positive charge.",
      2
    ],
    [
      "What holds neighboring ions together in solid NaCl?",
      [
        "Shared electron pairs",
        "Hydrogen bonds",
        "Attraction between opposite charges"
      ],
      2,
      "Electron transfer creates ions. Electrostatic attraction holds the lattice together.",
      3
    ],
    [
      "What do the two lines in O=O represent?",
      [
        "Two shared pairs",
        "Two transferred electrons",
        "Two hydrogen bonds"
      ],
      0,
      "Each line represents one pair of shared electrons.",
      4
    ],
    [
      "Why is a water molecule polar overall?",
      [
        "It has a net negative charge.",
        "Its unequal sharing and bent shape leave a net dipole.",
        "It contains an ionic bond."
      ],
      1,
      "The two O–H bond dipoles do not cancel in a bent molecule. Total charge remains zero.",
      5
    ],
    [
      "Which end of water points toward chloride?",
      [
        "Oxygen",
        "Neither end preferentially",
        "Hydrogen"
      ],
      2,
      "The partially positive hydrogens are attracted to the negative chloride ion.",
      7
    ]
  ],
  "note": "A full outer shell is a useful pattern for many main-group atoms. Hydrogen fills its first shell with two electrons. The octet rule has exceptions. Neutral sodium has shells of 2, 8 and 1 electrons. The transferred outer electron leaves a full second shell.",
  "model": "The circles count valence electrons. They do not show actual electron trajectories. The NaCl crystal is a small fragment. Colors identify sodium in blue, chloride in green, oxygen in red and hydrogen in white. Distances, speeds and particle sizes are illustrative.",
  "outline": "2.2 E–G",
  "slides": "12–26",
  "sources": [
    [
      "2.2 Chemical Bonds",
      "2-2-chemical-bonds"
    ],
    [
      "2.3 Chemical Reactions",
      "2-3-chemical-reactions"
    ]
  ],
  "visuals": [
    "A rotating salt lattice of blue sodium and green chloride sits among bent molecules with a red oxygen and two white hydrogens.",
    "One gold dot surrounds sodium and seven surround chlorine. Only outer electrons appear. Circles represent shells, not electron paths.",
    "One dot crosses from sodium to chlorine. The resulting ions are labeled Na⁺ and Cl⁻. The full inner shell of sodium is omitted.",
    "Alternating blue and green ions assemble in a three-dimensional lattice with equal numbers of the two ions.",
    "Two white hydrogen atoms share a pair. Two red oxygen atoms then appear with a double bond.",
    "Two white hydrogens attach to a red oxygen at an angle. Partial charges mark the ends of the molecule.",
    "A dotted connection comes and goes between a white hydrogen and a neighboring red oxygen. Both bent molecules stay intact.",
    "Water surrounds two separated ions. Red oxygen points inward around blue sodium, and white hydrogen points inward around green chloride."
  ]
};
const $ = (id) => document.getElementById(id);
const video = $("film"),
  sound = $("listen"),
  experiment = $("explain");
let player = video,
  current = -1,
  shortcuts = true;
try {
  shortcuts = localStorage.getItem("atomic-bonding-keys") !== "off";
} catch {}
// Browsers commonly block external caption requests under file://.
if (location.protocol === "file:" && typeof VTTCue === "function") {
  const track = video.querySelector("track");
  track.remove();
  const local = video.addTextTrack("captions", "English", "en");
  local.mode = "hidden";
  for (const ch of chapters)
    for (const [start, end, text] of ch.lines)
      local.addCue(new VTTCue(start, end + 0.14, text));
}
const slides=chapters.map((_,i)=>"s"+i);
const descriptions=lesson.visuals;
const stamp = (t) =>
  String(Math.floor(t / 60)).padStart(2, "0") +
  ":" +
  String(Math.floor(t % 60)).padStart(2, "0");
const press = (el, b) => el.setAttribute("aria-pressed", String(b));
$("chapters").innerHTML = chapters
  .map(
    (ch, i) =>
      "<button><b>0" +
      (i + 1) +
      "</b><span>" +
      ch.title +
      "</span><time>" +
      stamp(ch.start) +
      "</time></button>",
  )
  .join("");
const buttons = [...$("chapters").children];
buttons.forEach(
  (b, i) => (b.onclick = () => jump(chapters[i].start + 0.46, !player.paused)),
);
function update() {
  const t = player.currentTime;
  const n = Math.max(
    0,
    chapters.findLastIndex((ch) => ch.start <= t),
  );
  const ch = chapters[n];
  if (n !== current) {
    buttons.forEach((b, i) => b.setAttribute("aria-current", String(i === n)));
    $("where").textContent = "0" + (n + 1) + "  /  " + ch.loc;
    const still = $("still").querySelector("img");
    still.src = "media/" + slides[n] + ".jpg";
    still.alt = descriptions[n];
    current = n;
  }
  const phrase = ch.lines.findLast((l) => l[0] <= t);
  $("words").textContent =
    t >= ch.end
      ? "Created by Dr. Victor Garcia Martinez, MSN-FNP, RN · Lone Star College-North Harris"
      : phrase?.[2] || descriptions[n];
  $("watch").textContent = player.ended
    ? "Replay journey"
    : player.paused
      ? "Play journey"
      : "Pause journey";
}
function toggle() {
  if (player.paused)
    player.play().catch(() => {
      $("words").textContent = "Use the media controls to start playback.";
    });
  else player.pause();
}
function jump(t, resume = false, focus = false) {
  experiment.pause();
  player.pause();
  player.currentTime = t;
  update();
  if (resume) toggle();
  if (focus) {
    $("journey").focus();
    $("journey").scrollIntoView({ block: "start" });
  }
}
function mode(reduce) {
  const next = reduce ? sound : video;
  if (next === player) return;
  player.pause();
  const t = player.currentTime;
  next.preload = "metadata";
  next.volume = player.volume;
  next.muted = player.muted;
  next.playbackRate = player.playbackRate;
  next.currentTime = t;
  player = next;
  video.hidden = reduce;
  $("still").hidden = !reduce;
  press($("motion"), reduce);
  $("cc").hidden = reduce;
  update();
}
$("watch").onclick = toggle;
$("motion").onclick = () => mode(player === video);
document.addEventListener("lsc-accessibility-change", (e) =>
  mode(e.detail.reduceMotion),
);
mode(window.LSCAccessibility?.prefersReducedMotion() || false);
for (const el of [sound, video]) {
  for (const ev of ["play", "timeupdate", "pause", "ended", "seeked"])
    el.addEventListener(ev, () => {
      if (el === player) update();
    });
  el.onplay = () => experiment.pause();
  el.onratechange = () => {
    if (el === player) {
      $("rate").value = el.playbackRate + "×";
      experiment.playbackRate = el.playbackRate;
    }
  };
  el.onvolumechange = () => {
    experiment.volume = el.volume;
    experiment.muted = el.muted;
  };
}
experiment.onplay = () => player.pause();
$("rate").onchange = () =>
  (player.defaultPlaybackRate = player.playbackRate =
    parseFloat($("rate").value));
function captions() {
  const track = video.textTracks[0];
  track.mode = track.mode === "showing" ? "disabled" : "showing";
  press($("cc"), track.mode === "showing");
}
$("cc").onclick = captions;
video.textTracks.onchange = () =>
  press($("cc"), video.textTracks[0].mode === "showing");
update();
function showDialog(script) {
  player.pause();
  experiment.pause();
  $("dialogtitle").textContent = script ? "Transcript" : "Keyboard shortcuts";
  $("inside").innerHTML = script
    ? '<a href="transcript.txt">Descriptive transcript</a>' +
      chapters
        .map(
          (ch, i) =>
            "<h3>" +
            ch.title +
            '</h3><p class="muted">' +
            descriptions[i] +
            "</p>" +
            ch.lines
              .map(
                ([t, end, s]) =>
                  '<button data-sec="' +
                  t +
                  '"><time>' +
                  stamp(t) +
                  "</time>" +
                  s +
                  "</button>",
              )
              .join(""),
        )
        .join("")
    : "<p><b>K</b> plays or pauses the journey.</p><p><b>J</b> goes back 10 seconds. <b>L</b> skips ahead 10 seconds.</p><p><b>C</b> toggles video captions.</p><p><b>T</b> opens the transcript. Select a line to hear it.</p><p><b>Alt + A</b> opens accessibility preferences.</p><p><b>Escape</b> closes a dialog.</p><p>These shortcuts are active outside media controls, form fields and dialogs.</p>";
  if (!script) {
    const label = document.createElement("label"),
      checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = shortcuts;
    checkbox.onchange = () => {
      shortcuts = checkbox.checked;
      try {
        localStorage.setItem("atomic-bonding-keys", shortcuts ? "on" : "off");
      } catch {}
    };
    label.append(checkbox, "Enable single-letter shortcuts");
    $("inside").prepend(label);
  }
  $("modal").showModal();
  $("modal").scrollTop = 0;
}
$("inside").onclick = (e) => {
  const b = e.target.closest("[data-sec]");
  if (b) {
    $("modal").close();
    jump(+b.dataset.sec, true, true);
  }
};
$("script").onclick = () => showDialog(true);
$("keys").onclick = () => showDialog(false);
$("close").onclick = () => $("modal").close();
document.addEventListener("keydown", (e) => {
  if (
    !shortcuts ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    document.querySelector("dialog[open]") ||
    e.target.closest("input,select,audio,video,textarea")
  )
    return;
  const key = e.key.toLowerCase();
  if (key === "k") toggle();
  if (key === "j" || key === "l")
    jump(
      Math.max(
        0,
        Math.min(
          player.duration || chapters.at(-1).end+4,
          player.currentTime + (key === "j" ? -10 : 10),
        ),
      ),
      !player.paused,
    );
  if (key === "c" && player === video) captions();
  if (key === "t") showDialog(true);
});
const features=lesson.features.map(([name,i,x,y,desc])=>[name,"s"+i,x,y,desc,chapters[i].start+.5]);
function selectFeature(i) {
  const [name, n, x, y, body] = features[i];
  $("anatomy").src = "media/" + n + ".jpg";
  $("anatomy").alt = "The ring marks " + name + ". " + body;
  $("pin").style.left = x + "%";
  $("pin").style.top = y + "%";
  $("structureText").innerHTML =
    "<h3>" + name + "</h3><p>" + body + "</p><button>Review the scene</button>";
  $("structureText").querySelector("button").onclick = () =>
    jump(features[i][5], true, true);
  [...$("structures").children].forEach((b, j) => press(b, i === j));
}
features.forEach(([name], i) => {
  const b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => {
    player.pause();
    selectFeature(i);
  };
  $("structures").append(b);
});
selectFeature(0);
document.querySelectorAll("[data-view]").forEach(
  (b) =>
    (b.onclick = () => {
      player.pause();
      experiment.pause();
      document.querySelectorAll("[data-view]").forEach((a) => {
        press(a, a === b);
        $(a.dataset.view).hidden = a !== b;
      });
    }),
);
function condition() {
  player.pause();
  experiment.pause();
  const i = $("condition").selectedIndex;
  $("changed").textContent = $("condition").options[i].text;
  $("normal").textContent=lesson.conditions[i][1];
  $("result").textContent = cases[i];
  experiment.defaultPlaybackRate = player.playbackRate;
  experiment.src = "media/case" + i + ".mp3";
  experiment.playbackRate = player.playbackRate;
  document.querySelector(".review").onclick = () =>
    jump(chapters[lesson.conditions[i][2]].start+.5, true, true);
}
$("condition").onchange = condition;
condition();
const quiz=lesson.quiz.map(([q,opts,ans,desc,i])=>[q,opts,ans,desc,chapters[i].start+.5]);
let index = 0,
  score = 0,
  marked = false;
function ask(focus) {
  marked = false;
  $("feedback").textContent = "";
  $("revisit").hidden = true;
  $("submit").hidden = false;
  $("submit").textContent = "Check answer";
  const [q, options] = quiz[index];
  $("practice").innerHTML =
    "<fieldset><legend>" +
    (index + 1) +
    " of 5 · " +
    q +
    "</legend>" +
    options
      .map(
        (s, i) =>
          '<label><input type="radio" name="option" value="' +
          i +
          '">' +
          s +
          "</label>",
      )
      .join("") +
    "</fieldset>";
  if (focus) $("practice").querySelector("input").focus();
}
$("reset").onclick = () => {
  index = score = 0;
  ask(true);
};
$("submit").onclick = () => {
  if (marked) {
    if (++index < quiz.length) return ask(true);
    $("submit").hidden = $("revisit").hidden = true;
    $("practice").textContent = "";
    $("feedback").textContent = "You answered " + score + " of 5 correctly.";
    $("reset").focus();
    return;
  }
  const answer = $("practice").querySelector("input:checked");
  if (!answer) {
    $("feedback").textContent = "Choose one answer first.";
    return;
  }
  const correct = +answer.value === quiz[index][2];
  if (correct) score++;
  $("feedback").textContent =
    (correct ? "Correct. " : "Review this idea. ") + quiz[index][3];
  $("practice").querySelector("fieldset").disabled = true;
  marked = true;
  $("revisit").hidden = false;
  $("revisit").onclick = () => jump(quiz[index][4], true, true);
  $("submit").textContent = index === 4 ? "See score" : "Next question";
};
ask(false);

const pickers = [$("pathA"),$("pathB")];
const seekScene = n => jump(chapters[n].start + .5,true,true);
function compare(changed){
  const other = 1-changed;
  if(pickers[0].value === pickers[1].value) pickers[other].value = pickers[changed].dataset.previous;
  const ids = pickers.map(p=>Number(p.dataset.previous=p.value));
  const rows = ids.map(i=>lesson.rows[i]);
  if(lesson.kind==="fluids"){
    const [lo,hi]=[...rows].sort((a,b)=>Number(a[2])-Number(b[2]));
    const diff=hi[2]-lo[2];
    const ratio=Number(Math.pow(10,diff).toPrecision(3)).toLocaleString("en-US");
    $("takeaway").textContent=diff===0 ? "Both example samples have the same pH and hydrogen ion activity." :
       "At pH "+lo[2]+", the "+lo[0].toLowerCase()+" sample has about "+ratio+" times the hydrogen ion activity of the "+hi[0].toLowerCase()+" sample at pH "+hi[2]+". The pH difference is "+diff.toFixed(2)+".";
  } else {
    const [a,b]=[...ids].sort();
    $("takeaway").textContent=lesson.take[["01","02","03","12","13","23"].indexOf(String(a)+b)];
  }
  $("comparison").replaceChildren(...rows.map(([name,key,...rest])=>{
    const el=document.createElement("article");
    const scene=rest.pop();
    el.innerHTML="<h3>"+name+"</h3><strong>"+(lesson.kind==="fluids"?"pH ":"")+key+"</strong><dl>"+
      rest.map((s,j)=>"<dt>"+lesson.labels[j]+"</dt><dd>"+s+"</dd>").join("")+"</dl><button>Review "+name+"</button>";
    el.querySelector("button").onclick=()=>seekScene(scene);
    return el;
  }));
}
pickers.forEach((p,i)=>{
  lesson.rows.forEach(([name],j)=>p.add(new Option(name,j)));
  p.selectedIndex=i;
  p.onchange=()=>{player.pause(); experiment.pause(); compare(i);};
});
compare(0);
