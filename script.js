
const timelineData = [
  {
    year: "1822",
    title: "Birth",
    description: "Louis Pasteur was born on December 27, 1822, in Dole, Jura, France. He grew up in a modest family; his father, Jean-Joseph Pasteur, was a tanner and former soldier under Napoleon. Pasteur showed early talent in art, especially portrait sketches, but later turned his focus to science.",
    image: "dole.jpg",
  },
  {
    year: "1848",
    title: "Molecular Chirality",
    description: "Pasteur’s first significant discovery was in stereochemistry. Investigating tartaric acid and its optical activity, he found that crystals of the acid existed in two mirror-image forms, which rotate plane-polarized light in opposite directions. This demonstrated molecular asymmetry, foundational to understanding chemical structure and biological specificity.",
    image: "lab.png",
  },
  {
    year: "1857",
    title: "Fermentation Studies",
    description: "Pasteur discovered that microorganisms were responsible for fermentation, not spontaneous chemical reactions. He showed that yeast produced alcohol in the absence of oxygen (anaerobic conditions), while unwanted bacteria produced lactic acid that spoiled wine and beer. This work challenged the long-standing belief in spontaneous generation (life appearing from non-life)",
    image: "fermi-modified.jpg",
  },
  {
    year: "1860-1861",
    title: "Disproving Spontaneous Generation",
    description: "Responding to a challenge from the French Academy of Sciences, Pasteur used swan neck flasks to show that sterilized nutrient broth stayed free of microbial growth unless exposed directly to particulate matter in air. This firmly refuted the then-common belief that life could spontaneously arise from non-living matter.",
    image: "missu.jpg",
  },
  {
    year: "1863–1865",
    title: "Pasteurization",
    description: "Pasteur invented the process now called pasteurization. By heating wine, beer, or milk to a certain temperature and then cooling it, harmful microbes were destroyed without affecting taste. This breakthrough dramatically reduced foodborne illnesses and extended shelf life.",
    image: "past.jpg",
  },
  {
    year: "1865",
    title: "Silkworm Diseases",
    description: "France’s silk industry was collapsing due to mysterious silkworm diseases. Pasteur discovered that microbes were infecting the silkworm eggs. By recommending careful selection of healthy eggs and sterilization methods, he saved France’s silk industry, proving once again the role of microbes in disease.",
    image: "silk-modified.jpg",
  },
  {
    year: "1879",
    title: "Chicken Cholera Vaccine",
    description: "Pasteur accidentally discovered that weakened cholera bacteria did not cause disease in chickens but instead made them immune. This was the first artificially created vaccine and proved that immunity could be induced through controlled exposure to weakened pathogens.",
    image: "chick.jpg",
  },
  {
    year: "1881",
    title: "Anthrax Vaccine",
    description: "Pasteur developed and tested a vaccine for anthrax, a deadly livestock disease. At a famous public demonstration in Pouilly-le-Fort, France, he vaccinated 25 sheep, which survived exposure, while 25 unvaccinated sheep all died. This experiment silenced his critics and solidified his reputation",
    image: "anthrax.jpg",
  },
  {
    year: "1885",
    title: "Rabies Vaccine",
    description: "Pasteur developed a rabies vaccine using dried spinal cords of infected rabbits. In July 1885, he treated Joseph Meister, a 9-year-old boy bitten by a rabid dog. The boy survived, and Pasteur became an international hero. This marked the first successful vaccine for a human viral disease.",
    image: "rab.jpg",
  },
  {
    year: "1888",
    title: "Pasteur Institute",
    description: "he Pasteur Institute was established in Paris as a research center for microbiology, immunology, and infectious diseases. It became a global hub for scientific research and training. Today, it remains one of the world’s leading biomedical institutions.",
    image: "insti.jpg",
  },
  {
    year: "1895",
    title: "Death and Legacy",
    description: "Louis Pasteur died on September 28, 1895, in Marnes-la-Coquette, France, at the age of 72. He had suffered several strokes in his later years. He was buried in a crypt at the Pasteur Institute in Paris, where his tomb is still visited by scientists and admirers worldwide.",
    image: "death.jpg",
  },
];

// Insert timeline items
const timelineContainer = document.getElementById("timeline");

timelineData.forEach((event, index) => {
  const item = document.createElement("div");
  item.classList.add("timeline-item");

  item.innerHTML = `
    <div class="timeline-card">
      <img src="${event.image}" alt="${event.title}">
      <div>
        <h3>${event.year} - ${event.title}</h3>
        <p>${event.description.substring(0, 100)}...</p>
      </div>
    </div>
  `;

  // Click to open modal
  item.addEventListener("click", () => openModal(event));
  timelineContainer.appendChild(item);
});

// Modal functionality
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.getElementById("closeBtn");

function openModal(event) {
  modal.style.display = "flex";
  modalImg.src = event.image;
  modalTitle.textContent = `${event.year} - ${event.title}`;
  modalDesc.textContent = event.description;
}

closeBtn.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

