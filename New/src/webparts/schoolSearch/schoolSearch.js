/* eslint-disable no-undef */
// Extended centralized school data with new metadata fields
import { Modal } from 'bootstrap';

function unique(arr) {
  var seen = {};
  return arr.filter(function(item) {
    return Object.prototype.hasOwnProperty.call(seen, item) ? false : (seen[item] = true);
  });
}

export function initializeSchoolSearch(schools) {
  var searchInput      = document.getElementById("searchInput");
  var regionDropdown    = document.getElementById("regionDropdown");
  var stateDropdown    = document.getElementById("stateDropdown");
  var tvpDropdown     = document.getElementById("tvpDropdown");
  var territoryDropdown= document.getElementById("territoryDropdown");
  var rdDropdown    = document.getElementById("rdDropdown");
  var cardsContainer   = document.getElementById("cardsContainer");
  var resetButton      = document.getElementById("resetButton"); // Add reset button reference

  if (searchInput) {
    searchInput.focus();
  }

  // Initial population of dropdowns
  populateAllDropdowns();

  // Add reset button functionality
  if (resetButton) {
    resetButton.addEventListener("click", resetAllFilters);
  }

  // Attach event listeners with dynamic repopulation
  var elements = [searchInput, regionDropdown, stateDropdown, tvpDropdown, territoryDropdown, rdDropdown];
  for (var m = 0; m < elements.length; m++) {
    var el = elements[m];
    if (el) {
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function() {
        renderSchools();
        repopulateDropdowns(); // Repopulate based on current filters
      });
    }
  }

  renderSchools();

  // Function to reset all filters
  function resetAllFilters() {
    // Reset search input
    if (searchInput) searchInput.value = '';
    
    // Reset all dropdowns to first option (index 0)
    var dropdowns = [regionDropdown, stateDropdown, tvpDropdown, territoryDropdown, rdDropdown];
    dropdowns.forEach(function(dropdown) {
      if (dropdown) {
        dropdown.selectedIndex = 0;
      }
    });

    // Repopulate all dropdowns with full data
    populateAllDropdowns();
    
    // Re-render schools with no filters
    renderSchools();
  }

  // Function to get current filtered data based on current selections
  function getCurrentFilteredData() {
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var state = stateDropdown ? stateDropdown.value : '';
    var region = regionDropdown ? regionDropdown.value : '';
    var territory = territoryDropdown ? territoryDropdown.value : '';
    var tvp = tvpDropdown ? tvpDropdown.value : '';
    var rd = rdDropdown ? rdDropdown.value : '';

    var filtered = [];
    for (var i = 0; i < schools.length; i++) {
      var s = schools[i];
      var matchesSearch = false;
      
      // Search functionality
      if (q === '') {
        matchesSearch = true;
      } else {
        for (var key in s) {
          if (Object.prototype.hasOwnProperty.call(s, key)) {
            var v = s[key];
            if (String(v).toLowerCase().includes(q)) {
              matchesSearch = true;
              break;
            }
          }
        }
      }

      // Filter matching
      var matchState = !state || s.state === state;
      var matchRegion = !region || s.region === region;
      var matchTerritory = !territory || s.territory === territory;
      var matchTVP = !tvp || s.tvp === tvp;
      var matchRD = !rd || s.regionalDirector === rd;

      if (matchesSearch && matchState && matchRegion && matchTerritory && matchTVP && matchRD) {
        filtered.push(s);
      }
    }
    return filtered;
  }

  // Function to populate all dropdowns initially
  function populateAllDropdowns() {
    populateDropdown(stateDropdown, schools, 'state', 'Select State');
    populateDropdown(regionDropdown, schools, 'region', 'Select Region');
    populateDropdown(territoryDropdown, schools, 'territory', 'Select Territory');
    populateDropdown(tvpDropdown, schools, 'tvp', 'Select TVP');
    populateDropdown(rdDropdown, schools, 'regionalDirector', 'Select Regional Director');
  }

  // Function to repopulate dropdowns based on current filtered results
  function repopulateDropdowns() {
    var currentFiltered = getCurrentFilteredData();
    
    // Store current selections to maintain them if they're still valid
    var currentState = stateDropdown ? stateDropdown.value : '';
    var currentRegion = regionDropdown ? regionDropdown.value : '';
    var currentTerritory = territoryDropdown ? territoryDropdown.value : '';
    var currentTVP = tvpDropdown ? tvpDropdown.value : '';
    var currentRD = rdDropdown ? rdDropdown.value : '';

    // Repopulate each dropdown with filtered data
    populateDropdown(stateDropdown, currentFiltered, 'state', 'Select State');
    populateDropdown(regionDropdown, currentFiltered, 'region', 'Select Region');
    populateDropdown(territoryDropdown, currentFiltered, 'territory', 'Select Territory');
    populateDropdown(tvpDropdown, currentFiltered, 'tvp', 'Select TVP');
    populateDropdown(rdDropdown, currentFiltered, 'regionalDirector', 'Select Regional Director');

    // Restore selections if they're still valid
    if (stateDropdown) restoreSelection(stateDropdown, currentState);
    if (regionDropdown) restoreSelection(regionDropdown, currentRegion);
    if (territoryDropdown) restoreSelection(territoryDropdown, currentTerritory);
    if (tvpDropdown) restoreSelection(tvpDropdown, currentTVP);
    if (rdDropdown) restoreSelection(rdDropdown, currentRD);
  }

  // Generic function to populate a dropdown
  function populateDropdown(dropdown, data, field, placeholder) {
    if (!dropdown) return;

    // Clear existing options
    dropdown.innerHTML = '';

    // Add placeholder option
    var placeholderOption = document.createElement("option");
    placeholderOption.value = "";
    placeholderOption.textContent = placeholder;
    dropdown.appendChild(placeholderOption);

    // Extract unique values
    var values = [];
    for (var i = 0; i < data.length; i++) {
      if (data[i][field]) {
        values.push(data[i][field]);
      }
    }

    // Add unique sorted options
    unique(values).sort().forEach(function(value) {
      var option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      dropdown.appendChild(option);
    });
  }

  // Function to restore dropdown selection if the value still exists
  function restoreSelection(dropdown, value) {
    if (!dropdown || !value) return;
    
    for (var i = 0; i < dropdown.options.length; i++) {
      if (dropdown.options[i].value === value) {
        dropdown.selectedIndex = i;
        break;
      }
    }
  }

  function connModal() {
    document.getElementById("cardsContainer").addEventListener("click", function(event) {
      const card = event.target.closest(".school-card");
      if (!card) return;
      
      const id = parseInt(card.getAttribute("data-id"), 10);
      const school = schools.find(s => s.schoolId == id);
      if (!school) return;

      const modalLabel = document.getElementById("schoolModalLabel");
      const modalBody = document.getElementById("modalBody");

      modalBody.innerHTML = "";
      modalLabel.textContent = school.name;

      for (var key in school) {
        if (Object.prototype.hasOwnProperty.call(school, key)) {
          var value = school[key];
          var label = key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, function(str) { return str.toUpperCase(); });

          var row = document.createElement("div");
          row.className = "row py-1";

          var colLabel = document.createElement("div");
          colLabel.className = "col-4 fw-bold";
          colLabel.textContent = label;

          var colValue = document.createElement("div");
          colValue.className = "col-8";
          colValue.textContent = value;

          row.appendChild(colLabel);
          row.appendChild(colValue);
          modalBody.appendChild(row);
        }
      }

      const modalEl = document.getElementById("schoolModal");
      if (modalEl) {
        new Modal(modalEl).show();
      }
    });
  }

  function renderSchools() {
    var filtered = getCurrentFilteredData();

    let filteredHTML = '';
    for (let i = 0; i < filtered.length; i++) {
      const s = filtered[i];
      filteredHTML += `
 <div class="col-12 col-md-6 col-lg-4 d-flex">
  <div class="card school-card shadow-sm h-100 w-100 d-flex flex-column" data-id="${s.schoolId}">
    <div class="card-header-color"></div>
    <div class="card-body d-flex flex-column flex-grow-1">
      <h5 class="card-title mb-2">${s.schoolId} - ${s.name}</h5>
      <p class="card-text text-muted flex-grow-1">
        ${s.region}, ${s.territory}<br>
        Regional Director: ${s.regionalDirector?s.regionalDirector:""}<br>
        Director: ${s.director?s.director:""}
      </p>
      <a href="#" class="btn btn-view-details mt-auto float-end ">View Details</a>
    </div>
  </div>
</div>
      `;
    }
    cardsContainer.innerHTML = filteredHTML;
    connModal();
  }
}
