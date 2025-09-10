const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "asset/img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "asset/img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "asset/img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "asset/img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "asset/img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "asset/img/female3.png"
  }
];


const teamContainer = document.getElementById("team");

teamMembers.forEach(member => {
  const card = document.createElement("article");
  card.classList.add("team-card");

  card.innerHTML = `
    <img class="photo" src="${member.img}" alt="${member.name}" />
    <div class="info">
      <h3 class="name">${member.name}</h3>
      <p class="role">${member.role}</p>
      <a class="email" href="mailto:${member.email}">${member.email}</a>
    </div>
  `;

  teamContainer.appendChild(card);
});
