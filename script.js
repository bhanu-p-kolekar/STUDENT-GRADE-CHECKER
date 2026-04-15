function getGrade(pct) {
  if (pct >= 80) return "A";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  return "Fail";
}

function getColors(grade) {
  if (grade === "A")
    return { bg: "#EAF3DE", statBg: "#C0DD97", text: "#27500A" };
  if (grade === "B")
    return { bg: "#E6F1FB", statBg: "#B5D4F4", text: "#0C447C" };
  if (grade === "C")
    return { bg: "#FAEEDA", statBg: "#FAC775", text: "#633806" };
  return { bg: "#FCEBEB", statBg: "#F7C1C1", text: "#791F1F" };
}

function getRemark(grade) {
  if (grade === "A") return "Excellent work!";
  if (grade === "B") return "Good job!";
  if (grade === "C") return "Needs improvement";
  return "Failed";
}

function calculate() {
  let name = document.getElementById("studentName").value;
  let marks = [
    s1.value, s2.value, s3.value, s4.value, s5.value
  ];

  let err = document.getElementById("errMsg");

  if (!name || marks.includes("")) {
    err.classList.add("show");
    return;
  }

  let nums = marks.map(Number);

  let total = nums.reduce((a, b) => a + b, 0);
  let pct = (total / 500) * 100;
  let grade = getGrade(pct);
  let c = getColors(grade);

  document.getElementById("resultName").textContent = name;
  vTotal.textContent = total;
  vPct.textContent = pct.toFixed(1) + "%";
  vGrade.textContent = grade;
  gradeBadge.textContent = getRemark(grade);

  let card = document.getElementById("resultCard");
  card.style.background = c.bg;

  document.querySelectorAll(".stat-box").forEach(b => {
    b.style.background = c.statBg;
  });

  card.classList.add("show");
}

function resetForm() {
  document.querySelectorAll("input").forEach(i => i.value = "");
  document.getElementById("resultCard").classList.remove("show");
}