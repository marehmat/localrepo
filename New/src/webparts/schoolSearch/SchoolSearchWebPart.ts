/* eslint-disable @typescript-eslint/no-unused-vars */
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import type { IReadonlyTheme } from '@microsoft/sp-component-base';
import {
  SPHttpClient,
  SPHttpClientResponse
} from '@microsoft/sp-http';
import * as strings from 'SchoolSearchWebPartStrings';

import { SPComponentLoader } from '@microsoft/sp-loader';
import { initializeSchoolSearch } from './schoolSearch';
import './customCss';


export interface ISchoolSearchWebPartProps {
  description: string;
}

export default class SchoolSearchWebPart extends BaseClientSideWebPart<ISchoolSearchWebPartProps> {


  public render(): void {
    this.domElement.innerHTML = `
    
    <div class="container py-4 cusDiv">
    <h1 class="main-title text-center">Find Your School</h1>

<!-- New Filter Container Wrapper -->
<div class="filter-container p-4 rounded mb-5">
  <!-- Search Bar remains the same -->
  <div class="mb-3">
    <input type="search" id="searchInput" class="form-control search-box" placeholder="Search all fields...">
  </div>

  <!-- Filters Row with Labels -->
  <div class="row">

      <!-- Region Filter -->
      <div class="col-md-4 mb-3">
        <label for="regionDropdown" class="form-label">Region</label>
        <select id="regionDropdown" class="form-select">
          <option value="" selected>All Regions</option>
        </select> 
      </div>
    <!-- State Filter -->
    <div class="col-md-4 mb-3">
      <label for="stateDropdown" class="form-label">State</label>
      <select id="stateDropdown" class="form-select">
        <option value="" selected>All States</option>
      </select>
    </div>
            <!-- Territory Filter -->
      <div class="col-md-4 mb-3">
        <label for="territoryDropdown" class="form-label">Territory</label>
        <select id="territoryDropdown" class="form-select">
          <option value="" selected>All Territories</option>
        </select> 
      </div>
      
      <!-- City Filter -->
      <div class="col-md-6 mb-3">
        <label for="tvpDropdown" class="form-label">TVP</label>
        <select id="tvpDropdown" class="form-select">
          <option value="" selected>All TVPs</option>
        </select> <!-- [1] -->
      </div>
      
      <!-- Brand Filter -->
      <div class="col-md-6 mb-3">
        <label for="rdDropdown" class="form-label">Regional Director</label>
        <select id="rdDropdown" class="form-select">
          <option value="" selected>All Regional Directors</option>
        </select> <!-- [1] -->
      </div>
<button id="resetButton" class="btn btn-secondary" type="button">
  <i class="fas fa-refresh"></i> Reset All Filters
</button>
    </div>

    <!-- Cards Container -->
    <div id="cardsContainer" class="row g-4"></div>
  </div>

  <div class="modal fade" id="schoolModal" tabindex="-1" aria-labelledby="schoolModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered modal-lg">
    <div class="modal-content">
      <!-- Header -->
      <div class="modal-header">
        <h5 class="modal-title" id="schoolModalLabel">School Details</h5>
       
      </div>
      <!-- Body: dynamic two-column layout -->
      <div class="modal-body">
        <div id="modalBody" class="container-fluid"></div>
      </div>
      <!-- Footer -->
      <div class="modal-footer">
        <button type="button"
                class="btn btn-secondary"
                data-bs-dismiss="modal">
          Close
        </button>
      </div>
    </div>
  </div>
</div>
    
    `;

    void this._getSchoolData().then(schools => {
      void initializeSchoolSearch(schools);
    }).catch((error: any) => console.error("Error fetching school data:", error));
  }

  protected async onInit(): Promise<void> {
    const cssURL = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css";
  
    await SPComponentLoader.loadCss(cssURL);
  
    return this._getEnvironmentMessage().then(() => {
      //
    });
  }



