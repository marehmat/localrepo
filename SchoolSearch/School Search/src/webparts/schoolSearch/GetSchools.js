const schools = [
  {
    schoolId: 1001,
    name: "Maplewood Elementary",
    grades: "K-5",
    type: "Public",
    address: "123 Maple St",
    city: "Mapleton",
    state: "NY",
    zip: "10538",
    countyDirector: "Alice Johnson",
    phone: "(914) 555-1234",
    email: "contact@maplewood.edu",
    territory: "North-1",
    brand: "EduFirst",
    tvpPersonName: "Thomas Grant",
    areaManager: "Laura Chen"
  },
  {
    schoolId: 1002,
    name: "Oakridge High",
    grades: "9-12",
    type: "Public",
    address: "456 Oak Ave",
    city: "Oakridge",
    state: "CA",
    zip: "91344",
    countyDirector: "Brian Smith",
    phone: "(818) 555-5678",
    email: "info@oakridgehs.org",
    territory: "West-2",
    brand: "LearnWell",
    tvpPersonName: "Rebecca Mills",
    areaManager: "Carlos Vega"
  },
  {
    schoolId: 1003,
    name: "Pinecrest Middle",
    grades: "6-8",
    type: "Public",
    address: "789 Pine Rd",
    city: "Pinecrest",
    state: "FL",
    zip: "33156",
    countyDirector: "Cathy Lee",
    phone: "(305) 555-9012",
    email: "pinecrest@schools.net",
    territory: "South-3",
    brand: "BrightPath",
    tvpPersonName: "Daniel Ortiz",
    areaManager: "Monica Patel"
  },
  {
    schoolId: 1004,
    name: "Willow Creek Charter",
    grades: "K-12",
    type: "Charter",
    address: "101 Willow Ln",
    city: "Creekville",
    state: "TX",
    zip: "75001",
    countyDirector: "David Ortiz",
    phone: "(972) 555-3456",
    email: "willowcreek@charter.edu",
    territory: "Central-4",
    brand: "CharterPlus",
    tvpPersonName: "Elena Ross",
    areaManager: "Jason Nguyen"
  },
  {
    schoolId: 1005,
    name: "Cedar Grove Private",
    grades: "K-12",
    type: "Private",
    address: "202 Cedar Blvd",
    city: "Grove City",
    state: "OH",
    zip: "43123",
    countyDirector: "Elena Martinez",
    phone: "(614) 555-7890",
    email: "admissions@cedargrove.org",
    territory: "East-5",
    brand: "EliteSchools",
    tvpPersonName: "Samuel Green",
    areaManager: "Priya Sharma"
  },
  {
    schoolId: 1006,
    name: "Riverdale Public",
    grades: "K-12",
    type: "Public",
    address: "303 River Rd",
    city: "Riverdale",
    state: "GA",
    zip: "30274",
    countyDirector: "Felicia Gomez",
    phone: "(678) 555-2345",
    email: "contact@riverdalepublic.edu",
    territory: "South-3",
    brand: "LearnWell",
    tvpPersonName: "Rebecca Mills",
    areaManager: "Carlos Vega"
  },
  {
    schoolId: 1007,
    name: "Sunset Magnet",
    grades: "K-12",
    type: "Public",
    address: "404 Sunset Blvd",
    city: "Sunset City",
    state: "AZ",
    zip: "85001",
    countyDirector: "George Huang",
    phone: "(602) 555-6789",
    email: "info@sunsetmagnet.org",
    territory: "West-2",
    brand: "BrightPath",
    tvpPersonName: "Daniel Ortiz",
    areaManager: "Monica Patel"
  },
  {
    schoolId: 1008,
    name: "Greenfield Vocational",
    grades: "9-12",
    type: "Public",
    address: "505 Greenfield Pkwy",
    city: "Greenfield",
    state: "WI",
    zip: "53201",
    countyDirector: "Hannah Carter",
    phone: "(414) 555-0123",
    email: "greenfield@vocational.edu",
    territory: "North-1",
    brand: "EduFirst",
    tvpPersonName: "Thomas Grant",
    areaManager: "Laura Chen"
  },
  {
    schoolId: 1009,
    name: "Hillside Special Needs",
    grades: "K-12",
    type: "Public",
    address: "606 Hillside Dr",
    city: "Hillside",
    state: "NJ",
    zip: "07086",
    countyDirector: "Ian Murphy",
    phone: "(973) 555-4567",
    email: "support@hillsidesn.org",
    territory: "East-5",
    brand: "EliteSchools",
    tvpPersonName: "Samuel Green",
    areaManager: "Priya Sharma"
  },
  {
    schoolId: 1010,
    name: "Meadowbrook Online",
    grades: "K-12",
    type: "Public",
    address: "707 Meadowbrook Ln",
    city: "Meadowbrook",
    state: "VA",
    zip: "20147",
    countyDirector: "Julia Roberts",
    phone: "(703) 555-8910",
    email: "online@meadowbrook.edu",
    territory: "Mid-6",
    brand: "DigitalLearn",
    tvpPersonName: "Victor Lee",
    areaManager: "Natalie Cho"
  },
  {
    schoolId: 1011,
    name: "Northwood Elementary",
    grades: "K-5",
    type: "Public",
    address: "808 Northwood St",
    city: "Northwood",
    state: "MI",
    zip: "48167",
    countyDirector: "Kevin Durant",
    phone: "(734) 555-2345",
    email: "northwood@elementary.edu",
    territory: "North-1",
    brand: "EduFirst",
    tvpPersonName: "Thomas Grant",
    areaManager: "Laura Chen"
  },
  {
    schoolId: 1012,
    name: "Southridge High",
    grades: "9-12",
    type: "Public",
    address: "909 Southridge Rd",
    city: "Southridge",
    state: "MO",
    zip: "63101",
    countyDirector: "Laura King",
    phone: "(314) 555-6782",
    email: "info@southridgehs.org",
    territory: "Mid-6",
    brand: "DigitalLearn",
    tvpPersonName: "Victor Lee",
    areaManager: "Natalie Cho"
  },
  {
    schoolId: 1013,
    name: "Eastwood Middle",
    grades: "6-8",
    type: "Public",
    address: "1010 Eastwood Blvd",
    city: "Eastwood",
    state: "NC",
    zip: "27514",
    countyDirector: "Michael Scott",
    phone: "(919) 555-3456",
    email: "eastwood.middle@schools.net",
    territory: "Mid-6",
    brand: "LearnWell",
    tvpPersonName: "Rebecca Mills",
    areaManager: "Carlos Vega"
  },
  {
    schoolId: 1014,
    name: "Westwood Charter",
    grades: "K-12",
    type: "Charter",
    address: "1111 Westwood Ave",
    city: "Westwood",
    state: "WA",
    zip: "98101",
    countyDirector: "Natalie Portman",
    phone: "(206) 555-7890",
    email: "office@westwoodcharter.org",
    territory: "North-1",
    brand: "CharterPlus",
    tvpPersonName: "Elena Ross",
    areaManager: "Jason Nguyen"
  },
  {
    schoolId: 1015,
    name: "Central Private",
    grades: "K-12",
    type: "Private",
    address: "1212 Central Pkwy",
    city: "Central City",
    state: "CO",
    zip: "80202",
    countyDirector: "Oliver Stone",
    phone: "(303) 555-0120",
    email: "admissions@centralprivate.edu",
    territory: "West-2",
    brand: "EliteSchools",
    tvpPersonName: "Samuel Green",
    areaManager: "Priya Sharma"
  },
  {
    schoolId: 1016,
    name: "Lakeside Elementary",
    grades: "K-5",
    type: "Public",
    address: "141 Lakeview Dr",
    city: "Lakeside",
    state: "GA",
    zip: "30033",
    countyDirector: "Franklin Pierce",
    phone: "(770) 555-1414",
    email: "info@lakesideelem.org",
    territory: "South-3",
    brand: "BrightPath",
    tvpPersonName: "Daniel Ortiz",
    areaManager: "Monica Patel"
  },
  {
    schoolId: 1017,
    name: "Mountainview High",
    grades: "9-12",
    type: "Public",
    address: "258 Mountain Rd",
    city: "Highland",
    state: "IL",
    zip: "60120",
    countyDirector: "Gina Torres",
    phone: "(847) 555-2580",
    email: "contact@mountainviewhs.net",
    territory: "Central-4",
    brand: "LearnWell",
    tvpPersonName: "Rebecca Mills",
    areaManager: "Carlos Vega"
  },
  {
    schoolId: 1018,
    name: "Brookside Middle",
    grades: "6-8",
    type: "Public",
    address: "369 Brookside Ln",
    city: "Brookfield",
    state: "WA",
    zip: "98005",
    countyDirector: "Howard Zhang",
    phone: "(425) 555-3692",
    email: "brookside.middle@schoolmail.edu",
    territory: "North-1",
    brand: "EduFirst",
    tvpPersonName: "Thomas Grant",
    areaManager: "Laura Chen"
  },
  {
    schoolId: 1019,
    name: "Riverbend Charter",
    grades: "K-12",
    type: "Charter",
    address: "472 Riverbend Ave",    city: "Bendville",  state: "OR", zip: "97701",
    countyDirector: "Irene Adler",  phone: "(541) 555-4723", email: "office@riverbendcharter.org",
    territory: "West-2",            brand: "CharterPlus", tvpPersonName: "Elena Ross", areaManager: "Jason Nguyen"
  },
  {
    schoolId: 1020,
    name: "Forest Hill Private",
    grades: "K-12",
    type: "Private",
    address: "583 Forest Hill Rd",
    city: "Forestville",
    state: "PA",
    zip: "19002",
    countyDirector: "Jackie Chan",
    phone: "(610) 555-5834",
    email: "admissions@foresthill.org",
    territory: "East-5",
    brand: "EliteSchools",
    tvpPersonName: "Samuel Green",
    areaManager: "Priya Sharma"
  },
  {
    schoolId: 1021,
    name: "Valleyview Public",
    grades: "K-12",
    type: "Public",
    address: "694 Valleyview Blvd",
    city: "Valleytown",
    state: "TX",
    zip: "75002",
    countyDirector: "Karen Gillan",
    phone: "(972) 555-6945",
    email: "valleyview@district.edu",
    territory: "Central-4",
    brand: "LearnWell",
    tvpPersonName: "Rebecca Mills",
    areaManager: "Carlos Vega"
  },
  {
    schoolId: 1022,
    name: "Seaside Magnet",
    grades: "K-12",
    type: "Public",
    address: "705 Seaview Dr",
    city: "Seaside",
    state: "NJ",
    zip: "08720",
    countyDirector: "Liam Neeson",
    phone: "(732) 555-7056",
    email: "seaside@magnet.edu",
    territory: "East-5",
    brand: "BrightPath",
    tvpPersonName: "Daniel Ortiz",
    areaManager: "Monica Patel"
  },
  {
    schoolId: 1023,
    name: "Summit Vocational",
    grades: "9-12",
    type: "Public",
    address: "816 Summit Pkwy",
    city: "Summit City",
    state: "MA",
    zip: "02108",
    countyDirector: "Monica Reyes",
    phone: "(617) 555-8167",
    email: "info@summitvocational.edu",
    territory: "North-1",
    brand: "EduFirst",
    tvpPersonName: "Thomas Grant",
    areaManager: "Laura Chen"
  },
  {
    schoolId: 1024,
    name: "Evergreen Special Needs",
    grades: "K-12",
    type: "Public",
    address: "927 Evergreen Way",
    city: "Evergreen",
    state: "CO",
    zip: "80123",
    countyDirector: "Nathan Drake",
    phone: "(303) 555-9278",
    email: "support@evergreensn.org",
    territory: "West-2",
    brand: "EliteSchools",
    tvpPersonName: "Samuel Green",
    areaManager: "Priya Sharma"
  },
  {
    schoolId: 1025,
    name: "Skyline Online Academy",
    grades: "K-12",
    type: "Public",
    address: "1038 Skyline Blvd",
    city: "Skytown",
    state: "CA",
    zip: "90210",
    countyDirector: "Olivia Benson",
    phone: "(310) 555-1038",
    email: "skylineonline@edu.org",
    territory: "West-2",
    brand: "DigitalLearn",
    tvpPersonName: "Victor Lee",
    areaManager: "Natalie Cho"
  }
];

