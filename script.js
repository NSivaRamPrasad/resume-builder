// Add a new project entry row
function addProject() {
  const container = document.getElementById("projectsContainer");

  const div = document.createElement("div");
  div.classList.add("project-entry");

  div.innerHTML = `
    <input type="text" placeholder="Project Title" class="p-title" />
    <textarea placeholder="Project Description" class="p-desc"></textarea>
    <button class="remove-btn" onclick="this.parentElement.remove()">✕ Remove</button>
  `;

  container.appendChild(div);
}

// Generate resume preview
function generateResume() {
  // Name / Contact
  document.getElementById("r-name").innerText =
    document.getElementById("name").value || "Your Name";

  document.getElementById("r-email").innerText =
    document.getElementById("email").value
      ? "✉ " + document.getElementById("email").value
      : "";

  document.getElementById("r-phone").innerText =
    document.getElementById("phone").value
      ? "📞 " + document.getElementById("phone").value
      : "";

  // Profile image
  const imgInput = document.getElementById("image");
  const rImg = document.getElementById("r-img");
  if (imgInput.files && imgInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      rImg.src = e.target.result;
      rImg.style.display = "block";
    };
    reader.readAsDataURL(imgInput.files[0]);
  }

  // Education
  const edu = document.getElementById("education").value.trim();
  document.getElementById("r-education").innerText = edu || "—";

  // Skills — render as badge pills
  const skillsRaw = document.getElementById("skills").value;
  const skillsDiv = document.getElementById("r-skills");
  skillsDiv.innerHTML = "";
  if (skillsRaw.trim()) {
    skillsRaw.split(",").forEach(s => {
      const trimmed = s.trim();
      if (trimmed) {
        const span = document.createElement("span");
        span.innerText = trimmed;
        skillsDiv.appendChild(span);
      }
    });
  }

  // Experience
  const exp = document.getElementById("experience").value.trim();
  document.getElementById("r-experience").innerText = exp || "—";

  // Projects — collect from dynamic fields
  const titles = document.querySelectorAll(".p-title");
  const descs  = document.querySelectorAll(".p-desc");
  const list   = document.getElementById("r-projects");
  list.innerHTML = "";

  let projectCount = 0;
  for (let i = 0; i < titles.length; i++) {
    const title = titles[i].value.trim();
    const desc  = descs[i].value.trim();
    if (title) {
      const li = document.createElement("li");
      li.innerHTML = `<b>${title}</b>${desc ? " — " + desc : ""}`;
      list.appendChild(li);
      projectCount++;
    }
  }
  if (projectCount === 0) {
    list.innerHTML = '<li style="color:#aaa;">No projects added.</li>';
  }

  // ATS Score calculation
  calculateATS();
}

// Simple ATS scorer
function calculateATS() {
  const fields = {
    name:       document.getElementById("name").value.trim(),
    email:      document.getElementById("email").value.trim(),
    phone:      document.getElementById("phone").value.trim(),
    education:  document.getElementById("education").value.trim(),
    skills:     document.getElementById("skills").value.trim(),
    experience: document.getElementById("experience").value.trim(),
  };

  const projects = document.querySelectorAll(".p-title");
  const hasProject = Array.from(projects).some(p => p.value.trim() !== "");

  let score = 0;
  const tips = [];

  if (fields.name)       score += 15; else tips.push("Add your full name.");
  if (fields.email)      score += 15; else tips.push("Add your email address.");
  if (fields.phone)      score += 10; else tips.push("Add a phone number.");
  if (fields.education)  score += 20; else tips.push("Fill in your education details.");
  if (fields.skills)     score += 20; else tips.push("List your skills (comma separated).");
  if (fields.experience) score += 10; else tips.push("Add work or internship experience.");
  if (hasProject)        score += 10; else tips.push("Add at least one project.");

  document.getElementById("atsScore").innerText = score + "% ATS Ready";
  document.getElementById("atsScore").style.fontSize = "1.4rem";
  document.getElementById("atsScore").style.fontWeight = "bold";
  document.getElementById("atsScore").style.color =
    score >= 80 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444";

  document.getElementById("atsReview").innerHTML =
    tips.length > 0
      ? "<b>Tips:</b><ul>" + tips.map(t => `<li>${t}</li>`).join("") + "</ul>"
      : "✅ Your resume looks complete!";
}

// Download as PDF using html2pdf
function downloadPDF() {
  const element = document.getElementById("resume");
  const opt = {
    margin:       [25.4, 25.4, 25.4, 25.4], // 1 inch = 25.4mm on all sides
    filename:     "resume.pdf",
    image:        { type: "jpeg", quality: 0.98 },
    html2canvas:  { scale: 2 },
    jsPDF:        { unit: "mm", format: "a4", orientation: "portrait" }
  };
  html2pdf().set(opt).from(element).save();
}