  private _getEnvironmentMessage(): Promise<string> {
    if (!!this.context.sdks.microsoftTeams) { // running in Teams, office.com or Outlook
      return this.context.sdks.microsoftTeams.teamsJs.app.getContext()
        .then(context => {
          let environmentMessage: string = '';
          switch (context.app.host.name) {
            case 'Office': // running in Office
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOffice : strings.AppOfficeEnvironment;
              break;
            case 'Outlook': // running in Outlook
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentOutlook : strings.AppOutlookEnvironment;
              break;
            case 'Teams': // running in Teams
            case 'TeamsModern':
              environmentMessage = this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentTeams : strings.AppTeamsTabEnvironment;
              break;
            default:
              environmentMessage = strings.UnknownEnvironment;
          }

          return environmentMessage;
        });
    }

    return Promise.resolve(this.context.isServedFromLocalhost ? strings.AppLocalEnvironmentSharePoint : strings.AppSharePointEnvironment);
  }

  protected onThemeChanged(currentTheme: IReadonlyTheme | undefined): void {
    if (!currentTheme) {
      return;
    }

    const {
      semanticColors
    } = currentTheme;

    if (semanticColors) {
      this.domElement.style.setProperty('--bodyText', semanticColors.bodyText || null);
      this.domElement.style.setProperty('--link', semanticColors.link || null);
      this.domElement.style.setProperty('--linkHovered', semanticColors.linkHovered || null);
    }

  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }

private async _getSchoolData(): Promise<any[]> {
  console.log("Fetching school data...");
  console.log("Fetching school data...");
  try {
    const response = await this.context.spHttpClient.get(
      `https://cadenceschools.sharepoint.com/sites/CadenceHub/_api/web/lists/getbytitle('School Directory and Regional Listing')/items?$top=2000`,
      SPHttpClient.configurations.v1
    );
    
    if (response.ok) {
      //const allData = await response.json();
      //console.log(allData); // Now you'll see the actual data
     // console.log(allData.value); // This will show your list items
      
    const data = await response.json();
    console.log("Fetched data:", data.value);
      return data.value.map((item: any) => ({
  id: item.Id,
  schoolId: item.Title || null, // Corrected from redundant 'item.Title || item.Title'
  name: item.SchoolName || null,
  address: item.SchoolAddress || null,
  city: item.City || null,
  state: item.State1 || null,
  zip: item.Zip || null,
  county: item.County || null,
  phone: item.OfficePhone || null,
  directPhone: item.DirecttoSchoolPhone || null,
  email: item.Email || null,
  brand: item.SchoolBrand || null,
  territory: item.Territory || null,
  region: item.Region || null,
  tvp: item.TVP || null,
  srRegionalDirector: item.SrRegionalDirector || null,
  regionalDirector: item.RegionalDirector || null,
  areaManager: item.AreaManager || null,
  director: item.Director || null,
  assistantDirector: item.AssistantDirector || null,
  hrBusinessPartner: item.HRBusinessPartner || null,
  internalExt: item.InternalExt || null,
  state2: item.State2 || null
}
));
    } else {
      console.error('Failed to fetch data:', response.statusText);
      console.log("Response status:", response.status);
      console.log("Response status:", response.status);
      return []; // Return empty array on error
    }
  } catch (error) {
    console.error('Error fetching data:', error);
    console.log("Error details:", error);
    console.log("Error details:", error);
    return []; // Return empty array on error
  }


    

/*     if (response.ok) {
      const data = await response.json();
      return data.value.map((item: any) => ({
        schoolId: item.Id,
        name: item.Title,
        grades: item.Grades,
        type: item.Type,
        address: item.Address,
        city: item.City,
        state: item.State,
        zip: item.Zip,
        countyDirector: item.CountyDirector,
        phone: item.Phone,
        email: item.Email,
        territory: item.Territory,
        brand: item.Brand,
        tvpPersonName: item.TVPPersonName,
        areaManager: item.AreaManager
      }));
    } else {
      console.error(`Error fetching school data: ${response.statusText}`);
      return [];
    } */
  }
}
