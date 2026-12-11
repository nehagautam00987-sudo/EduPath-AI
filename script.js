const careerPlans = {
  technology: {
    title: "Software & Technology",
    description: "Explore web development, programming fundamentals, and problem-solving. Try building small projects as you learn.",
    tasks: [
      ["Learn the foundations", "Understand computer basics and choose one beginner-friendly programming language."],
      ["Practice coding", "Solve a few beginner problems and learn how to debug your code."],
      ["Build a mini project", "Create a simple personal webpage or a small calculator."],
      ["Create a portfolio", "Save your work in a GitHub repository and write a short project description."]
    ]
  },
  design: {
    title: "Design & Creative Technology",
    description: "Explore visual communication, user experience, and digital design. Practice by improving everyday interfaces.",
    tasks: [
      ["Learn design basics", "Explore colour, typography, spacing, and visual hierarchy."],
      ["Study user experience", "Learn how people interact with websites and mobile apps."],
      ["Create a sample design", "Design a simple landing page or app screen."],
      ["Build a portfolio", "Collect your designs and explain the choices behind them."]
    ]
  },
  business: {
    title: "Business & Entrepreneurship",
    description: "Explore business fundamentals, communication, market research, and how ideas become useful products.",
    tasks: [
      ["Understand business basics", "Learn about customers, products, value, and simple business models."],
      ["Practice communication", "Write a short description of a problem and a possible solution."],
      ["Research a market", "Talk to people and identify a common need or challenge."],
      ["Prepare a mini plan", "Create a one-page plan for a small project or business idea."]
    ]
  },
  science: {
    title: "Science & Research",
    description: "Explore scientific thinking, evidence-based questions, data, and beginner research methods.",
    tasks: [
      ["Build core concepts", "Choose a science topic and revise its foundational ideas."],
      ["Ask a research question", "Write one clear question that can be explored safely."],
      ["Explore evidence", "Use trusted educational sources and record what they say."],
      ["Present your findings", "Prepare a short report or presentation with references."]
    ]
  }
};

const form = document.getElementById("studentForm");
const results = document.getElementById("results");
const taskList = document.getElementById("taskList");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const level = document.getElementById("studyLevel").value;
  const interest = document.querySelector('input[name="interest"]:checked')?.value;
  const skill = document.getElementById("skill").value;
  if (!name || !level || !interest || !skill) return;

  const plan = careerPlans[interest];
  document.getElementById("welcomeTitle").textContent = `A starting point for ${name}`;
  document.getElementById("resultIntro").textContent = `Based on your selected interest and your goal to improve ${skill.toLowerCase()}, here is a starter plan for your ${level.toLowerCase()} journey.`;
  document.getElementById("careerTitle").textContent = plan.title;
  document.getElementById("careerDescription").textContent = plan.description;

  taskList.innerHTML = "";
  plan.tasks.forEach((task, index) => {
    const item = document.createElement("label");
    item.className = "task";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", updateProgress);
    const text = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = `${index + 1}. ${task[0]}`;
    const desc = document.createElement("p");
    desc.textContent = task[1];
    text.append(title, desc);
    item.append(checkbox, text);
    taskList.append(item);
  });

  updateProgress();
  results.classList.remove("hidden");
  results.scrollIntoView({behavior: "smooth", block: "start"});
});

function updateProgress() {
  const boxes = [...taskList.querySelectorAll('input[type="checkbox"]')];
  const completed = boxes.filter(box => box.checked).length;
  const percent = Math.round((completed / boxes.length) * 100);
  boxes.forEach(box => box.closest(".task").classList.toggle("done", box.checked));
  document.getElementById("progressText").textContent = `${percent}% complete`;
  document.getElementById("progressBar").style.width = `${percent}%`;
}

document.getElementById("resetBtn").addEventListener("click", () => {
  form.reset();
  results.classList.add("hidden");
  document.getElementById("assessment").scrollIntoView({behavior: "smooth"});
});