function unique(arr) {
  return [...new Set(arr)];
}

export function initializeSchoolSearch(domElement, bootstrap) {
  // --- DOM Creation ---
  const container = document.createElement('div');
  container.className = 'container py-4 cusDiv';

  const mainTitle = document.createElement('h1');
  mainTitle.className = 'main-title text-center';
  mainTitle.textContent = 'Find Your School';
  container.appendChild(mainTitle);

  const filterContainer = document.createElement('div');
  filterContainer.className = 'filter-container p-4 rounded mb-5';
  container.appendChild(filterContainer);

  const searchDiv = document.createElement('div');
  searchDiv.className = 'mb-3';
  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.id = 'searchInput';
  searchInput.className = 'form-control';
  searchInput.placeholder = 'Search all fields...';
  searchDiv.appendChild(searchInput);
  filterContainer.appendChild(searchDiv);

  const filtersRow = document.createElement('div');
  filtersRow.className = 'row';
  filterContainer.appendChild(filtersRow);

  // Helper to create dropdowns
  const createDropdown = (id, label, options) => {
    const col = document.createElement('div');
    col.className = 'col-md-4 mb-3';
    const lbl = document.createElement('label');
    lbl.htmlFor = id;
    lbl.className = 'form-label';
    lbl.textContent = label;
    const select = document.createElement('select');
    select.id = id;
    select.className = 'form-select';
    options.forEach(opt => {
      const option = document.createElement('option');
      option.value = opt.value;
      option.textContent = opt.text;
      if (opt.selected) option.selected = true;
      select.appendChild(option);
    });
    col.appendChild(lbl);
    col.appendChild(select);
    filtersRow.appendChild(col);
    return select;
  };

  const gradeDropdown = createDropdown('gradeDropdown', 'Grade Level', [
    { value: '', text: 'All Grades', selected: true },
    { value: 'K-5', text: 'Elementary' },
    { value: '6-8', text: 'Middle' },
    { value: '9-12', text: 'High' }
  ]);

  const stateDropdown = createDropdown('stateDropdown', 'State', [{ value: '', text: 'All States', selected: true }]);
  const cityDropdown = createDropdown('cityDropdown', 'City', [{ value: '', text: 'All Cities', selected: true }]);
  const territoryDropdown = createDropdown('territoryDropdown', 'Territory', [{ value: '', text: 'All Territories', selected: true }]);
  const brandDropdown = createDropdown('brandDropdown', 'Brands', [{ value: '', text: 'All Brands', selected: true }]);

  const cardsContainer = document.createElement('div');
  cardsContainer.id = 'cardsContainer';
  cardsContainer.className = 'row g-4';
  filterContainer.appendChild(cardsContainer);

  // --- Modal Creation ---
  const modalEl = document.createElement('div');
  modalEl.className = 'modal fade';
  modalEl.id = 'schoolModal';
  modalEl.tabIndex = -1;
  modalEl.setAttribute('aria-labelledby', 'schoolModalLabel');
  modalEl.setAttribute('aria-hidden', 'true');
  modalEl.innerHTML = `
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="schoolModalLabel">School Details</h5>
        </div>
        <div class="modal-body">
          <div id="modalBody" class="container-fluid"></div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        </div>
      </div>
    </div>`;
  container.appendChild(modalEl);

  // Append the fully constructed container to the web part's DOM element
  domElement.appendChild(container);

  // --- Logic ---
  searchInput.focus();

  // Populate dropdowns dynamically
  const populateDropdown = (dropdown, values) => {
    values.forEach(val => {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = val;
      dropdown.appendChild(opt);
    });
  };

  populateDropdown(stateDropdown, unique(schools.map(s => s.state)));
  populateDropdown(cityDropdown, unique(schools.map(s => s.city)));
  populateDropdown(territoryDropdown, unique(schools.map(s => s.territory)));
  populateDropdown(brandDropdown, unique(schools.map(s => s.brand)));

  const renderSchools = () => {
    const q = searchInput.value.trim().toLowerCase();
    const grade = gradeDropdown.value;
    const state = stateDropdown.value;
    const city = cityDropdown.value;
    const territory = territoryDropdown.value;
    const brand = brandDropdown.value;

    const filtered = schools.filter(s => {
      const matchesSearch = Object.values(s).some(v => String(v).toLowerCase().includes(q));
      const matchGrade = !grade || s.grades === grade;
      const matchState = !state || s.state === state;
      const matchCity = !city || s.city === city;
      const matchTerritory = !territory || s.territory === territory;
      const matchBrand = !brand || s.brand === brand;
      return matchesSearch && matchGrade && matchState && matchCity && matchTerritory && matchBrand;
    });

    cardsContainer.innerHTML = filtered.map(s => `
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card school-card shadow-sm" data-id="${s.schoolId}">
          <div class="card-header-color"></div>
          <div class="card-body">
            <h5 class="card-title mb-2">${s.name}</h5>
            <p class="card-text text-muted">
              Grades: ${s.grades}<br>
              ${s.city}, ${s.state}
            </p>
            <a href="#" class="btn btn-view-details float-end">View Details</a>
          </div>
        </div>
      </div>`).join("");
  };

  // Attach event listeners
  [searchInput, gradeDropdown, stateDropdown, cityDropdown, territoryDropdown, brandDropdown]
    .forEach(el => el.addEventListener("input", renderSchools));

  cardsContainer.addEventListener("click", event => {
    const card = event.target.closest(".school-card");
    if (!card) return;
    const id = parseInt(card.getAttribute("data-id"), 10);
    const school = schools.find(s => s.schoolId === id);
    if (!school) return;

    const modalLabel = modalEl.querySelector("#schoolModalLabel");
    const modalBody = modalEl.querySelector("#modalBody");
    modalBody.innerHTML = "";
    modalLabel.textContent = school.name;

    Object.entries(school).forEach(([key, value]) => {
      const label = key.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase());
      const row = document.createElement("div");
      row.className = "row py-1";
      const colLabel = document.createElement("div");
      colLabel.className = "col-4 fw-bold";
      colLabel.textContent = label;
      const colValue = document.createElement("div");
      colValue.className = "col-8";
      colValue.textContent = value;
      row.appendChild(colLabel);
      row.appendChild(colValue);
      modalBody.appendChild(row);
    });

    const schoolModal = new bootstrap.Modal(modalEl);
    schoolModal.show();
  });

  renderSchools();
}