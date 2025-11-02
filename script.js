// script.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("activity-form");
  const list = document.getElementById("activity-list");
  const message = document.getElementById("message");

  let activities = JSON.parse(localStorage.getItem("activities")) || [];

  function showMessage(text) {
    message.textContent = text;
    message.classList.remove("hidden");
    setTimeout(() => message.classList.add("hidden"), 2000);
  }

  function saveActivities() {
    localStorage.setItem("activities", JSON.stringify(activities));
  }

  function renderActivities() {
    list.innerHTML = "";
    activities.forEach((activity, index) => {
      const card = document.createElement("div");
      card.className = `p-4 bg-white rounded shadow relative ${activity.completed ? "opacity-50 line-through" : ""}`;
      card.innerHTML = `
        <h3 class="text-lg font-bold">${activity.name}</h3>
        <p><strong>Date:</strong> ${activity.date}</p>
        <p><strong>Time:</strong> ${activity.time}</p>
        <p>${activity.description}</p>
        <div class="absolute top-2 right-2 flex gap-2">
          <button class="text-red-500 hover:text-red-700" onclick="deleteActivity(${index})">Delete</button>
          <button class="text-green-500 hover:text-green-700" onclick="toggleComplete(${index})">${activity.completed ? "Undo" : "Complete"}</button>
        </div>
      `;
      list.appendChild(card);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newActivity = {
      name: form.name.value,
      date: form.date.value,
      time: form.time.value,
      description: form.description.value,
      completed: false
    };
    activities.push(newActivity);
    saveActivities();
    renderActivities();
    form.reset();
    showMessage("Activity added successfully!");
  });

  window.deleteActivity = function(index) {
    activities.splice(index, 1);
    saveActivities();
    renderActivities();
    showMessage("Activity deleted.");
  };

  window.toggleComplete = function(index) {
    activities[index].completed = !activities[index].completed;
    saveActivities();
    renderActivities();
  };

  renderActivities();
});
