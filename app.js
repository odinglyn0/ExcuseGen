const Excuses = [
  "The uniform was still soaking wet after being washed last night",
  "The school jumper was left at a grandparent's house and could not be collected in time",
  "The trousers/skirt no longer fit and the replacement has not arrived",
  "A drink was spilled over the uniform immediately before school",
  "The school shoes split this morning and were not safe to wear",
  "The uniform was mixed into a sibling's laundry and could not be found",
  "The washing machine stopped mid-cycle and the uniform could not be cleaned or dried",
  "The uniform shop did not have the correct size, and there is no wearable alternative",
  "The replacement uniform has not arrived and the old one is too small",
  "The school jumper was accidentally taken home in another child's sports bag",
  "The zip/button broke while getting ready, leaving the uniform unwearable",
  "The uniform is still packed in boxes after a house move and cannot be located",
  "The uniform was soaked in rain yesterday and did not dry overnight",
  "The blazer has been misplaced and has not been found",
  "The uniform had to be rewashed after a reaction to detergent and is still wet",
  "The uniform shrank in the dryer and can no longer be worn",
  "The uniform bag was left with family and cannot be collected today",
  "The uniform was torn during an after-school activity and cannot be worn",
  "An ink stain has made the uniform unsuitable to wear until it is treated",
  "The current school jumper is too small and the ordered replacement is delayed",
  "The uniform was left at a friend's house and could not be retrieved before school",
  "The school shoes are being repaired after coming apart and there is no suitable pair",
  "The school tie has been misplaced and has not been found",
  "The uniform was left in a car that is currently at the garage",
  "A power cut stopped the wash and the uniform could not be dried",
  "The trousers/skirt are being altered because they cannot be worn as they are",
  "The PE kit is still on order and no usable kit is available",
  "The uniform was mixed up after training and taken away by mistake",
  "The blazer is at the dry cleaners and was not ready for collection",
  "The uniform is too worn out to wear and the replacement is not yet available",
  "The uniform was not repacked after a family trip and cannot be reached today",
  "The washing line came down in bad weather, leaving the uniform wet and dirty",
  "A medical appointment delayed returning home and the uniform could not be collected",
  "The uniform was covered in mud at training and could not be cleaned in time",
  "The new uniform sizing is still being sorted because the old items no longer fit",
  "The school shoes are too tight to wear and the new pair has not arrived",
  "The school jumper has been missing since PE class and cannot be located",
  "The uniform was left drying on the radiator and is still damp",
  "The waistband on the trousers/skirt broke and the item cannot be worn",
  "The coat and blazer were both soaked through and did not dry overnight",
  "The uniform was packed with school-trip items and is not available at home",
  "The uniform was left in a laundry basket that was missed and has not been washed",
  "The spare school shoes are being broken in after the old pair became unwearable",
  "A blazer button came off and the blazer cannot be worn until it is repaired",
  "The uniform was swapped by mistake after a match or training session",
  "The uniform was damaged by a burst pipe at home and is currently unusable",
  "The uniform was left at a relative's house after an overnight stay",
  "The school jumper was damaged in the wash and is being repaired",
  "The uniform was put into storage by mistake and cannot be found",
  "The uniform was left behind during an emergency overnight stay away from home",
];

const Greetings = ["", "Dear Principal,", "Dear School,"];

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
