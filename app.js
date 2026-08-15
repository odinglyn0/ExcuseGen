const Excuses = [
  "The uniform was still damp after being washed last night",
  "The school jumper was left at a grandparent's house over the weekend",
  "The trousers/skirt no longer fit and a replacement is being arranged",
  "A drink was spilled on the uniform before school",
  "The school shoes gave way this morning, so a spare pair had to be worn",
  "The PE gear was mixed up with a sibling's kit",
  "The washing machine stopped during the wash last night",
  "The uniform shop did not have the right size in stock",
  "The replacement uniform has not arrived yet",
  "The school jumper was accidentally taken in another child's sports bag",
  "A zip/button broke while getting ready this morning",
  "The uniform is still packed after a house move",
  "The uniform got soaked in the rain yesterday and did not dry overnight",
  "The blazer has been misplaced and is still being looked for",
  "A detergent reaction meant the uniform had to be washed again",
  "Part of the uniform shrank in the dryer",
  "The uniform bag was forgotten after staying with family",
  "The uniform was damaged during an after-school activity",
  "An ink stain needs to be treated before the item can be worn again",
  "A new school jumper has been ordered because the current one is too small",
  "The uniform was left at a friend's house after the weekend",
  "The school shoes are being repaired",
  "The school tie has been misplaced",
  "The uniform was left in the car, which is currently at the garage",
  "A power cut interrupted the washing overnight",
  "The trousers/skirt are being altered",
  "The PE kit is still on order, so suitable alternative clothes were worn",
  "The uniform was mixed up with another student's after training",
  "The blazer was left at the dry cleaners",
  "The uniform is worn out and a replacement is being sourced",
  "The uniform was not repacked after a family trip",
  "The washing line came down overnight during bad weather",
  "A medical appointment ran late this morning",
  "The uniform got muddy at training yesterday evening",
  "Sizing for the new school year is still being sorted",
  "New school shoes are being arranged because the current pair is too tight",
  "The school jumper has been missing since PE class",
  "The uniform was drying on the radiator and is still damp",
  "The waistband on the trousers/skirt needs repair",
  "The coat and blazer were both wet after the weather yesterday",
  "The uniform was packed with items for a school trip by mistake",
  "There was an unexpected appointment this morning and we were rushed",
  "The uniform was left in a laundry basket that was missed",
  "New school shoes are being broken in, so another pair was worn today",
  "A button came off the blazer and needs to be sewn back on",
  "The uniform was swapped by mistake after a match or training session",
  "Heavy rain delayed the journey and there was no time to change after arriving",
  "A family transport issue meant the correct uniform could not be collected in time",
  "The sports gear was brought instead of the regular school uniform",
  "The uniform needs a small repair before it can be worn again",
];

const Greetings = ["", "Dear Principal,", "Dear School,", "Dear Ms. Collins,"];

const Endings = [
  "Kind regards,",
  "With appreciation,",
  "Many thanks,",
  "Best wishes,",
  "Sincerely,",
  "Please excuse the inconvenience,",
  "We appreciate your patience,",
  "Thank you for your support,",
  "With thanks,",
  "Warm regards,",
];

const ExcuseText = document.querySelector("#excuse-text");
const GenerateButton = document.querySelector("#generate-button");
const NameInput = document.querySelector("#name-input");
const NoteDate = document.querySelector("#note-date");
const NoteGreeting = document.querySelector("#note-greeting");
const NoteClosing = document.querySelector("#note-closing");
const SignatureText = document.querySelector("#signature-text");
const InfoButton = document.querySelector("#info-button");
const ModalBackdrop = document.querySelector("#modal-backdrop");
const ModalClose = document.querySelector("#modal-close");

function GetRandomItem(Items) {
  return Items[Math.floor(Math.random() * Items.length)];
}

function UpdateSignature() {
  const Name = FormatName(NameInput.value);
  NameInput.value = Name;
  SignatureText.textContent = Name ? `— ${Name}` : "—";
}

function FormatName(Value) {
  return Value.replace(/(^|[\s'’\-./])([a-z])/g, (Match, Separator, Letter) => `${Separator}${Letter.toUpperCase()}`);
}

function GenerateNote() {
  ExcuseText.textContent = GetRandomItem(Excuses);
  NoteGreeting.textContent = GetRandomItem(Greetings);
  NoteClosing.textContent = GetRandomItem(Endings);
}

function OpenInfoModal() {
  ModalBackdrop.hidden = false;
  ModalClose.focus();
}

function CloseInfoModal() {
  ModalBackdrop.hidden = true;
  InfoButton.focus();
}

NoteDate.textContent = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
}).format(new Date());

GenerateButton.addEventListener("click", GenerateNote);
NameInput.addEventListener("input", UpdateSignature);
InfoButton.addEventListener("click", OpenInfoModal);
ModalClose.addEventListener("click", CloseInfoModal);
ModalBackdrop.addEventListener("click", (Event) => {
  if (Event.target === ModalBackdrop) {
    CloseInfoModal();
  }
});
document.addEventListener("keydown", (Event) => {
  if (Event.key === "Escape" && !ModalBackdrop.hidden) {
    CloseInfoModal();
  }
});

GenerateNote();
