// ========== LOGIN ==========
function login(event) {
  event.preventDefault();
  const id = document.getElementById("ID").value;
  const pass = document.getElementById("Pass").value;

  // Demo users
  const users = {
    "T101": "teacher123",
    "S101": "student123"
  };

  if (users[id] && users[id] === pass) {
    if (id.startsWith("T")) {
      window.location.href = "page-1.html";
    } else if (id.startsWith("S")) {
      window.location.href = "page-2.html";
    }
  } else {
    alert("Invalid ID or Password!");
  }
}

// ========== TEACHER DASHBOARD ==========
document.addEventListener("DOMContentLoaded", () => {
  const sidebarItems = document.querySelectorAll(".sidebar ul li");
  const sections = document.querySelectorAll(".section");

  if (sidebarItems.length > 0) {
    sidebarItems.forEach(item => {
      item.addEventListener("click", () => {
        // active menu
        sidebarItems.forEach(li => li.classList.remove("active"));
        item.classList.add("active");

        // section toggle
        sections.forEach(sec => sec.classList.remove("active"));
        const sectionId = item.getAttribute("data-section");
        document.getElementById(sectionId).classList.add("active");
      });
    });
  }

  // Add Result
  const addResultForm = document.getElementById("addResultForm");
  if (addResultForm) {
    addResultForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const id = document.getElementById("studentId").value;
      const name = document.getElementById("studentName").value;
      const course = document.getElementById("course").value;
      const gpa = parseFloat(document.getElementById("gpa").value);
      const status = gpa >= 2.5 ? "Pass" : "Fail";

      const table = document.getElementById("resultTable");
      const newRow = document.createElement("tr");
      newRow.innerHTML = `
        <td>${id}</td>
        <td>${name}</td>
        <td>${course}</td>
        <td>${gpa.toFixed(2)}</td>
        <td class="${status === "Pass" ? "pass" : "fail"}">${status}</td>
      `;
      table.appendChild(newRow);

      alert("Result Added Successfully!");
      this.reset();
    });
  }

  // ========== STUDENT RESULT ==========
  const resultForm = document.getElementById("resultForm");
  if (resultForm) {
    resultForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const roll = document.getElementById("roll").value;
      const season = document.getElementById("season").value;
      const dept = document.getElementById("department").value;

      const demoResults = [
        { roll: "2128", season: "seasion 2025", dept: "CSE", courses: [
          { code: "CSE-2128", title: "Intro to Programming", credit: 3, grade: "A", gpa: 3.75 },
          { code: "CSE-102", title: "Discrete Math", credit: 3, grade: "B+", gpa: 3.25 }
        ]}
      ];

      const found = demoResults.find(r => r.roll === roll && r.season === season && r.dept === dept);
      const tbody = document.querySelector("#resultTable tbody");
      tbody.innerHTML = "";

      if (found) {
        found.courses.forEach(c => {
          tbody.innerHTML += `<tr>
            <td>${c.code}</td><td>${c.title}</td>
            <td>${c.credit}</td><td>${c.grade}</td><td>${c.gpa}</td>
          </tr>`;
        });
        document.getElementById("resultSection").style.display = "block";
      } else {
        alert("No result found!");
        document.getElementById("resultSection").style.display = "none";
      }
    });
  }
});

// ========== STUDENT PAGE EXTRA ==========
function printResult() {
  window.print();
}

function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  doc.autoTable({ html: "#resultTable" });
  doc.save("result.pdf");
}

function downloadExcel() {
  const table = document.getElementById("resultTable");
  const wb = XLSX.utils.table_to_book(table, { sheet: "Result" });
  XLSX.writeFile(wb, "result.xlsx");
}
