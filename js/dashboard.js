new Chart(document.querySelector("#graph-inscriptions"), {
  type: "line",
  data: {
    labels: ["Sept.", "Oct.", "Nov.", "Déc."],
    datasets: [{ label: "Inscriptions", data: [32, 45, 28, 19], borderColor: "#2557d6" }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});

new Chart(document.querySelector("#graph-filieres"), {
  type: "doughnut",
  data: {
    labels: ["Développement", "Design", "Marketing", "Data"],
    datasets: [{ data: [40, 25, 20, 15] }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});