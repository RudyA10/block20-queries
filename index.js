// Constants
const API = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2507/events";
let parties = [];
let oneParty = null;

async function getParties() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    parties = result.data;
    render();
  } catch (e) {
    console.error(e);
  }
}

async function getParty(id) {
  try {
    const response = await fetch(`${API}/${id}`);
    const result = await response.json();
    oneParty = result.data;
    render();
  } catch (e) {
    console.error(e);
  }
}

// Components
const app = document.querySelector("#app");

// Show party daetails when clicked
function partyItem(party) {
  const li = document.createElement("li");

  const link = document.createElement("a");
  link.href = "#selected";
  link.textContent = party.name;
  link.addEventListener("click", (e) => {
    e.preventDefault();
    getParty(party.id);
  });
  li.append(link);
  return li;
}

function partyList(params) {
  const ul = document.createElement("ul");
  ul.classList.add("parties");

  const items = parties.map(partyItem);
  ul.replaceChildren(...items);

  return ul;
}

function SelectedParty() {
  if (!oneParty) {
    const p = document.createElement("p");
    p.textContent = "Please select a party to learn more.";
    return p;
  }

  const section = document.createElement("section");
  section.innerHTML = `
    <h3>${oneParty.name} #${oneParty.id}</h3>
    <time datetime="${oneParty.date}">
      ${oneParty.date.slice(0, 10)}
    </time>
    <address>${oneParty.location}</address>
    <p>${oneParty.description}</p>
  `;
  return section;
}

function render() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <h1>Party Planner</h1>
    <main>
      <section>
        <h2>Upcoming Parties</h2>
        <PartyList></PartyList>
      </section>
      <section id="selected">
        <h2>Party Details</h2>
        <SelectedParty></SelectedParty>
      </section>
    </main>
  `;

  app.querySelector("PartyList").replaceWith(partyList());
  app.querySelector("SelectedParty").replaceWith(SelectedParty());
}

async function init() {
  await getParties();
  render();
}

init();
